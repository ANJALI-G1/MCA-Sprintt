import Link from "next/link";
import { ArrowRightIcon } from "@/components/layout/icons";
import type { ChapterOverviewItem } from "@/types/chapter";

interface ChapterCardProps {
  chapter: ChapterOverviewItem;
  href: string;
  isRecommended?: boolean;
}

export function ChapterCard({ chapter, href, isRecommended = false }: ChapterCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 outline-none transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-30 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-15 text-sm font-semibold text-brand transition-colors duration-200 group-hover:bg-brand-20">
          {chapter.order}
        </div>
        {isRecommended && (
          <span className="rounded-full bg-brand-15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand">
            Recommended
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <h3 className="text-base font-semibold text-foreground">{chapter.title}</h3>
        <p className="text-sm text-muted-foreground">
          {chapter.lessonCount} {chapter.lessonCount === 1 ? "lesson" : "lessons"}
        </p>
      </div>

      <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors duration-150 group-hover:text-brand-80">
        Continue
        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
