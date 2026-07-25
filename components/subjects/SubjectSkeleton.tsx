export function SubjectSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <div className="h-28 animate-pulse rounded-2xl bg-muted" />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-11 flex-1 animate-pulse rounded-xl bg-muted" />
        <div className="h-11 w-40 animate-pulse rounded-xl bg-muted" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-40 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
