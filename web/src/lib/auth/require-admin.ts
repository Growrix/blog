import { hasClerk } from "@/lib/env";
import { apiError } from "@/lib/api/errors";

/**
 * Protect admin APIs. When Clerk is not configured, return 503 so we never
 * silently open admin routes. When configured, require a Clerk session.
 */
export async function requireAdminUser() {
  if (!hasClerk()) {
    return {
      ok: false as const,
      response: apiError(
        503,
        "AUTH_NOT_CONFIGURED",
        "Clerk is not configured. Paste keys into .env.local to enable admin APIs.",
      ),
    };
  }

  const { auth } = await import("@clerk/nextjs/server");
  const session = await auth();
  if (!session.userId) {
    return {
      ok: false as const,
      response: apiError(401, "UNAUTHORIZED", "Authentication required."),
    };
  }

  return { ok: true as const, userId: session.userId };
}
