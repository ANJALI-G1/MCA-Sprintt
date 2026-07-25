interface QuizHeaderProps {
  title: string;
  currentQuestionNumber: number;
  totalQuestions: number;
}

export function QuizHeader({ title, currentQuestionNumber, totalQuestions }: QuizHeaderProps) {
  const percentage = totalQuestions > 0 ? (currentQuestionNumber / totalQuestions) * 100 : 0;

  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-foreground md:text-xl">{title}</h2>
        <span className="shrink-0 text-sm font-medium text-muted-foreground">
          Question {currentQuestionNumber} of {totalQuestions}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={currentQuestionNumber}
        aria-valuemin={1}
        aria-valuemax={totalQuestions}
        aria-label="Quiz progress"
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </header>
  );
}
