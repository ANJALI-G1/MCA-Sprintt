interface SubjectsHeroProps {
  totalSubjects: number;
  completedSubjects: number;
}

export function SubjectsHero({ totalSubjects, completedSubjects }: SubjectsHeroProps) {
  return (
    <section className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-foreground md:text-2xl">Subjects</h2>
        <p className="text-sm text-muted-foreground md:text-base">
          Choose a subject and continue your preparation.
        </p>
      </div>
      {totalSubjects > 0 && (
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-foreground">
            {completedSubjects}/{totalSubjects}
          </span>
          <span className="text-muted-foreground">subjects completed</span>
        </div>
      )}
    </section>
  );
}
