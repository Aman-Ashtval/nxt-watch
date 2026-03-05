"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Cookies from "js-cookie";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { loginRequest } from "@/lib/api";
import { cn } from "@/lib/utils";

const LIGHT_LOGO =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png";
const DARK_LOGO =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/";
  const { resolvedTheme } = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isDark = resolvedTheme === "dark";
  const logoUrl = isDark ? DARK_LOGO : LIGHT_LOGO;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginRequest(username, password);
      Cookies.set("jwt_token", data.jwt_token, { expires: 30 });
      router.replace(from);
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { error_msg?: string } } })?.response?.data?.error_msg;
      setError(message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={cn(
        "min-h-screen flex flex-col items-center justify-center p-4",
        "bg-background text-foreground"
      )}
    >
      <div className="w-full max-w-md rounded-xl border bg-card p-8 shadow-lg">
        <div className="mb-8 flex justify-center">
          <Image
            src={logoUrl}
            alt="NxtWatch"
            width={180}
            height={52}
            unoptimized
            priority
          />
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-foreground"
            >
              USERNAME
            </label>
            <Input
              id="username"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-background"
              required
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-foreground"
            >
              PASSWORD
            </label>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background"
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="show-password"
              checked={showPassword}
              onCheckedChange={(checked) =>
                setShowPassword(checked === true)
              }
            />
            <label
              htmlFor="show-password"
              className="text-sm text-muted-foreground cursor-pointer"
            >
              Show Password
            </label>
          </div>
          {error && (
            <p className="text-sm text-destructive">*{error}</p>
          )}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
