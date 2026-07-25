"use client";

import { useAuth } from "@/hooks/useAuth";
import { navItems, type NavItem } from "@/lib/navigation";
import { NavLink } from "@/components/layout/NavLink";

interface SidebarProps {
  collapsed: boolean;
  onLockedClick: (item: NavItem) => void;
}

export function Sidebar({ collapsed, onLockedClick }: SidebarProps) {
  const { user } = useAuth();

  return (
    <aside
      className={`hidden shrink-0 self-start border-r border-border bg-card transition-[width] duration-200 md:sticky md:top-16 md:flex md:h-[calc(100vh-4rem)] md:flex-col md:gap-1.5 md:overflow-y-auto md:p-3 ${
        collapsed ? "md:w-[72px]" : "md:w-60"
      }`}
    >
      {navItems.map((item) => (
        <NavLink
          key={item.href}
          {...item}
          variant="sidebar"
          collapsed={collapsed}
          locked={Boolean(item.requiresAuth) && !user}
          onLockedClick={() => onLockedClick(item)}
        />
      ))}
    </aside>
  );
}
