import { beforeEach, describe, expect, it, vi } from "vitest";
import React, { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  isMasterTable,
  parseMasterData,
  MASTER_DATA,
  getMasterTableFromSlug,
} from "../src/features/admin/master-data";
import {
  getCeremonyPhases,
  movePlanItem,
} from "../src/features/ceremonies/plan-order";
import { readFileSync } from "node:fs";
import { DEFAULT_CEREMONY_TEMPLATES } from "../src/features/ceremonies/seeds";
import {
  DEFAULT_RITUAL_CATALOG,
  DEFAULT_SOURCES,
} from "../src/features/banten/seeds";
import { STARTER_TASK_TEMPLATES } from "../src/features/checklist/seeds";
import { STARTER_BUDGET_TEMPLATES } from "../src/features/budget/seeds";
import { STARTER_VENDOR_TEMPLATES } from "../src/features/vendors/seeds";

const { session, from, query, write, remove, eq, select, revalidate } =
  vi.hoisted(() => ({
    session: vi.fn(),
    from: vi.fn(),
    query: vi.fn(),
    write: vi.fn(),
    remove: vi.fn(),
    eq: vi.fn(),
    select: vi.fn(),
    revalidate: vi.fn(),
  }));
vi.mock("server-only", () => ({}));
vi.mock("@/features/admin/auth", () => ({ assertAdminSession: session }));
vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({ from }),
}));
vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({ from }),
}));
vi.mock("@/lib/observability/logger", () => ({ captureError: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: revalidate }));
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: () => "/admin/master-data/banten",
}));
vi.mock("@/features/auth/actions", () => ({ signOutAction: vi.fn() }));
import {
  listMasterDataAction,
  saveMasterDataAction,
  deleteMasterDataAction,
} from "../src/features/admin/master-data-actions";
import { getTaskTemplates } from "../src/data/catalog-queries";
import { MasterDataManager } from "../src/features/admin/components/master-data-manager";
import { AdminShell } from "../src/features/admin/components/admin-shell";

beforeEach(() => {
  vi.clearAllMocks();
  session.mockResolvedValue({ role: "superadmin" });
  const chain = { eq, select, order: query };
  from.mockReturnValue({
    select: () => chain,
    insert: write,
    update: write,
    delete: remove,
  });
  write.mockReturnValue(chain);
  remove.mockReturnValue(chain);
  eq.mockReturnValue(chain);
  select.mockResolvedValue({ data: [{ id: "MD-test" }], error: null });
});

