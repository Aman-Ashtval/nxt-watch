"use client";

import { Header } from "./header";
import { LeftBar } from "./left-bar";
import { AuthGuard } from "@/components/auth/auth-guard";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex h-screen flex-col bg-background">
        <Header />
        <div className="flex min-h-0 flex-1">
          <LeftBar />
          <main className="min-h-0 flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
