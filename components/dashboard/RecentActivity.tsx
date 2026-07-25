import { EmptyState } from "@/components/dashboard/EmptyState";
import { ClockIcon, CheckCircleIcon } from "@/components/layout/icons";
import type { RecentActivityItem } from "@/types/dashboard";

function formatAttemptedAt(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

const QUIZ_TYPE_LABEL: Record<RecentActivityItem["quizType"], string> = {
  partQuiz: "Part Quiz",
  chapterAssessment: "Chapter Assessment",
};

interface RecentActivityProps {
  items: RecentActivityItem[];
  heading?: string;
}

export function RecentActivity({ items, heading = "Recent Activity" }: RecentActivityProps) {
  return (
    <section aria-labelledby="recent-activity-heading" className="flex flex-col gap-4">
      <h2 id="recent-activity-heading" className="text-lg font-semibold text-foreground">
        {heading}
      </h2>

      {items.length === 0 ? (
        <EmptyState
          icon={ClockIcon}
          title="No activity yet"
          description="Attempt your first quiz to see your recent activity here."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors duration-200 hover:border-border-strong"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  item.passed ? "bg-success/15 text-success" : "bg-error/15 text-error"
                }`}
              >
                <CheckCircleIcon className="h-5 w-5" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-sm font-medium text-foreground">
                  {QUIZ_TYPE_LABEL[item.quizType]} — {item.chapterTitle}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.subjectName ? `${item.subjectName} · ` : ""}
                  {formatAttemptedAt(item.attemptedAt)}
                </span>
              </div>
              <div className="shrink-0 text-right">
                <span className="text-sm font-semibold text-foreground">
                  {item.score}/{item.totalMarks}
                </span>
                <p className="text-xs text-muted-foreground">{Math.round(item.percentage)}%</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
