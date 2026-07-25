import { AuthGuard } from "@/components/auth/AuthGuard";

// Covers both the quiz-taking page and the results page nested under it —
// quiz attempts require an account; the lessons/chapters/subjects pages
// under the sibling folders in this same route group remain public.
export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>;
}
