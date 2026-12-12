import { NextResponse, type NextRequest } from "next/server";

// English URLs remain unchanged; both languages share statically generated routes.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  // Rewrites can re-enter Proxy at their destination. Both locale routes must pass through.
  if (/^\/(?:en|ta)(?:\/|$)/.test(url.pathname)) return NextResponse.next();
  url.pathname = `/en${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
