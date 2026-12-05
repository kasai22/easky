import { NextResponse, type NextRequest } from "next/server";
import { getVisibleProjects } from "@/lib/projects";

/**
 * With Cache Components, a case study for an unknown slug streams the
 * not-found UI with a 200 status (plus `noindex`). Checking the slug here,
 * before rendering starts, returns a real 404 status instead.
 */
const visibleSlugs = new Set(getVisibleProjects().map((p) => p.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !visibleSlugs.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_case-study-not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/work/:slug",
};
