import { apiOk } from "@/lib/api/errors";
import { requireAdminUser } from "@/lib/auth/require-admin";
import { getServiceSupabase, stubAffiliateLinks } from "@/lib/db/supabase";

export async function GET() {
  const authResult = await requireAdminUser();
  if (!authResult.ok) return authResult.response;

  const supabase = getServiceSupabase();
  if (!supabase) {
    return apiOk({ links: stubAffiliateLinks, mode: "stub" });
  }

  const { data, error } = await supabase
    .from("affiliate_links")
    .select("id, link_key, destination_url, is_active, tool_slug, program_id")
    .order("updated_at", { ascending: false })
    .limit(200);

  if (error) {
    return apiOk({ links: [], mode: "error", message: error.message });
  }

  return apiOk({ links: data ?? [], mode: "supabase" });
}
