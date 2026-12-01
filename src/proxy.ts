import { NextResponse } from "next/server";

export function proxy() {
  // Return the 404 before a prerendered page shell starts streaming.
  if (process.env.NODE_ENV === "production" && !process.env.SUPABASE_URL?.trim()) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  }
  return NextResponse.next();
}

export const config = { matcher: "/admin/:path*" };
