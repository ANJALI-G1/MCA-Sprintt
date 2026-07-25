"use client";

import Link from "next/link";
import { useChapters } from "@/hooks/useChapters";
import { ApiError } from "@/lib/api/client";
import { ChaptersHero } from "@/components/chapters/ChaptersHero";
import { ChapterGrid } from "@/components/chapters/ChapterGrid";
import { ChapterSkeleton } from "@/components/chapters/ChapterSkeleton";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { AlertIcon } from "@/components/layout/icons";

export function ChaptersView({ subjectId }: { subjectId: string }) {
  const { status, data, error, retry } = useChapters(subjectId);

  if (status === "loading") {
    return <ChapterSkeleton />;
  }

  if (status === "error") {
    const isNotFound = error instanceof ApiError && (error.status === 404 || error.status === 400);

    if (isNotFound) {
      return (
        <EmptyState
          icon={AlertIcon}
          title="Subject not found"
          description="This subject may have been removed, or the link is incorrect."
          action={
            <Link
              href="/subjects"
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-secondary/40"
            >
              Back to Subjects
            </Link>
          }
        />
      );
    }

    return (
      <EmptyState
        icon={AlertIcon}
        title="Something went wrong"
        description={error instanceof ApiError ? error.message : "Please try again."}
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

  return (
    <div className="flex flex-col gap-8">
      <ChaptersHero subjectName={data.subject.name} subjectCode={data.subject.subjectCode} />
      <ChapterGrid
        subjectId={subjectId}
        chapters={data.chapters}
        currentChapterId={data.currentChapterId}
      />
    </div>
  );
}
