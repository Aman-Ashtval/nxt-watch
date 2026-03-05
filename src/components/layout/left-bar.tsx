"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Flame, Gamepad2, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/trending", label: "Trending", Icon: Flame },
  { href: "/gaming", label: "Gaming", Icon: Gamepad2 },
  { href: "/saved-videos", label: "Saved videos", Icon: Bookmark },
];

export function LeftBar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex h-full w-56 shrink-0 flex-col border-r bg-background">
      <nav className="flex flex-1 flex-col gap-1 overflow-auto p-4">
        {links.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === href
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto shrink-0 border-t p-4">
        <p className="text-xs font-semibold uppercase text-muted-foreground">
          Contact Us
        </p>
        <div className="mt-2 flex gap-3">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
            aria-label="Facebook"
          >
            <span className="text-lg font-bold">f</span>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
            aria-label="Twitter"
          >
            <span className="text-lg font-bold">𝕏</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
            aria-label="LinkedIn"
          >
            <span className="text-lg font-bold">in</span>
          </a>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Enjoy! Now to see your channels and recommendations!
        </p>
      </div>
    </aside>
  );
}
