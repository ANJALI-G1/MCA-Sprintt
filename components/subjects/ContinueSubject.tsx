import { SubjectCard } from "@/components/subjects/SubjectCard";
import type { SubjectOverviewItem } from "@/types/dashboard";

export function ContinueSubject({ subject }: { subject: SubjectOverviewItem }) {
  return (
    <section aria-labelledby="continue-subject-heading" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id="continue-subject-heading" className="text-lg font-semibold text-foreground">
          Continue Your Preparation
        </h2>
        <p className="text-sm text-muted-foreground">
          Resume studying your recommended subject.
        </p>
      </div>
      <div className="max-w-sm">
        <SubjectCard subject={subject} isRecommended />
      </div>
    </section>
  );
}
