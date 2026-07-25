interface ChaptersHeroProps {
  subjectName: string;
  subjectCode: string;
}

export function ChaptersHero({ subjectName, subjectCode }: ChaptersHeroProps) {
  return (
    <section className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-foreground md:text-2xl">{subjectName}</h2>
        <p className="text-sm text-muted-foreground md:text-base">
          Choose a chapter and continue your preparation.
        </p>
      </div>
      <span className="w-fit rounded-full bg-muted px-2.5 py-1 font-mono text-xs font-medium uppercase text-muted-foreground">
        {subjectCode}
      </span>
    </section>
  );
}
