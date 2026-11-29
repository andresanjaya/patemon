import type { Json } from "@/types/database";

type MasterField = {
  name: string;
  label: string;
  type?: "textarea" | "number" | "url" | "list";
  required?: boolean;
  options?: string[];
};
const field = (
  name: string,
  label: string,
  extra: Omit<MasterField, "name" | "label"> = {}
): MasterField => ({ name, label, ...extra });
const phase = field("phase", "Fase", { required: true });
const category = field("category", "Kategori", { required: true });
const notes = field("notes", "Catatan", { type: "textarea" });
const sourceUrl = field("source_url", "URL sumber", { type: "url" });
const title = field("title", "Judul", { required: true });
const name = field("name", "Nama", { required: true });

export const MASTER_DATA = {
  ceremony_templates: {
    slug: "prosesi",
    label: "Prosesi upacara",
    columns: ["name", "phase", "default_pic", "applicability"],
    fields: [
      name,
      phase,
      field("description", "Deskripsi", { type: "textarea" }),
      field("aliases", "Nama lain (satu per baris)", { type: "list" }),
      field("applicability", "Berlaku untuk", { required: true }),
      field("default_pic", "PIC bawaan"),
      field("validation_status", "Status validasi", { required: true }),
      field("source_id", "Sumber referensi"),
      sourceUrl,
      field("order_index", "Urutan", { type: "number", required: true }),
    ],
  },
  ritual_catalog: {
    slug: "banten",
    label: "Banten & sarana",
    columns: ["name", "item_type", "used_in_phase", "default_provider"],
    fields: [
      name,
      field("item_type", "Tipe banten / sarana", { required: true }),
      field("used_in_phase", "Dipakai pada fase"),
      notes,
      field("obligation_level", "Tingkat kebutuhan", { required: true }),
      field("default_quantity", "Jumlah bawaan", { type: "number" }),
      field("unit", "Satuan", { required: true }),
      field("default_provider", "Penyedia bawaan"),
      field("validation_status", "Status validasi", { required: true }),
      field("source_id", "Sumber referensi"),
      sourceUrl,
    ],
  },
  task_templates: {
    slug: "tugas",
    label: "Template tugas",
    columns: ["title", "phase", "category", "priority"],
    fields: [
      title,
      phase,
      category,
      field("target_timeline", "Target waktu"),
      field("default_pic", "PIC bawaan"),
      field("applicability", "Berlaku untuk", { required: true }),
      field("priority", "Prioritas", {
        required: true,
        options: ["low", "medium", "high", "urgent"],
      }),
      notes,
      sourceUrl,
    ],
  },
  budget_item_templates: {
    slug: "anggaran",
    label: "Template anggaran",
    columns: ["title", "category", "unit", "estimated_price"],
    fields: [
      title,
      phase,
      category,
      field("unit", "Satuan"),
      field("default_qty", "Jumlah bawaan", { type: "number", required: true }),
      field("estimated_price", "Harga estimasi (Rp)", {
        type: "number",
        required: true,
      }),
      field("default_paid_by", "Penanggung biaya"),
      notes,
      sourceUrl,
    ],
  },
  vendor_templates: {
    slug: "vendor",
    label: "Template vendor / PIC",
    columns: ["name", "category", "recommended_scope", "default_pic_role"],
    fields: [
      name,
      category,
      field("recommended_scope", "Cakupan layanan", { type: "textarea" }),
      field("estimated_quote_range", "Kisaran penawaran"),
      field("default_pic_role", "Peran PIC"),
      notes,
    ],
  },
  sources: {
    slug: "sumber",
    label: "Sumber referensi",
    columns: ["title", "source_type", "usage_notes", "source_url"],
    fields: [
      title,
      field("source_type", "Tipe sumber", { required: true }),
      field("usage_notes", "Catatan penggunaan", { type: "textarea" }),
      sourceUrl,
    ],
  },
} satisfies Record<
  string,
  { slug: string; label: string; columns: string[]; fields: MasterField[] }
>;

export type MasterTable = keyof typeof MASTER_DATA;
export type MasterRow = Record<string, Json | undefined> & {
  id: string;
  is_active: boolean;
  updated_at?: string;
};
export function isMasterTable(value: string): value is MasterTable {
  return Object.hasOwn(MASTER_DATA, value);
}

export function getMasterTableFromSlug(slug: string): MasterTable | undefined {
  return (Object.keys(MASTER_DATA) as MasterTable[]).find(
    (table) => MASTER_DATA[table].slug === slug
  );
}

export function parseMasterData(
  table: MasterTable,
  input: Record<string, unknown>
): Record<string, Json> {
  const data: Record<string, Json> = {};
  for (const spec of MASTER_DATA[table].fields as MasterField[]) {
    const raw = input[spec.name];
    if (
      raw !== undefined &&
      raw !== null &&
      typeof raw !== "string" &&
      typeof raw !== "number"
    )
      throw new Error(`${spec.label} tidak valid.`);
    const value = String(raw ?? "").trim();
    if (spec.required && !value) throw new Error(`${spec.label} wajib diisi.`);
    if (value.length > 10000) throw new Error(`${spec.label} terlalu panjang.`);
    if (spec.options && !spec.options.includes(value))
      throw new Error(`${spec.label} tidak valid.`);
    if (spec.type === "url" && value) {
      const url = new URL(value);
      if (!["https:", "http:"].includes(url.protocol))
        throw new Error("URL harus menggunakan HTTP atau HTTPS.");
    }
    if (spec.type === "number") {
      const number = Number(value);
      if (
        value &&
        (!Number.isFinite(number) ||
          number < 0 ||
          number > Number.MAX_SAFE_INTEGER ||
          (["estimated_price", "order_index"].includes(spec.name) &&
            !Number.isSafeInteger(number)))
      )
        throw new Error(
          `${spec.label} harus berupa angka non-negatif yang valid.`
        );
      data[spec.name] = value ? number : null;
    } else if (spec.type === "list")
      data[spec.name] = value
        ? value
            .split(/\r?\n/)
            .map((entry) => entry.trim())
            .filter(Boolean)
        : [];
    else data[spec.name] = value || null;
  }
  return data;
}
