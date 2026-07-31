import { NextResponse, type NextRequest } from "next/server";

/**
 * Protected admin API prefixes — keep in sync with admin route handlers.
 * Auth enforcement lives in route handlers via `requireAdminUser` so the
 * app builds and runs without Clerk keys (local/CI stub mode).
 */
export const protectedPrefixes = [
  "/api/v1/admin",
] as const;

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-pathname", request.nextUrl.pathname);
  return response;
}

export const config = {
  matcher: ["/api/v1/admin/:path*"],
};
