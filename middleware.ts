import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const JWT_COOKIE = "jwt_token";
const LOGIN_PATH = "/login";

export function middleware(request: NextRequest) {
  const token = request.cookies.get(JWT_COOKIE)?.value?.trim();
  const pathname = request.nextUrl.pathname;
  const isLoginPage = pathname === LOGIN_PATH;

  // Allow login page: redirect to home if already authenticated
  if (isLoginPage) {
    if (token) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  // Protect all other routes: redirect to login if not authenticated
  if (!token) {
    const loginUrl = new URL(LOGIN_PATH, request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/trending",
    "/gaming",
    "/saved-videos",
    "/videos/:path*",
  ],
};
