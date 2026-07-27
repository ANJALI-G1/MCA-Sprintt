"use client";

import { useState, type ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { AuthPromptModal } from "@/components/auth/AuthPromptModal";
import { LockIcon } from "@/components/layout/icons";
import type { NavItem } from "@/lib/navigation";

export function AppShell({ children }: { children: ReactNode }) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [lockedItem, setLockedItem] = useState<NavItem | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header
        isSidebarCollapsed={isSidebarCollapsed}
        onToggleSidebar={() => setIsSidebarCollapsed((prev) => !prev)}
      />
      <div className="flex flex-1">
        <Sidebar collapsed={isSidebarCollapsed} onLockedClick={setLockedItem} />
        <main className="flex-1 px-4 pb-20 pt-6 md:px-8 md:pb-8">{children}</main>
      </div>
      {/* <BottomNav onLockedClick={setLockedItem} /> */}

      {lockedItem && (
        <AuthPromptModal
          icon={LockIcon}
          title={`Unlock ${lockedItem.label}`}
          subtitle={`Create a free account to access ${lockedItem.label}.`}
          redirectTo={lockedItem.href}
          onClose={() => setLockedItem(null)}
        />
      )}
    </div>
  );
}
