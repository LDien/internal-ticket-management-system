import { NextRequest, NextResponse } from "next/server";

const AUTH_COOKIE_NAME = "auth-token";

export function middleware(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const { pathname, search } = request.nextUrl;

  const isRootPage = pathname === "/";
  const isLoginPage = pathname === "/login";
  const isProtectedRoute =
    pathname === "/tickets" || pathname.startsWith("/tickets/");

  // Mở trang chủ thì tự chuyển theo trạng thái đăng nhập
  if (isRootPage) {
    return NextResponse.redirect(
      new URL(token ? "/tickets" : "/login", request.url),
    );
  }

  // Đã login thì không cho vào lại trang login
  if (isLoginPage && token) {
    return NextResponse.redirect(new URL("/tickets", request.url));
  }

  // Chưa login thì chặn toàn bộ route /tickets
  if (isProtectedRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/tickets", "/tickets/:path*"],
};
