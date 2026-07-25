interface QuizSubmitConfirmDialogProps {
  unansweredCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function QuizSubmitConfirmDialog({
  unansweredCount,
  onCancel,
  onConfirm,
}: QuizSubmitConfirmDialogProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div className="w-full max-w-sm rounded-2xl border border-border-strong bg-card p-6 shadow-2xl shadow-black/40">
        <h2 id="submit-confirm-title" className="text-base font-semibold text-foreground">
          Submit quiz?
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You have {unansweredCount} unanswered {unansweredCount === 1 ? "question" : "questions"}.
          Are you sure you want to submit?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Submit Anyway
          </button>
        </div>
      </div>
    </div>
  );
}
