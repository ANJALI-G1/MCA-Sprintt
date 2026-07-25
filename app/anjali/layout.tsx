import { AdminSidebar } from "@/components/admin/AdminSidebar";

// Deliberately outside app/(protected) and app/(auth) — no AuthGuard, no
// AppShell. This panel is for personal/local content management only, per
// explicit instruction: no auth, no roles, no permissions here. Writes still
// go through the same protected APIs the rest of the app uses (unchanged),
// so Create/Edit/Delete require an existing logged-in session in the
// browser — reads (tables, dropdowns) work with no login at all.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-x-auto p-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">{children}</div>
      </main>
    </div>
  );
}
