"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType, SVGProps } from "react";
import { LockIcon } from "@/components/layout/icons";

interface NavLinkProps {
  href: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  variant: "sidebar" | "bottom";
  collapsed?: boolean;
  // When locked, this renders as a button that opens the auth prompt
  // instead of a Link — clicking a locked item must never navigate to
  // the (guarded) destination or 404, only offer to unlock it.
  locked?: boolean;
  onLockedClick?: () => void;
}

export function NavLink({
  href,
  label,
  icon: Icon,
  variant,
  collapsed = false,
  locked = false,
  onLockedClick,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  if (variant === "bottom") {
    const className = `flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-xs transition-all duration-200 ${
      isActive ? "font-semibold text-brand" : "font-medium text-foreground/70 hover:text-foreground"
    }`;
    const content = (
      <>
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 ${
            isActive ? "bg-brand-15" : ""
          }`}
        >
          <Icon className={`transition-all duration-200 ${isActive ? "h-6 w-6" : "h-5 w-5"}`} />
        </span>
        <span className="flex items-center gap-1">
          {label}
          {locked && <LockIcon className="h-3 w-3 text-muted-foreground" />}
        </span>
      </>
    );

    if (locked) {
      return (
        <button type="button" onClick={onLockedClick} className={className}>
          {content}
        </button>
      );
    }

    return (
      <Link href={href} aria-current={isActive ? "page" : undefined} className={className}>
        {content}
      </Link>
    );
  }

  const sidebarClassName = `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
    isActive
      ? "bg-brand-10 font-semibold text-foreground"
      : "font-medium text-foreground/70 hover:bg-muted hover:text-foreground"
  } ${collapsed ? "justify-center" : ""}`;

  const sidebarContent = (
    <>
      {isActive && (
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand" />
      )}
      <span
        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
          isActive ? "bg-brand-15 text-brand" : "text-foreground/70 group-hover:text-foreground"
        }`}
      >
        <Icon className={`transition-all duration-200 ${isActive ? "h-5 w-5" : "h-4 w-4"}`} />
        {locked && collapsed && (
          <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-card text-muted-foreground ring-1 ring-border">
            <LockIcon className="h-2 w-2" />
          </span>
        )}
      </span>
      {!collapsed && (
        <span className="flex flex-1 items-center justify-between gap-2">
          {label}
          {locked && <LockIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
        </span>
      )}
    </>
  );

  if (locked) {
    return (
      <button
        type="button"
        onClick={onLockedClick}
        title={collapsed ? `${label} (requires an account)` : undefined}
        className={sidebarClassName}
      >
        {sidebarContent}
      </button>
    );
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      title={collapsed ? label : undefined}
      className={sidebarClassName}
    >
      {sidebarContent}
    </Link>
  );
}
