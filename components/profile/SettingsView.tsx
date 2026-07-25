import { EmptyState } from "@/components/dashboard/EmptyState";
import { SettingsIcon } from "@/components/layout/icons";
import { AccountActions } from "@/components/profile/AccountActions";
import { ThemeToggle } from "@/components/profile/ThemeToggle";

export function SettingsView() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <section aria-labelledby="appearance-heading" className="flex flex-col gap-4">
        <h2 id="appearance-heading" className="text-lg font-semibold text-foreground">
          Appearance
        </h2>
        <div className="rounded-2xl border border-border bg-card p-6">
          <ThemeToggle />
        </div>
      </section>

      <EmptyState
        icon={SettingsIcon}
        title="Account settings are coming soon"
        description="Editing your profile, changing your password, and uploading a profile photo aren't supported yet — check back once these are available."
      />
      <AccountActions />
    </div>
  );
}
