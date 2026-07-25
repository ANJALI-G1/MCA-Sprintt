"use client";

import { useMemo, useState } from "react";
import { useSubjects } from "@/hooks/useSubjects";
import { filterSubjectsBySearch, sortSubjects } from "@/lib/subjects/subjects";
import type { SubjectSortMode } from "@/lib/subjects/subjects";
import { SubjectsHero } from "@/components/subjects/SubjectsHero";
import { SubjectSearch } from "@/components/subjects/SubjectSearch";
import { SubjectSort } from "@/components/subjects/SubjectSort";
import { ContinueSubject } from "@/components/subjects/ContinueSubject";
import { SubjectGrid } from "@/components/subjects/SubjectGrid";
import { SubjectSkeleton } from "@/components/subjects/SubjectSkeleton";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { AlertIcon } from "@/components/layout/icons";

export function SubjectsView() {
  const { status, data, error, retry } = useSubjects();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortMode, setSortMode] = useState<SubjectSortMode>("recommended");

  const visibleSubjects = useMemo(() => {
    if (!data) return [];
    const filtered = filterSubjectsBySearch(data.subjects, searchTerm);
    return sortSubjects(filtered, sortMode, data.currentSubjectId);
  }, [data, searchTerm, sortMode]);

  if (status === "loading") {
    return <SubjectSkeleton />;
  }

  if (status === "error") {
    return (
      <EmptyState
        icon={AlertIcon}
        title="Something went wrong"
        description={error ?? "Please try again."}
        action={
          <button
            type="button"
            onClick={retry}
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
          >
            Try again
          </button>
        }
      />
    );
  }

  if (!data) {
    return null;
  }

  const currentSubject = data.currentSubjectId
    ? data.subjects.find((subject) => subject.id === data.currentSubjectId)
    : undefined;

  return (
    <div className="flex flex-col gap-8">
      <SubjectsHero totalSubjects={data.totalSubjects} completedSubjects={data.completedSubjects} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SubjectSearch value={searchTerm} onChange={setSearchTerm} />
        <SubjectSort value={sortMode} onChange={setSortMode} />
      </div>

      {currentSubject && !searchTerm && <ContinueSubject subject={currentSubject} />}

      <SubjectGrid
        subjects={visibleSubjects}
        totalCount={data.subjects.length}
        searchTerm={searchTerm}
        currentSubjectId={data.currentSubjectId}
        onClearSearch={() => setSearchTerm("")}
      />
    </div>
  );
}
