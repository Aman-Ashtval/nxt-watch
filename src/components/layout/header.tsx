"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Cookies from "js-cookie";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const LIGHT_LOGO =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png";
const DARK_LOGO =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme, resolvedTheme } = useTheme();

  const logoUrl = resolvedTheme === "dark" ? DARK_LOGO : LIGHT_LOGO;

  function handleLogout() {
    Cookies.remove("jwt_token");
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background px-4 md:px-6">
      <Sheet>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] p-0">
          <SheetHeader className="p-4 border-b">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav className="p-4">
            <NavLinks pathname={pathname} onNavigate={() => {}} />
          </nav>
        </SheetContent>
      </Sheet>

      <Link href="/" className="flex items-center shrink-0">
        <Image
          src={logoUrl}
          alt="NxtWatch"
          width={120}
          height={34}
          unoptimized
          className="h-8 w-auto"
        />
      </Link>

      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Account menu">
              <LogOut className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <p className="px-2 py-1.5 text-sm text-muted-foreground">
              Are you sure you want to logout?
            </p>
            <DropdownMenuItem onClick={handleLogout}>
              Confirm
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export function NavLinks({
  pathname,
  onNavigate,
  className,
}: {
  pathname: string;
  onNavigate?: () => void;
  className?: string;
}) {
  const links = [
    { href: "/", label: "Home", icon: "Home" },
    { href: "/trending", label: "Trending", icon: "TrendingUp" },
    { href: "/gaming", label: "Gaming", icon: "Gamepad2" },
    { href: "/saved-videos", label: "Saved videos", icon: "Bookmark" },
  ];

  return (
    <ul className={cn("space-y-1", className)}>
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            onClick={onNavigate}
            className={cn(
              "block rounded-md px-3 py-2 text-sm font-medium transition-colors",
              pathname === href
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
            )}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
