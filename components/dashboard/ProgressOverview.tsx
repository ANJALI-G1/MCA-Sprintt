import { ProgressRing } from "@/components/dashboard/ProgressRing";
import { ProgressIcon } from "@/components/layout/icons";
import type { ProgressSummary } from "@/types/dashboard";

function ProgressBarRow({
  label,
  completed,
  total,
}: {
  label: string;
  completed: number;
  total: number;
}) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="text-muted-foreground">
          {completed}/{total}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function ProgressOverview({ progress }: { progress: ProgressSummary }) {
  return (
    <section
      aria-labelledby="progress-overview-heading"
      className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:gap-8 md:p-8"
    >
      <div className="flex items-center gap-3 md:flex-col md:items-center">
        <ProgressRing percentage={progress.overallPercentage} size={112} strokeWidth={10}>
          <span className="text-2xl font-semibold text-foreground">
            {Math.round(progress.overallPercentage)}%
          </span>
        </ProgressRing>
        <div className="flex items-center gap-2 md:mt-2">
          <ProgressIcon className="h-4 w-4 text-muted-foreground" />
          <h2 id="progress-overview-heading" className="text-sm font-medium text-muted-foreground">
            Overall Progress
          </h2>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4">
        <ProgressBarRow
          label="Subjects"
          completed={progress.completedSubjects}
          total={progress.totalSubjects}
        />
        <ProgressBarRow
          label="Chapters"
          completed={progress.completedChapters}
          total={progress.totalChapters}
        />
        <ProgressBarRow
          label="Lessons"
          completed={progress.completedLessons}
          total={progress.totalLessons}
        />
        <ProgressBarRow
          label="Quizzes"
          completed={progress.completedQuizzes}
          total={progress.totalQuizzes}
        />
      </div>
    </section>
  );
}
