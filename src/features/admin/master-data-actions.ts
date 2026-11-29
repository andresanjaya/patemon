"use server";

import { revalidatePath } from "next/cache";
import { assertAdminSession } from "./auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { captureError } from "@/lib/observability/logger";
import {
  isMasterTable,
  parseMasterData,
  type MasterRow,
  type MasterTable,
} from "./master-data";
import type { Database, Json } from "@/types/database";

async function requireSuperadmin() {
  const session = await assertAdminSession();
  if (session.role !== "superadmin")
    throw new Error("Hanya superadmin yang dapat mengelola master data.");
}

export async function listMasterDataAction(
  table: string
): Promise<{ success: boolean; rows: MasterRow[]; error?: string }> {
  try {
    await requireSuperadmin();
    if (!isMasterTable(table))
      throw new Error("Jenis master data tidak valid.");
    const { data, error } = await createAdminClient()
      .from(table)
      .select("*")
      .order("id");
    if (error) throw error;
    return { success: true, rows: data as MasterRow[] };
  } catch (error) {
    captureError(error, { action: "listMasterDataAction", table });
    return {
      success: false,
      rows: [],
      error:
        "Master data gagal dimuat. Periksa akses admin dan migrasi database.",
    };
  }
}

export async function saveMasterDataAction(
  table: string,
  input: Record<string, unknown>,
  id?: string,
  updatedAt?: string
) {
  try {
    await requireSuperadmin();
    if (!isMasterTable(table))
      return { success: false, error: "Jenis master data tidak valid." };
    if (
      id &&
      (!/^[\w-]{1,100}$/.test(id) ||
        !updatedAt ||
        !Number.isFinite(Date.parse(updatedAt)))
    )
      return {
        success: false,
        error: "Versi master data tidak valid. Muat ulang daftar.",
      };
    const values = parseMasterData(table, input);
    if (typeof input.is_active !== "boolean")
      return { success: false, error: "Status aktif tidak valid." };
    const client = createAdminClient();
    const payload = {
      ...values,
      is_active: input.is_active,
      updated_at: new Date().toISOString(),
    };
    const insertRow: Record<string, Json> = {
      ...payload,
      id: `MD-${crypto.randomUUID()}`,
    };
    const insert = () => {
      switch (table) {
        case "sources":
          return client
            .from(table)
            .insert(
              insertRow as Database["public"]["Tables"]["sources"]["Insert"]
            );
        case "ceremony_templates":
          return client
            .from(table)
            .insert(
              insertRow as Database["public"]["Tables"]["ceremony_templates"]["Insert"]
            );
        case "ritual_catalog":
          return client
            .from(table)
            .insert(
              insertRow as Database["public"]["Tables"]["ritual_catalog"]["Insert"]
            );
        case "task_templates":
          return client
            .from(table)
            .insert(
              insertRow as Database["public"]["Tables"]["task_templates"]["Insert"]
            );
        case "budget_item_templates":
          return client
            .from(table)
            .insert(
              insertRow as Database["public"]["Tables"]["budget_item_templates"]["Insert"]
            );
        case "vendor_templates":
          return client
            .from(table)
            .insert(
              insertRow as Database["public"]["Tables"]["vendor_templates"]["Insert"]
            );
      }
    };
    const query = id
      ? client
          .from(table)
          .update(
            payload as Database["public"]["Tables"][MasterTable]["Update"]
          )
          .eq("id", id)
          .eq("updated_at", updatedAt!)
      : insert();
    const { data, error } = await query.select("id");
    if (error) throw error;
    if (!data?.length)
      return {
        success: false,
        error:
          "Data sudah diubah admin lain. Muat ulang daftar sebelum menyimpan.",
      };
    revalidatePath("/admin/master-data/[catalog]", "page");
    revalidatePath("/workspace/[weddingId]", "layout");
    return { success: true };
  } catch (error) {
    captureError(error, { action: "saveMasterDataAction", table });
    return {
      success: false,
      error:
        error instanceof Error && !("code" in error)
          ? error.message
          : "Master data gagal disimpan. Periksa sumber referensi dan koneksi database.",
    };
  }
}

export async function deleteMasterDataAction(
  table: string,
  id: string,
  updatedAt?: string
) {
  try {
    await requireSuperadmin();
    if (!isMasterTable(table))
      return { success: false, error: "Jenis master data tidak valid." };
    if (
      typeof id !== "string" ||
      !/^[\w-]{1,100}$/.test(id) ||
      typeof updatedAt !== "string" ||
      !Number.isFinite(Date.parse(updatedAt))
    ) {
      return {
        success: false,
        error: "Versi master data tidak valid. Muat ulang daftar.",
      };
    }
    const { data, error } = await createAdminClient()
      .from(table)
      .delete()
      .eq("id", id)
      .eq("updated_at", updatedAt)
      .select("id");
    if (error) throw error;
    if (!data?.length)
      return {
        success: false,
        error:
          "Data sudah berubah atau dihapus admin lain. Muat ulang daftar sebelum menghapus.",
      };
    revalidatePath("/admin/master-data/[catalog]", "page");
    revalidatePath("/workspace/[weddingId]", "layout");
    return { success: true };
  } catch (error) {
    captureError(error, { action: "deleteMasterDataAction", table });
    return {
      success: false,
      error:
        "Master data gagal dihapus. Periksa akses admin atau keterkaitan data, lalu coba lagi.",
    };
  }
}
