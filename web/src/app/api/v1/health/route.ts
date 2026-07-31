import { apiOk } from "@/lib/api/errors";
import { env, hasBeehiiv, hasClerk, hasSanity, hasSupabase } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function GET() {
  return apiOk({
    ok: true,
    service: "ai-content-affiliate-platform",
    env: env.appEnv,
    checks: {
      clerk: hasClerk() ? "configured" : "stub",
      sanity: hasSanity() ? "configured" : "fixtures",
      supabase: hasSupabase() ? "configured" : "stub",
      beehiiv: hasBeehiiv() ? "configured" : "stub",
    },
  });
}
