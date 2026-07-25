import Link from "next/link";
import { SubjectsIcon, ArrowRightIcon } from "@/components/layout/icons";
import type { SubjectOverviewItem } from "@/types/dashboard";

interface SubjectCardProps {
  subject: SubjectOverviewItem;
  searchTerm?: string;
  isRecommended?: boolean;
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;

  const index = text.toLowerCase().indexOf(trimmed.toLowerCase());
  if (index === -1) return <>{text}</>;

  const before = text.slice(0, index);
  const match = text.slice(index, index + trimmed.length);
  const after = text.slice(index + trimmed.length);

  return (
    <>
      {before}
      <mark className="rounded-sm bg-brand-20 px-0.5 text-inherit">{match}</mark>
      {after}
    </>
  );
}

export function SubjectCard({ subject, searchTerm = "", isRecommended = false }: SubjectCardProps) {
  return (
    <Link
      href={`/subjects/${subject.id}`}
      className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 outline-none transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-30 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-15 text-brand transition-colors duration-200 group-hover:bg-brand-20">
          <SubjectsIcon className="h-5 w-5" />
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {isRecommended && (
            <span className="rounded-full bg-brand-15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand">
              Recommended
            </span>
          )}
          <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-xs font-medium uppercase text-muted-foreground">
            <HighlightedText text={subject.subjectCode} query={searchTerm} />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <h3 className="text-base font-semibold text-foreground">
          <HighlightedText text={subject.name} query={searchTerm} />
        </h3>
        <p className="text-sm text-muted-foreground">
          {subject.chapterCount} {subject.chapterCount === 1 ? "chapter" : "chapters"}
        </p>
      </div>

      <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors duration-150 group-hover:text-brand-80">
        Continue
        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
