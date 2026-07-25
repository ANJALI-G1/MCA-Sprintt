import { StatCard } from "@/components/dashboard/StatCard";
import { CheckCircleIcon, TargetIcon, FlameIcon } from "@/components/layout/icons";
import type { ProgressSummary } from "@/types/dashboard";

interface QuickStatsProps {
  progress: ProgressSummary;
  quizzesAttempted: number;
}

export function QuickStats({ progress, quizzesAttempted }: QuickStatsProps) {
  return (
    <section aria-labelledby="progress-summary-heading" className="flex flex-col gap-4">
      <h2 id="progress-summary-heading" className="text-lg font-semibold text-foreground">
        Progress Summary
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard
          icon={CheckCircleIcon}
          label="Subjects Completed"
          value={`${progress.completedSubjects}/${progress.totalSubjects}`}
          helperText="Subjects fully finished"
          tone="brand"
        />
        <StatCard
          icon={CheckCircleIcon}
          label="Chapters Completed"
          value={`${progress.completedChapters}/${progress.totalChapters}`}
          helperText="Chapters fully finished"
          tone="success"
        />
        <StatCard
          icon={CheckCircleIcon}
          label="Lessons Completed"
          value={`${progress.completedLessons}/${progress.totalLessons}`}
          helperText="Across all subjects"
          tone="brand"
          featured
        />
        <StatCard
          icon={CheckCircleIcon}
          label="Quizzes Completed"
          value={`${progress.completedQuizzes}/${progress.totalQuizzes}`}
          helperText="Passed quizzes"
          tone="success"
        />
        <StatCard
          icon={TargetIcon}
          label="Quizzes Attempted"
          value={`${quizzesAttempted}`}
          helperText="Including retakes"
          tone="warning"
        />
        <StatCard
          icon={FlameIcon}
          label="Current Streak"
          value="—"
          helperText="Not tracked yet"
          tone="muted"
          muted
        />
      </div>
    </section>
  );
}
