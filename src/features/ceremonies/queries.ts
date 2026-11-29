import { createClient } from "@/lib/supabase/server";
import { captureError } from "@/lib/observability/logger";
import { DEFAULT_CEREMONY_TEMPLATES } from "./seeds";
import type { CeremonyTemplate } from "./types";

export interface CeremonyFilter {
  phase?: string;
  applicability?: string;
}

/**
 * Fetch ceremony templates from Supabase from the managed catalog (curated seeds are reserved for demo mode).
 */
export async function getCeremonyTemplates(
  filter?: CeremonyFilter,
  useDemoData = false
): Promise<CeremonyTemplate[]> {
  let templates: CeremonyTemplate[] = useDemoData ? DEFAULT_CEREMONY_TEMPLATES : [];
  if (!useDemoData) {
    try {
      const supabase = await createClient();
      let query = supabase
        .from("ceremony_templates")
        .select("*")
        .eq("is_active", true)
        .order("order_index", { ascending: true });

      if (filter?.phase) {
        query = query.eq("phase", filter.phase);
      }

      const { data, error } = await query;

      if (error) throw error;
      if (data) {
        const stored = data.map((item) => ({
          id: item.id,
          phase: item.phase,
          name: item.name,
          aliases: item.aliases || [],
          description: item.description || "",
          applicability: item.applicability,
          defaultPic: item.default_pic,
          validationStatus: item.validation_status,
          sourceId: item.source_id,
          sourceUrl: item.source_url,
          orderIndex: item.order_index,
          isActive: item.is_active,
        }));
        templates = stored;
      }
    } catch (err) {
      captureError(err, { action: "getCeremonyTemplates" });
      throw err;
    }
  }

  if (filter?.phase) {
    templates = templates.filter((t) => t.phase === filter.phase);
  }
  if (filter?.applicability && filter.applicability !== "Umum") {
    templates = templates.filter(
      (t) =>
        t.id.startsWith("XL-") ||
        t.applicability === "Umum" ||
        t.applicability === filter.applicability
    );
  }
  return templates;
}
