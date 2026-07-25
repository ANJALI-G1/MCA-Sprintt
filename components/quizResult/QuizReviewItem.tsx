import { CheckCircleIcon, AlertIcon } from "@/components/layout/icons";
import type { ReviewQuestion } from "@/types/quizResult";

interface QuizReviewItemProps {
  index: number;
  question: ReviewQuestion;
}

export function QuizReviewItem({ index, question }: QuizReviewItemProps) {
  const wrongReasonForSelection =
    !question.isCorrect && question.wrongReasons
      ? question.wrongReasons[question.selectedOptionId]
      : undefined;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-colors duration-200 hover:border-border-strong">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium leading-6 text-foreground">
          <span className="text-muted-foreground">Q{index}.</span> {question.questionText}
        </p>
        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            question.isCorrect ? "bg-success/10 text-success" : "bg-error/10 text-error"
          }`}
        >
          {question.isCorrect ? (
            <CheckCircleIcon className="h-3.5 w-3.5" />
          ) : (
            <AlertIcon className="h-3.5 w-3.5" />
          )}
          {question.isCorrect ? "Correct" : "Incorrect"}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {question.options.map((option) => {
          const isCorrectOption = option.id === question.correctOptionId;
          const isSelectedOption = option.id === question.selectedOptionId;

          const style = isCorrectOption
            ? "border-success bg-success/10 text-foreground"
            : isSelectedOption
              ? "border-error bg-error/10 text-foreground"
              : "border-border bg-card text-muted-foreground";

          return (
            <div
              key={option.id}
              className={`flex items-center gap-3 rounded-xl border p-3 text-sm ${style}`}
            >
              <span className="font-medium">{option.id}.</span>
              <span className="flex-1">{option.text}</span>
              {isCorrectOption && <span className="text-xs font-medium text-success">Correct answer</span>}
              {isSelectedOption && !isCorrectOption && (
                <span className="text-xs font-medium text-error">Your answer</span>
              )}
            </div>
          );
        })}
      </div>

      {(question.correctReason || wrongReasonForSelection || question.correctAnswerText || question.stepByStepExplanation) && (
        <div className="flex flex-col gap-1.5 rounded-xl bg-muted p-4 text-sm">
          {question.correctReason && (
            <p className="text-foreground">{question.correctReason}</p>
          )}
          {wrongReasonForSelection && (
            <p className="text-muted-foreground">{wrongReasonForSelection}</p>
          )}
          {question.correctAnswerText && (
            <p className="font-medium text-foreground">Answer: {question.correctAnswerText}</p>
          )}
          {question.stepByStepExplanation && (
            <p className="whitespace-pre-line text-muted-foreground">
              {question.stepByStepExplanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
