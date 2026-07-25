import { ChapterCard } from "@/components/chapters/ChapterCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { SubjectsIcon } from "@/components/layout/icons";
import type { ChapterOverviewItem } from "@/types/chapter";

interface ChapterGridProps {
  subjectId: string;
  chapters: ChapterOverviewItem[];
  currentChapterId: string | null;
}

export function ChapterGrid({ subjectId, chapters, currentChapterId }: ChapterGridProps) {
  return (
    <section aria-labelledby="chapters-heading" className="flex flex-col gap-4">
      <h2 id="chapters-heading" className="text-lg font-semibold text-foreground">
        Chapters
      </h2>

      {chapters.length === 0 ? (
        <EmptyState
          icon={SubjectsIcon}
          title="No chapters yet"
          description="Chapters for this subject will appear here as soon as they're published."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {chapters.map((chapter) => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              href={
                chapter.firstLessonId
                  ? `/subjects/${subjectId}/chapters/${chapter.id}/lessons/${chapter.firstLessonId}`
                  : `/subjects/${subjectId}`
              }
              isRecommended={chapter.id === currentChapterId}
            />
          ))}
        </div>
      )}
    </section>
  );
}
