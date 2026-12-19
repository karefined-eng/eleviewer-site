import { NextRequest, NextResponse } from "next/server"

export function proxy(_request: NextRequest) {
  const isDevelopment = process.env.NODE_ENV === "development"

  // Static prerendered pages cannot carry per-request nonces without forcing
  // dynamic rendering across the whole site, so keep a strict nonce-less CSP.
  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    isDevelopment
      ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com"
      : "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https: blob:",
    "font-src 'self' data:",
    "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
    "frame-src 'self'",
    "worker-src 'self' blob:",
    "upgrade-insecure-requests",
  ].join("; ")

  const response = NextResponse.next()
  response.headers.set("Content-Security-Policy", csp)
  return response
}
