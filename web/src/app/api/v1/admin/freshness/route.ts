import { apiOk } from "@/lib/api/errors";
import { requireAdminUser } from "@/lib/auth/require-admin";
import { getServiceSupabase, stubFreshness } from "@/lib/db/supabase";

export async function GET() {
  const authResult = await requireAdminUser();
  if (!authResult.ok) return authResult.response;

  const supabase = getServiceSupabase();
  if (!supabase) {
    return apiOk({ items: stubFreshness, mode: "stub" });
  }

  const { data, error } = await supabase
    .from("content_freshness")
    .select("*")
    .order("next_review_at", { ascending: true })
    .limit(100);

  if (error) {
    return apiOk({ items: [], mode: "error", message: error.message });
  }

  return apiOk({ items: data ?? [], mode: "supabase" });
}
