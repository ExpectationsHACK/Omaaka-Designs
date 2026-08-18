import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "./types";

const CUSTOMER_PROTECTED_PREFIXES = ["/account", "/checkout"];

type PendingCookie = { name: string; value: string; options?: CookieOptions };

export async function updateSession(request: NextRequest) {
  const cookiesToApply: PendingCookie[] = [];

  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToApply.push(...cookiesToSet);
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname, search } = request.nextUrl;

  // Forward the verified user's email as a request header so Server Components
  // (e.g. the root layout's navbar) can read it via next/headers instead of
  // paying for a second Supabase Auth round trip on every page.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-email", user?.email ?? "");

  const isCustomerProtected = CUSTOMER_PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  if (isCustomerProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?redirect=${encodeURIComponent(pathname + search)}`;
    const response = NextResponse.redirect(url);
    cookiesToApply.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
    return response;
  }

  const isAdminRoute = pathname.startsWith("/admin") && pathname !== "/admin/login";
  if (isAdminRoute) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = `?redirect=${encodeURIComponent(pathname + search)}`;
      const response = NextResponse.redirect(url);
      cookiesToApply.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      return response;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .single();

    if (!profile?.is_admin) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "?error=not_authorized";
      const response = NextResponse.redirect(url);
      cookiesToApply.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      return response;
    }

    // Already verified above — let the admin layout trust this header instead
    // of re-querying the profile on every single admin page load.
    requestHeaders.set("x-is-admin", "1");
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  cookiesToApply.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
  return response;
}
