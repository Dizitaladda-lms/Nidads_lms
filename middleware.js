import { NextResponse } from "next/server";

const NOINDEX_HEADER = "noindex, nofollow";

export function middleware(request) {
  const response = NextResponse.next();
  const pathname = request.nextUrl.pathname;

  const isProtectedRoute = pathname.startsWith("/admin") || pathname.startsWith("/api") || pathname.startsWith("/video-portal");

  if (isProtectedRoute) {
    response.headers.set("X-Robots-Tag", NOINDEX_HEADER);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
