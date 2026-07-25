import { EmptyState } from "@/components/dashboard/EmptyState";
import { TrophyIcon } from "@/components/layout/icons";

export function AchievementsSection() {
  return (
    <section aria-labelledby="achievements-heading" className="flex flex-col gap-4">
      <h2 id="achievements-heading" className="text-lg font-semibold text-foreground">
        Achievements
      </h2>
      <EmptyState
        icon={TrophyIcon}
        title="Achievements — coming soon"
        description="Keep completing lessons and quizzes. Badges and milestones will appear here once they're introduced."
      />
    </section>
  );
}
