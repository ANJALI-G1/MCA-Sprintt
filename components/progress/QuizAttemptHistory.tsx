import { EmptyState } from "@/components/dashboard/EmptyState";
import { ClockIcon, CheckCircleIcon } from "@/components/layout/icons";
import type { AttemptHistoryItem } from "@/types/progress";

function formatAttemptedAt(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

const QUIZ_TYPE_LABEL: Record<AttemptHistoryItem["quizType"], string> = {
  partQuiz: "Part Quiz",
  chapterAssessment: "Chapter Assessment",
};

export function QuizAttemptHistory({ items }: { items: AttemptHistoryItem[] }) {
  return (
    <section aria-labelledby="attempt-history-heading" className="flex flex-col gap-4">
      <h2 id="attempt-history-heading" className="text-lg font-semibold text-foreground">
        Quiz Attempt History
      </h2>

      {items.length === 0 ? (
        <EmptyState
          icon={ClockIcon}
          title="No quiz attempts yet"
          description="Attempt a quiz to see your full history and weak topics here."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 transition-colors duration-200 hover:border-border-strong"
            >
              <div className="flex items-center gap-4">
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
              </div>

              {item.weakTopics.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {item.weakTopics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-warning/10 px-2.5 py-0.5 text-xs font-medium text-warning"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
