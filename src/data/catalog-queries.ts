import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { STARTER_TASK_TEMPLATES } from "@/features/checklist/seeds";
import { STARTER_BUDGET_TEMPLATES } from "@/features/budget/seeds";
import { STARTER_VENDOR_TEMPLATES } from "@/features/vendors/seeds";
import type { TaskTemplate } from "@/features/checklist/types";
import type { BudgetItemTemplate } from "@/features/budget/types";
import type { VendorTemplate } from "@/features/vendors/types";

export const getTaskTemplates = cache(
  async (demo = false): Promise<TaskTemplate[]> => {
    if (demo) return STARTER_TASK_TEMPLATES;
    const { data, error } = await (
      await createClient()
    )
      .from("task_templates")
      .select("*")
      .eq("is_active", true)
      .order("id");
    if (error) throw error;
    return (data ?? []).map((row) => ({
      id: row.id,
      phase: row.phase,
      targetTimeline: row.target_timeline ?? "",
      category: row.category,
      title: row.title,
      defaultPic: row.default_pic ?? "",
      applicability: row.applicability,
      priority: row.priority,
      notes: row.notes ?? "",
      sourceUrl: row.source_url ?? undefined,
    }));
  }
);

export const getBudgetTemplates = cache(
  async (demo = false): Promise<BudgetItemTemplate[]> => {
    if (demo) return STARTER_BUDGET_TEMPLATES;
    const { data, error } = await (
      await createClient()
    )
      .from("budget_item_templates")
      .select("*")
      .eq("is_active", true)
      .order("id");
    if (error) throw error;
    return (data ?? []).map((row) => ({
      id: row.id,
      category: row.category,
      title: row.title,
      unit: row.unit ?? "",
      defaultQty: Number(row.default_qty ?? 1),
      estimatedPrice: Number(row.estimated_price),
      defaultPaidBy: row.default_paid_by ?? "",
      notes: row.notes ?? "",
    }));
  }
);

export const getVendorTemplates = cache(
  async (demo = false): Promise<VendorTemplate[]> => {
    if (demo) return STARTER_VENDOR_TEMPLATES;
    const { data, error } = await (
      await createClient()
    )
      .from("vendor_templates")
      .select("*")
      .eq("is_active", true)
      .order("id");
    if (error) throw error;
    return (data ?? []).map((row) => ({
      id: row.id,
      category: row.category,
      name: row.name,
      recommendedScope: row.recommended_scope ?? "",
      estimatedQuoteRange: row.estimated_quote_range ?? "",
      notes: row.notes ?? "",
      defaultPicRole: row.default_pic_role ?? "",
    }));
  }
);
