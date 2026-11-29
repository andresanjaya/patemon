import { redirect } from "next/navigation";
import { assertAdminSession } from "@/features/admin/auth";
import { MASTER_DATA, isMasterTable } from "@/features/admin/master-data";

export default async function MasterDataPage({
  searchParams,
}: {
  searchParams: Promise<{ table?: string }>;
}) {
  const session = await assertAdminSession();
  if (session.role !== "superadmin") redirect("/admin");
  const { table: requested } = await searchParams;
  const table =
    requested && isMasterTable(requested) ? requested : "ceremony_templates";
  redirect(`/admin/master-data/${MASTER_DATA[table].slug}`);
}
