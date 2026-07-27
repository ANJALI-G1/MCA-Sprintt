"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { navItems } from "@/lib/navigation";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { LogoMark, ChevronIcon, SunIcon, MoonIcon } from "@/components/layout/icons";
import Image from "next/image";

interface HeaderProps {
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export function Header({ isSidebarCollapsed, onToggleSidebar }: HeaderProps) {
  const { user, isLoading } = useAuth();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const redirectParam = `?redirect=${encodeURIComponent(pathname)}`;

  const activeItem = navItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
  const pageTitle = activeItem?.label ?? "IGDTUW MCA Prep";

  const initial = user?.name?.trim().charAt(0).toUpperCase() ?? "?";

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-card px-4 md:px-6">
      {/* <div className="flex items-center gap-2">
        <LogoMark className="h-8 w-8 text-primary" />
        <span className="hidden text-sm font-semibold text-foreground sm:inline">
          MCA-Sprintt
        </span>
      </div> */}
      <div className="flex items-center gap-2 rounded-2xl">
  <Image
    src="/logo.png"
    alt="MCA-Sprintt Logo"
    width={32}
    height={32}
    className="h-8 w-8 object-contain rounded-md rounded-4xl"
  />

  <span className="hidden text-sm font-semibold text-foreground sm:inline">
    MCA-Sprintt
  </span>
</div>

      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="hidden h-8 w-8 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40 md:inline-flex"
      >
        <ChevronIcon
          className={`h-4 w-4 transition-transform duration-200 ${
            isSidebarCollapsed ? "rotate-180" : ""
          }`}
        />
      </button>

      <div className="hidden h-6 w-px bg-border md:block" />

      <h1 className="flex-1 truncate text-base font-semibold text-foreground md:text-lg">
        {pageTitle}
      </h1>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-all duration-150 hover:bg-muted hover:text-foreground active:scale-95 focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
        </button>
        {isLoading ? (
          <div className="h-9 w-9 animate-pulse rounded-full bg-muted" />
        ) : user ? (
          <>
            <span className="hidden text-sm font-medium text-foreground sm:inline">
              {user.name}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-15 text-sm font-semibold text-brand ring-1 ring-brand-30">
              {initial}
            </div>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link
              href={`/login${redirectParam}`}
              className="hidden rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:border-border-strong hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40 sm:inline-flex sm:items-center"
            >
              Log In
            </Link>
            <Link
              href={`/register${redirectParam}`}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              Create Account
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
