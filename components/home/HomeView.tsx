"use client";

import { useAuth } from "@/hooks/useAuth";
import { GuestHomeView } from "@/components/home/GuestHomeView";
import { AuthenticatedHomeView } from "@/components/home/AuthenticatedHomeView";

export function HomeView() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8">
        <div className="h-40 animate-pulse rounded-2xl bg-muted" />
        <div className="h-32 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  return user ? <AuthenticatedHomeView /> : <GuestHomeView />;
}
