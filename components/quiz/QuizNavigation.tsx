import { ArrowRightIcon } from "@/components/layout/icons";

interface QuizNavigationProps {
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export function QuizNavigation({
  isFirstQuestion,
  isLastQuestion,
  onPrevious,
  onNext,
  onSubmit,
  isSubmitting,
}: QuizNavigationProps) {
  return (
    <nav
      aria-label="Quiz navigation"
      className="flex items-center justify-between gap-3 border-t border-border pt-6"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstQuestion}
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ArrowRightIcon className="h-4 w-4 rotate-180" />
        Previous
      </button>

      {isLastQuestion ? (
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Submit Quiz"}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          Next
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      )}
    </nav>
  );
}
