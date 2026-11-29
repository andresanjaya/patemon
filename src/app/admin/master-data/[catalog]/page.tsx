import { notFound, redirect } from "next/navigation";
import { assertAdminSession } from "@/features/admin/auth";
import { getMasterTableFromSlug } from "@/features/admin/master-data";
import { listMasterDataAction } from "@/features/admin/master-data-actions";
import { MasterDataManager } from "@/features/admin/components/master-data-manager";

export default async function MasterCatalogPage({
  params,
}: {
  params: Promise<{ catalog: string }>;
}) {
  const session = await assertAdminSession();
  if (session.role !== "superadmin") redirect("/admin");
  const { catalog } = await params;
  const table = getMasterTableFromSlug(catalog);
  if (!table) notFound();
  const [result, sources] = await Promise.all([
    listMasterDataAction(table),
    listMasterDataAction("sources"),
  ]);
  return (
    <div className="container mx-auto max-w-7xl p-6 lg:p-8">
      <MasterDataManager
        key={table}
        table={table}
        sources={sources.rows}
        initialRows={result.rows}
        initialError={result.error || sources.error}
      />
    </div>
  );
}