describe("master catalog navigation and deletion", () => {
  const updated = "2026-11-29T10:00:00.000Z";

  it("gives each master catalog a distinct child route and valid table columns", () => {
    expect(
      new Set(Object.values(MASTER_DATA).map((catalog) => catalog.slug)).size
    ).toBe(6);
    for (const [table, catalog] of Object.entries(MASTER_DATA)) {
      expect(getMasterTableFromSlug(catalog.slug)).toBe(table);
      expect(catalog.columns).toHaveLength(4);
      for (const name of catalog.columns)
        expect(catalog.fields.some((field) => field.name === name)).toBe(true);
    }
    expect(getMasterTableFromSlug("unknown")).toBeUndefined();
  });

  it.each(Object.keys(MASTER_DATA))(
    "deletes only the selected version in %s",
    async (table) => {
      expect(await deleteMasterDataAction(table, "MD-test", updated)).toEqual({
        success: true,
      });
      expect(from).toHaveBeenCalledOnce();
      expect(from).toHaveBeenCalledWith(table);
      expect(remove).toHaveBeenCalledOnce();
      expect(eq).toHaveBeenCalledWith("id", "MD-test");
      expect(eq).toHaveBeenCalledWith("updated_at", updated);
      expect(revalidate).toHaveBeenCalledWith(
        "/admin/master-data/[catalog]",
        "page"
      );
    }
  );

  it("rejects unauthorized deletion and invalid targets before accessing the database", async () => {
    session.mockRejectedValueOnce(new Error("Unauthorized"));
    expect(
      (await deleteMasterDataAction("sources", "R01", updated)).success
    ).toBe(false);
    session.mockResolvedValueOnce({ role: "support_operator" });
    expect(
      (await deleteMasterDataAction("sources", "R01", updated)).success
    ).toBe(false);
    expect(
      (await deleteMasterDataAction("profiles", "R01", updated)).success
    ).toBe(false);
    expect(
      (await deleteMasterDataAction("sources", "R01", "invalid")).success
    ).toBe(false);
    expect(
      (await deleteMasterDataAction("sources", "../R01", updated)).success
    ).toBe(false);
    expect(from).not.toHaveBeenCalled();
  });

  it("does not claim success on stale data or a failed database deletion", async () => {
    select.mockResolvedValueOnce({ data: [], error: null });
    expect(
      (await deleteMasterDataAction("sources", "R01", updated)).success
    ).toBe(false);
    select.mockResolvedValueOnce({
      data: null,
      error: { code: "23503", message: "private backend detail" },
    });
    const failure = await deleteMasterDataAction("sources", "R01", updated);
    expect(failure.success).toBe(false);
    expect(failure.error).not.toContain("private backend detail");
    expect(revalidate).not.toHaveBeenCalled();
  });

  it.each(Object.keys(MASTER_DATA))(
    "renders dashboard table columns and filters for %s",
    (table) => {
      if (!isMasterTable(table)) throw Error("Invalid fixture");
      const html = renderToStaticMarkup(
        createElement(MasterDataManager, {
          table,
          sources: [],
          initialRows: [
            {
              id: "MD-test",
              title: "Judul master",
              name: "Nama master",
              phase: "Hari H",
              item_type: "Banten Satuan",
              category: "Adat",
              source_type: "Literatur",
              estimated_price: 1500,
              is_active: true,
              updated_at: updated,
            },
          ],
        })
      );
      expect(html).toContain("table-metronic-wrapper");
      expect(html).toContain('role="table"');
      expect(html.match(/<td\b/g)).toHaveLength(7);
      expect(html).toContain('aria-label="Cari ');
      expect(html.match(/aria-haspopup="true"/g)).toHaveLength(2);
      expect(html).toContain('data-slot="table-action-trigger"');
      for (const field of MASTER_DATA[table].columns) {
        const label = MASTER_DATA[table].fields.find(
          (spec) => spec.name === field
        )!.label;
        expect(html).toContain(`data-label="${label}"`);
      }
      if (table === "budget_item_templates") expect(html).toContain("1.500");
    }
  );

  it("shows nested master links only to superadmins", () => {
    const html = renderToStaticMarkup(
      <AdminShell role="superadmin" adminEmail="admin@example.com">
        {null}
      </AdminShell>
    );
    expect(html).toContain("<details");
    expect(html).toContain("<summary");
    for (const catalog of Object.values(MASTER_DATA))
      expect(html).toContain(`href="/admin/master-data/${catalog.slug}"`);
    const support = renderToStaticMarkup(
      <AdminShell role="support_operator" adminEmail="support@example.com">
        {null}
      </AdminShell>
    );
    expect(support).not.toContain('href="/admin/master-data/');
  });
});

