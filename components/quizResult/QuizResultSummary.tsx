import { ProgressRing } from "@/components/dashboard/ProgressRing";
import { CheckCircleIcon, AlertIcon } from "@/components/layout/icons";

interface QuizResultSummaryProps {
  title: string;
  score: number;
  totalMarks: number;
  percentage: number;
  passed: boolean;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  weakTopics: string[];
}

export function QuizResultSummary({
  title,
  score,
  totalMarks,
  percentage,
  passed,
  correctAnswers,
  wrongAnswers,
  unanswered,
  weakTopics,
}: QuizResultSummaryProps) {
  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold text-foreground md:text-xl">{title}</h2>
          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
              passed ? "bg-success/10 text-success" : "bg-error/10 text-error"
            }`}
          >
            {passed ? <CheckCircleIcon className="h-3.5 w-3.5" /> : <AlertIcon className="h-3.5 w-3.5" />}
            {passed ? "Passed" : "Not Passed"}
          </span>
        </div>

        <ProgressRing
          percentage={percentage}
          size={96}
          strokeWidth={9}
          progressClassName={passed ? "text-success" : "text-error"}
        >
          <span className="text-xl font-semibold text-foreground">{Math.round(percentage)}%</span>
        </ProgressRing>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="flex flex-col gap-0.5 rounded-xl bg-muted p-3 text-center">
          <span className="text-lg font-semibold text-foreground">
            {score}/{totalMarks}
          </span>
          <span className="text-xs text-muted-foreground">Score</span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-xl bg-muted p-3 text-center">
          <span className="text-lg font-semibold text-success">{correctAnswers}</span>
          <span className="text-xs text-muted-foreground">Correct</span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-xl bg-muted p-3 text-center">
          <span className="text-lg font-semibold text-error">{wrongAnswers}</span>
          <span className="text-xs text-muted-foreground">Wrong</span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-xl bg-muted p-3 text-center">
          <span className="text-lg font-semibold text-foreground">{unanswered}</span>
          <span className="text-xs text-muted-foreground">Unanswered</span>
        </div>
      </div>

      {weakTopics.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Topics to review</span>
          <div className="flex flex-wrap gap-2">
            {weakTopics.map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-warning/10 px-3 py-1 text-xs font-medium text-warning"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
