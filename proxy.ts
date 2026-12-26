import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const caseStudySlugs = new Set(["vybemovies"]);

/**
 * next.config redirects skip custom headers, so the old case-study URL
 * is redirected here with the same security headers as other responses.
 *
 * Unknown case-study URLs have to 404 before the App Shell streams.
 * Cache Components otherwise keeps a 200 after notFound() inside Suspense.
 */
function applySecurityHeaders(response: NextResponse) {
  const isDev = process.env.NODE_ENV === "development";
  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    `connect-src 'self' https://cloudflareinsights.com${isDev ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  response.headers.set("Content-Security-Policy", contentSecurityPolicy);
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );

  if (!isDev) {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload",
    );
  }

  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);

  if (!match) {
    return NextResponse.next();
  }

  const slug = match[1];

  if (slug === "vybemoves") {
    return applySecurityHeaders(
      NextResponse.redirect(new URL("/work/vybemovies", request.url), 308),
    );
  }

  if (!caseStudySlugs.has(slug)) {
    const url = request.nextUrl.clone();
    url.pathname = "/__missing-case-study";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/work/:slug",
};
