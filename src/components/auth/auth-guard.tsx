"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Cookies from "js-cookie";

const JWT_COOKIE = "jwt_token";
const LOGIN_PATH = "/login";

/**
 * Client-side guard: only render children if user has jwt_token cookie.
 * Redirects to /login when unauthenticated (handles client nav and hydration).
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const token = Cookies.get(JWT_COOKIE)?.trim();
    if (!token) {
      const from = pathname && pathname !== "/" ? pathname : "";
      const url = from ? `${LOGIN_PATH}?from=${encodeURIComponent(from)}` : LOGIN_PATH;
      router.replace(url);
      return;
    }
    setAllowed(true);
  }, [router, pathname]);

  if (!allowed) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
}
