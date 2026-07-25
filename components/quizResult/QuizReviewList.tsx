import { QuizReviewItem } from "@/components/quizResult/QuizReviewItem";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { ClockIcon } from "@/components/layout/icons";
import type { ReviewQuestion } from "@/types/quizResult";

export function QuizReviewList({ review }: { review: ReviewQuestion[] }) {
  return (
    <section aria-labelledby="review-heading" className="flex flex-col gap-4">
      <h2 id="review-heading" className="text-lg font-semibold text-foreground">
        Review
      </h2>

      {review.length === 0 ? (
        <EmptyState
          icon={ClockIcon}
          title="Nothing to review"
          description="No questions were answered in this attempt."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {review.map((question, index) => (
            <QuizReviewItem key={question.id} index={index + 1} question={question} />
          ))}
        </div>
      )}
    </section>
  );
}