describe("master data validation and permissions", () => {
  const source = {
    title: "Rujukan",
    source_type: "Literatur",
    source_url: "https://example.com",
    is_active: false,
  };
  it("only accepts known tables and editable columns", () => {
    expect(isMasterTable("profiles")).toBe(false);
    const parsed = parseMasterData("sources", {
      ...source,
      id: "overwrite",
      is_admin: true,
    });
    expect(parsed.title).toBe("Rujukan");
    expect(parsed).not.toHaveProperty("id");
    expect(parsed).not.toHaveProperty("is_admin");
    expect(() =>
      parseMasterData("sources", { title: " ", source_type: "Literatur" })
    ).toThrow("wajib diisi");
    expect(() =>
      parseMasterData("sources", {
        ...source,
        source_url: "javascript:alert(1)",
      })
    ).toThrow();
    expect(() =>
      parseMasterData("budget_item_templates", {
        title: "Biaya",
        category: "adat",
        phase: "Hari H",
        default_qty: "1",
        estimated_price: "1.5",
      })
    ).toThrow();
  });
  it("rejects unauthenticated and support sessions before accessing any table", async () => {
    session.mockRejectedValueOnce(new Error("Unauthorized"));
    expect((await listMasterDataAction("sources")).success).toBe(false);
    session.mockResolvedValue({ role: "support_operator" });
    expect((await saveMasterDataAction("sources", source)).success).toBe(false);
    expect(from).not.toHaveBeenCalled();
  });
  it("allows soft deactivation and rejects concurrent updates", async () => {
    const updated = "2026-11-29T10:00:00.000Z";
    expect(
      (await saveMasterDataAction("sources", source, "R01", updated)).success
    ).toBe(true);
    expect(write).toHaveBeenCalledWith(
      expect.objectContaining({ is_active: false, title: "Rujukan" })
    );
    expect(eq).toHaveBeenCalledWith("updated_at", updated);
    select.mockResolvedValueOnce({ data: [], error: null });
    expect(
      (await saveMasterDataAction("sources", source, "R01", updated)).success
    ).toBe(false);
  });
  it("uses database templates, including new categories, and respects an empty active catalog", async () => {
    query.mockResolvedValueOnce({
      data: [
        {
          id: "MD-new",
          title: "Tugas baru",
          phase: "Hari H",
          category: "Kategori baru",
          priority: "high",
          applicability: "Umum",
        },
      ],
      error: null,
    });
    expect(await getTaskTemplates()).toEqual([
      expect.objectContaining({ id: "MD-new", category: "Kategori baru" }),
    ]);
    expect(eq).toHaveBeenCalledWith("is_active", true);
    query.mockResolvedValueOnce({ data: [], error: null });
    expect(await getTaskTemplates()).toEqual([]);
  });
});

describe("ceremony phases and drag ordering", () => {
  it("includes every master phase and keeps legacy workspace phases", () => {
    expect(
      getCeremonyPhases(
        [{ phase: "Hari H" }, { phase: "Pra Pernikahan" }],
        [{ phase: "hari h " }, { phase: "Fase Keluarga" }]
      )
    ).toEqual(["Hari H", "Pra Pernikahan", "Fase Keluarga"]);
  });
  it("moves in either direction, renumbers, and leaves invalid drops unchanged", () => {
    const items = [
      { title: "A", orderIndex: 1 },
      { title: "B", orderIndex: 2 },
      { title: "C", orderIndex: 3 },
    ];
    const moved = movePlanItem(items, 0, 2);
    expect(moved.map((item) => item.title)).toEqual(["B", "C", "A"]);
    expect(moved.map((item) => item.orderIndex)).toEqual([1, 2, 3]);
    expect(movePlanItem(moved, 2, 0)).toEqual(items);
    expect(movePlanItem(items, -1, 2)).toBe(items);
    expect(items[0].title).toBe("A");
  });
});

it("bootstraps every existing master record with intact source references", () => {
  const sql = readFileSync(
    "supabase/migrations/20261129000001_managed_master_data.sql",
    "utf8"
  );
  const catalogs = {
    sources: DEFAULT_SOURCES,
    ceremony_templates: DEFAULT_CEREMONY_TEMPLATES,
    ritual_catalog: DEFAULT_RITUAL_CATALOG,
    task_templates: STARTER_TASK_TEMPLATES,
    budget_item_templates: STARTER_BUDGET_TEMPLATES,
    vendor_templates: STARTER_VENDOR_TEMPLATES,
  };
  for (const [table, records] of Object.entries(catalogs)) {
    expect(
      sql.match(new RegExp(`INSERT INTO public\\.${table} `, "g"))
    ).toHaveLength(new Set(records.map((record) => record.id)).size);
    for (const record of records) expect(sql).toContain(`'${record.id}'`);
  }
  const sourceIds = new Set(DEFAULT_SOURCES.map((source) => source.id));
  for (const item of [
    ...DEFAULT_CEREMONY_TEMPLATES,
    ...DEFAULT_RITUAL_CATALOG,
  ]) {
    if (item.sourceId) expect(sourceIds.has(item.sourceId), item.id).toBe(true);
  }
  expect(sql).not.toMatch(/\b(?:undefined|NaN)\b/);
});
