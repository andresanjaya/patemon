"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { TableDropdownFilter } from "@/components/ui/table-dropdown-filter";
import { TableActionDropdown } from "@/components/ui/table-action-dropdown";
import {
  TablePagination,
  useTablePagination,
} from "@/components/ui/table-pagination";
import { confirmAction } from "@/components/ui/action-confirmation";
import { DashboardPageHeader } from "@/features/workspaces/components/dashboard-page-header";
import { formatRupiah } from "@/features/workspaces/validation";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { FormModal } from "@/components/ui/form-modal";
import { ActionAlert, runAction } from "@/components/ui/action-feedback";
import { MASTER_DATA, type MasterRow, type MasterTable } from "../master-data";
import {
  listMasterDataAction,
  saveMasterDataAction,
  deleteMasterDataAction,
} from "../master-data-actions";

export function MasterDataManager({
  table,
  sources,
  initialRows,
  initialError,
}: {
  table: MasterTable;
  sources: MasterRow[];
  initialRows: MasterRow[];
  initialError?: string;
}) {
  const [rows, setRows] = useState(initialRows);
  const [error, setError] = useState(initialError ?? "");
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("all");
  const [status, setStatus] = useState("all");
  const [deletingId, setDeletingId] = useState("");
  const [editing, setEditing] = useState<MasterRow | null | undefined>();
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const config = MASTER_DATA[table];
  const fields = config.fields as {
    name: string;
    label: string;
    type?: string;
    required?: boolean;
    options?: string[];
  }[];
  const columns = config.columns.map((name) =>
    fields.find((spec) => spec.name === name)!
  );
  const groupField = columns[1];
  const groups = [
    ...new Set(
      rows.map((row) => String(row[groupField.name] ?? "")).filter(Boolean)
    ),
  ];
  const filtered = rows.filter(
    (row) =>
      (status === "all" || row.is_active === (status === "active")) &&
      (group === "all" || row[groupField.name] === group) &&
      [row.id, ...columns.map((column) => row[column.name])].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
  );
  const pagination = useTablePagination(
    filtered,
    JSON.stringify([table, search, group, status])
  );
  const hasFilters = Boolean(search || group !== "all" || status !== "all");
  const busy = saving || Boolean(deletingId);
  const resetFilters = () => {
    setSearch("");
    setGroup("all");
    setStatus("all");
  };

  async function remove(row: MasterRow) {
    if (busy) return;
    const name = String(row.name ?? row.title ?? row.id);
    if (
      !(await confirmAction({
        title: `Hapus ${config.label.toLowerCase()}?`,
        description: `"${name}" akan dihapus dari katalog. Data yang sudah disalin ke workspace tetap tersimpan. Tindakan ini tidak dapat dibatalkan.`,
        confirmLabel: "Hapus master data",
        destructive: true,
      }))
    )
      return;
    setDeletingId(row.id);
    const result = await runAction(
      () => deleteMasterDataAction(table, row.id, row.updated_at),
      "Master data berhasil dihapus."
    );
    if (result.success)
      setRows((current) => current.filter((entry) => entry.id !== row.id));
    setDeletingId("");
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    const result = await runAction(
      () =>
        saveMasterDataAction(
          table,
          { ...values, is_active: values.is_active === "on" },
          editing?.id,
          editing?.updated_at
        ),
      "Master data berhasil disimpan.",
      setFormError
    );
    if (result.success) {
      setEditing(undefined);
      const refreshed = await listMasterDataAction(table);
      setRows(refreshed.rows);
      setError(refreshed.error ?? "");
    }
    setSaving(false);
  }

  return (
    <div className="space-y-4">
      {error && <ActionAlert variant="destructive" message={error} />}
      <DashboardPageHeader
        title={config.label}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Master Data", href: "/admin/master-data" },
          { label: config.label },
        ]}
        actions={
          <Button
            disabled={Boolean(error) || busy}
            size="sm"
            className="gap-1.5"
            onClick={() => {
              setFormError("");
              setEditing(null);
            }}
          >
            <Plus className="size-4" />
            <span>Tambah {config.label}</span>
          </Button>
        }
      />
      <Card className="dark:border-border/80 border-[#e5e5e9] shadow-xs">
        <div className="dark:bg-card flex flex-wrap items-center gap-2.5 p-4">
          <div className="relative w-full sm:w-64">
            <Search
              aria-hidden="true"
              className="text-muted-foreground absolute top-2.5 left-2.5 size-4"
            />
            <Input
              aria-label={`Cari ${config.label.toLowerCase()}`}
              placeholder="Cari nama, fase, kategori..."
              className="h-9 pl-8 text-xs"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <TableDropdownFilter
            label={groupField.label}
            value={group}
            onChange={setGroup}
            options={[
              {
                id: "all",
                label: `Semua ${groupField.label}`,
                count: rows.length,
              },
              ...groups.map((value) => ({
                id: value,
                label: value,
                count: rows.filter((row) => row[groupField.name] === value)
                  .length,
              })),
            ]}
          />
          <TableDropdownFilter
            label="Status"
            value={status}
            onChange={setStatus}
            options={[
              { id: "all", label: "Semua Status", count: rows.length },
              {
                id: "active",
                label: "Aktif",
                count: rows.filter((row) => row.is_active).length,
              },
              {
                id: "inactive",
                label: "Nonaktif",
                count: rows.filter((row) => !row.is_active).length,
              },
            ]}
          />
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              className="h-9 text-xs"
              onClick={resetFilters}
            >
              Reset Filter
            </Button>
          )}
        </div>
        <Table aria-label={`Daftar ${config.label.toLowerCase()}`}>
          <caption className="sr-only">
            Daftar {config.label.toLowerCase()}
          </caption>
          <colgroup>
            {["5%", "32%", "16%", "16%", "15%", "10%", "6%"].map(
              (width, index) => (
                <col key={index} style={{ width }} />
              )
            )}
          </colgroup>
          <TableHeader>
            <TableRow>
              <TableHead scope="col" className="text-center font-mono">
                No
              </TableHead>
              {columns.map((column) => (
                <TableHead scope="col" key={column.name}>
                  {column.label}
                </TableHead>
              ))}
              <TableHead scope="col">Status</TableHead>
              <TableHead scope="col" className="text-right">
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pagination.items.map((row, index) => (
              <TableRow key={row.id}>
                <TableCell
                  data-label="No"
                  className="text-muted-foreground text-center font-mono text-xs"
                >
                  {pagination.start + index}
                </TableCell>
                {columns.map((column, columnIndex) => (
                  <TableCell key={column.name} data-label={column.label}>
                    {columnIndex === 0 ? (
                      <>
                        <p className="text-sm font-semibold">
                          {String(row[column.name] ?? row.id)}
                        </p>
                        <p className="text-muted-foreground mt-1 font-mono text-[11px]">
                          {row.id}
                        </p>
                      </>
                    ) : column.name === groupField.name ? (
                      <Badge
                        variant="info"
                        className="h-auto text-[10px] whitespace-normal"
                      >
                        {String(row[column.name] ?? "?")}
                      </Badge>
                    ) : column.name === "estimated_price" ? (
                      <span className="font-medium tabular-nums">
                        {formatRupiah(Number(row[column.name] ?? 0))}
                      </span>
                    ) : (
                      <p
                        className="line-clamp-2 text-xs"
                        title={String(row[column.name] ?? "")}
                      >
                        {String(row[column.name] ?? "?") || "?"}
                      </p>
                    )}
                  </TableCell>
                ))}
                <TableCell data-label="Status">
                  <Badge
                    variant={row.is_active ? "success" : "destructive"}
                    className="text-[10px]"
                  >
                    {row.is_active ? "Aktif" : "Nonaktif"}
                  </Badge>
                </TableCell>
                <TableCell data-label="Aksi" className="text-right">
                  <TableActionDropdown
                    title="Tindakan"
                    triggerAriaLabel={`Tindakan ${String(row.name ?? row.title ?? row.id)}`}
                    items={[
                      {
                        label: "Edit",
                        icon: <Pencil />,
                        disabled: busy,
                        onClick: () => {
                          setFormError("");
                          setEditing(row);
                        },
                      },
                      {
                        label: deletingId === row.id ? "Menghapus..." : "Hapus",
                        icon: <Trash2 />,
                        variant: "destructive",
                        disabled: busy,
                        onClick: () => {
                          void remove(row);
                        },
                      },
                    ]}
                  />
                </TableCell>
              </TableRow>
            ))}
            {!filtered.length && (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 3}
                  className="py-12 text-center"
                >
                  <p className="font-semibold">Tidak ada data ditemukan</p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {rows.length
                      ? "Sesuaikan pencarian atau filter untuk melihat data lainnya."
                      : "Tambahkan master data pertama untuk katalog ini."}
                  </p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div className="dark:text-muted-foreground flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-xs text-[#71717a] sm:px-6">
          <span>
            Menampilkan {pagination.start}?{pagination.end} dari{" "}
            {pagination.total} data{hasFilters && ` (total ${rows.length})`}
          </span>
          {hasFilters && (
            <Button
              variant="link"
              size={null}
              className="text-xs"
              onClick={resetFilters}
            >
              Reset Semua Filter
            </Button>
          )}
        </div>
      </Card>
      <TablePagination
        pagination={pagination}
        label={config.label.toLowerCase()}
      />
      <FormModal
        open={editing !== undefined}
        onClose={() => {
          if (!saving) setEditing(undefined);
        }}
        title={`${editing ? "Edit" : "Tambah"} ${config.label}`}
        description="Perubahan berlaku untuk katalog dan pilihan baru. Data workspace yang sudah dibuat tetap tersimpan."
      >
        <form key={editing?.id ?? "new"} onSubmit={save}>
          <FieldGroup className="gap-4 p-6">
            {formError && (
              <ActionAlert variant="destructive" message={formError} />
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((spec) => {
                const raw = editing?.[spec.name];
                const value = Array.isArray(raw)
                  ? raw.join("\n")
                  : String(raw ?? "");
                const props = {
                  id: `master-${spec.name}`,
                  name: spec.name,
                  required: spec.required,
                  defaultValue: value,
                  maxLength: 10000,
                };
                return (
                  <Field
                    key={spec.name}
                    className={
                      spec.type === "textarea" || spec.type === "list"
                        ? "sm:col-span-2"
                        : ""
                    }
                  >
                    <FieldLabel htmlFor={props.id}>
                      {spec.label}
                      {spec.required && " *"}
                    </FieldLabel>
                    {spec.name === "source_id" ? (
                      <NativeSelect {...props}>
                        <option value="">Tanpa sumber</option>
                        {sources
                          .filter(
                            (source) => source.is_active || source.id === value
                          )
                          .map((source) => (
                            <option key={source.id} value={source.id}>
                              {String(source.title)}
                            </option>
                          ))}
                      </NativeSelect>
                    ) : spec.options ? (
                      <NativeSelect
                        {...props}
                        defaultValue={value || spec.options[0]}
                      >
                        {spec.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </NativeSelect>
                    ) : spec.type === "textarea" || spec.type === "list" ? (
                      <Textarea {...props} rows={3} />
                    ) : (
                      <Input
                        {...props}
                        type={
                          spec.type === "number"
                            ? "number"
                            : spec.type === "url"
                              ? "url"
                              : "text"
                        }
                        min={spec.type === "number" ? 0 : undefined}
                        step={
                          spec.type === "number"
                            ? ["estimated_price", "order_index"].includes(
                                spec.name
                              )
                              ? 1
                              : "any"
                            : undefined
                        }
                      />
                    )}
                  </Field>
                );
              })}
            </div>
            <Field orientation="horizontal">
              <Checkbox
                id="master-active"
                name="is_active"
                defaultChecked={editing?.is_active ?? true}
              />
              <FieldLabel htmlFor="master-active">
                Aktif pada katalog dan pilihan baru
              </FieldLabel>
            </Field>
          </FieldGroup>
          <div className="bg-muted/30 flex justify-end gap-2 border-t px-6 py-4">
            <Button
              type="button"
              variant="outline"
              disabled={saving}
              onClick={() => setEditing(undefined)}
            >
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
