import { NextResponse } from "next/server";

// সব অনুরোধের আগে চলে: ভুয়া অনুরোধ আটকানো ও নিরাপত্তা হেডার বসানো
export function proxy(request) {
  const { method, nextUrl, headers } = request;

  // অন্য সাইট থেকে পাঠানো বদলানোর অনুরোধ (POST/PATCH/DELETE) আটকানো
  if (nextUrl.pathname.startsWith("/api/") && !["GET", "HEAD", "OPTIONS"].includes(method)) {
    const origin = headers.get("origin");
    if (origin) {
      let same = false;
      try {
        same = new URL(origin).host === (headers.get("x-forwarded-host") || headers.get("host"));
      } catch {}
      if (!same) {
        return NextResponse.json({ error: "forbidden" }, { status: 403 });
      }
    }
  }

  const res = NextResponse.next();
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (process.env.NODE_ENV === "production") {
    res.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
