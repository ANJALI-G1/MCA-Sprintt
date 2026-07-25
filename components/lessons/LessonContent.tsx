import type { LessonExample } from "@/types/lesson";

interface LessonContentProps {
  studyContent: string;
  theoryNotes: string;
  examples: LessonExample[];
}

const hasContent = (value: string) => value.trim().length > 0;

export function LessonContent({ studyContent, theoryNotes, examples }: LessonContentProps) {
  const noContent =
    !hasContent(studyContent) && !hasContent(theoryNotes) && examples.length === 0;

  if (noContent) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-10 text-center">
        <p className="text-sm text-muted-foreground">
          This lesson doesn&apos;t have any content yet.
        </p>
      </div>
    );
  }

  return (
    <article className="flex flex-col gap-8">
      {hasContent(studyContent) && (
        <section aria-labelledby="study-content-heading" className="flex flex-col gap-3">
          <h3 id="study-content-heading" className="text-lg font-semibold text-foreground">
            Study Content
          </h3>
          <p className="max-w-[68ch] whitespace-pre-line text-base leading-7 text-foreground/90">
            {studyContent}
          </p>
        </section>
      )}

      {hasContent(theoryNotes) && (
        <section aria-labelledby="theory-notes-heading" className="flex flex-col gap-3">
          <h3 id="theory-notes-heading" className="text-lg font-semibold text-foreground">
            Theory Notes
          </h3>
          <p className="max-w-[68ch] whitespace-pre-line text-base leading-7 text-foreground/90">
            {theoryNotes}
          </p>
        </section>
      )}

      {examples.length > 0 && (
        <section aria-labelledby="examples-heading" className="flex flex-col gap-4">
          <h3 id="examples-heading" className="text-lg font-semibold text-foreground">
            Examples
          </h3>
          <div className="flex flex-col gap-4">
            {examples.map((example, index) => (
              <div key={index} className="rounded-2xl border border-border bg-card p-5">
                <p className="mb-2 text-sm font-semibold text-foreground">{example.title}</p>
                <pre className="max-w-full overflow-x-auto whitespace-pre-wrap rounded-lg bg-muted p-4 font-mono text-sm leading-6 text-foreground/90">
                  {example.body}
                </pre>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
