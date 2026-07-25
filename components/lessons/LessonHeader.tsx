import Link from "next/link";
import { ChevronIcon } from "@/components/layout/icons";
import { formatLessonLabel } from "@/lib/lessons/lessons";

interface LessonHeaderProps {
  subjectId: string;
  subjectName: string;
  chapterTitle: string;
  levelNumber: string;
}

export function LessonHeader({
  subjectId,
  subjectName,
  chapterTitle,
  levelNumber,
}: LessonHeaderProps) {
  return (
    <header className="flex flex-col gap-4">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
      >
        <Link href="/subjects" className="transition-colors duration-150 hover:text-foreground">
          Subjects
        </Link>
        <ChevronIcon className="h-3.5 w-3.5 rotate-180 text-muted-foreground" />
        <Link
          href={`/subjects/${subjectId}`}
          className="transition-colors duration-150 hover:text-foreground"
        >
          {subjectName}
        </Link>
        <ChevronIcon className="h-3.5 w-3.5 rotate-180 text-muted-foreground" />
        <span className="text-foreground">{chapterTitle}</span>
      </nav>

      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-accent">
          {chapterTitle}
        </span>
        <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
          {formatLessonLabel(levelNumber)}
        </h2>
      </div>
    </header>
  );
}
