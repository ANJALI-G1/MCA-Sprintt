import Link from "next/link";
import { SubjectsIcon, ArrowRightIcon } from "@/components/layout/icons";
import type { SubjectOverviewItem } from "@/types/dashboard";

export function SubjectCard({ subject }: { subject: SubjectOverviewItem }) {
  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-15 text-brand">
          <SubjectsIcon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-xs font-medium uppercase text-muted-foreground">
          {subject.subjectCode}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold text-foreground">{subject.name}</h3>
        <p className="text-sm text-muted-foreground">
          {subject.chapterCount} {subject.chapterCount === 1 ? "chapter" : "chapters"}
        </p>
      </div>
      <Link
        href={`/subjects/${subject.id}`}
        className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-brand transition-all duration-150 group-hover:gap-2"
      >
        Continue
        <ArrowRightIcon className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
