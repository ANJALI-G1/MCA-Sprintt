import { SubjectCard } from "@/components/subjects/SubjectCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { SearchIcon, SubjectsIcon } from "@/components/layout/icons";
import type { SubjectOverviewItem } from "@/types/dashboard";

interface SubjectGridProps {
  subjects: SubjectOverviewItem[];
  totalCount: number;
  searchTerm: string;
  currentSubjectId: string | null;
  onClearSearch: () => void;
}

export function SubjectGrid({
  subjects,
  totalCount,
  searchTerm,
  currentSubjectId,
  onClearSearch,
}: SubjectGridProps) {
  return (
    <section aria-labelledby="all-subjects-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 id="all-subjects-heading" className="text-lg font-semibold text-foreground">
          All Subjects
        </h2>
        {searchTerm && (
          <span className="text-sm text-muted-foreground">
            {subjects.length} of {totalCount}
          </span>
        )}
      </div>

      {subjects.length === 0 ? (
        totalCount === 0 ? (
          <EmptyState
            icon={SubjectsIcon}
            title="No subjects yet"
            description="Subjects will appear here as soon as they're published."
          />
        ) : (
          <EmptyState
            icon={SearchIcon}
            title="No subjects found"
            description={`Nothing matches "${searchTerm}". Try a different search term.`}
            action={
              <button
                type="button"
                onClick={onClearSearch}
                className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
              >
                Clear search
              </button>
            }
          />
        )
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              searchTerm={searchTerm}
              isRecommended={subject.id === currentSubjectId}
            />
          ))}
        </div>
      )}
    </section>
  );
}
