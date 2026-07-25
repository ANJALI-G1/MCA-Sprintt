export function QuizSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <div className="h-6 w-2/3 animate-pulse rounded bg-muted" />
      <div className="h-2 w-full animate-pulse rounded-full bg-muted" />
      <div className="h-56 animate-pulse rounded-2xl bg-muted" />
      <div className="h-11 w-full animate-pulse rounded-xl bg-muted" />
    </div>
  );
}
