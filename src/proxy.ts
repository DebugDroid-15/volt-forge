import { NextRequest, NextResponse } from "next/server";

const ALLOWED_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

const BLOCKED_PATH_PREFIXES = [
  "/api",
  "/.env",
  "/.git",
  "/.hg",
  "/.svn",
  "/.well-known/security",
  "/wp-admin",
  "/wp-login",
  "/wp-content",
  "/admin",
  "/graphql",
  "/php",
  "/cgi-bin",
];

function blockedResponse(status: number, message: string) {
  return new NextResponse(message, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
    },
  });
}

export function proxy(request: NextRequest) {
  // 1. Block Server Action & middleware-subrequest spoofing headers (zero Server Actions exist)
  if (
    request.headers.has("next-action") ||
    request.headers.has("x-middleware-subrequest")
  ) {
    return blockedResponse(403, "Forbidden");
  }

  // 2. Enforce strict read-only HTTP method allowlist (no backend mutations exist)
  if (!ALLOWED_METHODS.has(request.method.toUpperCase())) {
    return blockedResponse(405, "Method Not Allowed");
  }

  // 3. Block common scanner/probe paths & hidden dotfile paths
  const pathname = request.nextUrl.pathname.toLowerCase();
  if (
    BLOCKED_PATH_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    ) ||
    pathname.includes("..")
  ) {
    return blockedResponse(403, "Forbidden");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
