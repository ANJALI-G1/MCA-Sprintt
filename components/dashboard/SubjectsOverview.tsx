import Link from "next/link";
import { SubjectCard } from "@/components/dashboard/SubjectCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { SubjectsIcon } from "@/components/layout/icons";
import type { SubjectOverviewItem } from "@/types/dashboard";

const MAX_VISIBLE_SUBJECTS = 6;

interface SubjectsOverviewProps {
  subjects: SubjectOverviewItem[];
  heading?: string;
}

export function SubjectsOverview({ subjects, heading = "Subjects" }: SubjectsOverviewProps) {
  return (
    <section aria-labelledby="subjects-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 id="subjects-heading" className="text-lg font-semibold text-foreground">
          {heading}
        </h2>
        {subjects.length > 0 && (
          <Link
            href="/subjects"
            className="text-sm font-medium text-brand transition-colors duration-150 hover:text-brand-80"
          >
            View all
          </Link>
        )}
      </div>

      {subjects.length === 0 ? (
        <EmptyState
          icon={SubjectsIcon}
          title="No subjects yet"
          description="Subjects will appear here as soon as they're published."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.slice(0, MAX_VISIBLE_SUBJECTS).map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      )}
    </section>
  );
}
