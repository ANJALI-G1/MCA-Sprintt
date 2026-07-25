import { AppShell } from "@/components/layout/AppShell";

// AuthGuard is applied per-subtree now (see dashboard/progress/profile/
// settings/quiz layout.tsx files below this one), not globally here —
// Subjects/Chapters/Lessons under this same folder are intentionally
// public so guests can browse content; only quiz-taking requires an
// account. The folder name predates that split.
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
