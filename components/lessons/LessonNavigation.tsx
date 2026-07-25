import Link from "next/link";
import { ArrowRightIcon } from "@/components/layout/icons";
import { formatLessonLabel } from "@/lib/lessons/lessons";
import type { LessonSibling } from "@/types/lesson";

interface LessonNavigationProps {
  subjectId: string;
  chapterId: string;
  previousLesson: LessonSibling | null;
  nextLesson: LessonSibling | null;
}

export function LessonNavigation({
  subjectId,
  chapterId,
  previousLesson,
  nextLesson,
}: LessonNavigationProps) {
  if (!previousLesson && !nextLesson) {
    return null;
  }

  const buildHref = (lessonId: string) =>
    `/subjects/${subjectId}/chapters/${chapterId}/lessons/${lessonId}`;

  return (
    <nav
      aria-label="Lesson navigation"
      className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"
    >
      {previousLesson ? (
        <Link
          href={buildHref(previousLesson.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          {formatLessonLabel(previousLesson.levelNumber)}
        </Link>
      ) : (
        <span />
      )}

      {nextLesson ? (
        <Link
          href={buildHref(nextLesson.id)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          {formatLessonLabel(nextLesson.levelNumber)}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
