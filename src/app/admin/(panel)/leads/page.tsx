import LeadsManager from "@/components/admin/LeadsManager";
import { getLeads } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const leads = await getLeads();
  return <LeadsManager initialLeads={leads} />;
}
