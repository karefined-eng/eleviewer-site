import { NextRequest, NextResponse } from "next/server"

export function proxy(request: NextRequest) {
  const nonce = crypto.randomUUID().replaceAll("-", "")
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-nonce", nonce)
  const isDevelopment = process.env.NODE_ENV === "development"

  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    isDevelopment
      ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com"
      : `script-src 'nonce-${nonce}' 'strict-dynamic'`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https: blob:",
    "font-src 'self' data:",
    "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
    "frame-src 'self'",
    "worker-src 'self' blob:",
    ...(isDevelopment ? [] : ["require-trusted-types-for 'script'"]),
    "upgrade-insecure-requests",
  ].join("; ")

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  })
  response.headers.set("Content-Security-Policy", csp)
  return response
}
