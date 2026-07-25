import type { ProgressSummary, RecentActivityItem } from "@/types/dashboard";

// Same shape as the Dashboard's RecentActivityItem, plus weakTopics — the
// Progress page's attempt history surfaces weak areas per attempt, which
// the Dashboard's condensed RecentActivity deliberately omits.
export interface AttemptHistoryItem extends RecentActivityItem {
  weakTopics: string[];
}

export interface ProgressPageData {
  progress: ProgressSummary;
  quizzesAttempted: number;
  attemptHistory: AttemptHistoryItem[];
}
