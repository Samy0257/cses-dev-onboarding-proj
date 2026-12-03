import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

// Runs before every matched request (see `config.matcher` below).
export function proxy(request: NextRequest) {
  const signedIn = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (signedIn) {
    return NextResponse.next();
  }

  // Signed-out API requests get a 401 JSON error.
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return Response.json({ error: "Not signed in" }, { status: 401 });
  }

  // Signed-out page requests go to the sign-in page.
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/", "/api/counters/:path*", "/api/me"],
};