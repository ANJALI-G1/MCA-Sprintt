"use client";

import { useAuth } from "@/hooks/useAuth";
import { navItems, type NavItem } from "@/lib/navigation";
import { NavLink } from "@/components/layout/NavLink";

interface BottomNavProps {
  onLockedClick: (item: NavItem) => void;
}

export function BottomNav({ onLockedClick }: BottomNavProps) {
  const { user } = useAuth();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-card px-1 py-1 md:hidden">
      {navItems.map((item) => (
        <NavLink
          key={item.href}
          {...item}
          variant="bottom"
          locked={Boolean(item.requiresAuth) && !user}
          onLockedClick={() => onLockedClick(item)}
        />
      ))}
    </nav>
  );
}
