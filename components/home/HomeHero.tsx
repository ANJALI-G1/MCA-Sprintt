import Link from "next/link";
import { ProgressRing } from "@/components/dashboard/ProgressRing";
import { ArrowRightIcon } from "@/components/layout/icons";

interface HomeHeroProps {
  greeting: string;
  name: string;
  overallPercentage: number;
  currentSubjectId: string | null;
}

export function HomeHero({ greeting, name, overallPercentage, currentSubjectId }: HomeHeroProps) {
  return (
    <section className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-9">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="relative flex flex-col gap-2.5">
        <span className="text-xs font-semibold uppercase tracking-wide text-brand">
          Your learning journey
        </span>
        <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
          {greeting}, {name}
        </h2>
        <p className="max-w-md text-sm text-muted-foreground md:text-base">
          Every question you solve brings you a step closer to Your Dream College. Keep going.
        </p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <Link
            href={currentSubjectId ? `/subjects/${currentSubjectId}` : "/subjects"}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Continue Learning
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/subjects"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-150 hover:border-border-strong hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Browse Subjects
          </Link>
        </div>
      </div>

      <div className="relative flex items-center justify-center gap-3 md:flex-col md:items-end md:gap-1.5">
        <ProgressRing percentage={overallPercentage} size={96} strokeWidth={8}>
          <span className="text-xl font-semibold text-foreground">
            {Math.round(overallPercentage)}%
          </span>
        </ProgressRing>
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Overall progress
        </span>
      </div>
    </section>
  );
}
