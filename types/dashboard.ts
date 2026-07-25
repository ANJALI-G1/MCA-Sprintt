export interface ProgressSummary {
  completedSubjects: number;
  totalSubjects: number;
  completedChapters: number;
  totalChapters: number;
  completedLessons: number;
  totalLessons: number;
  completedQuizzes: number;
  totalQuizzes: number;
  overallPercentage: number;
  currentSubject: { id: string; name: string } | null;
  currentChapter: { id: string; title: string } | null;
  currentLesson: { id: string; levelNumber: "L1" | "L2" | "L3" | "L4" | "L5" } | null;
}

export interface QuizAttemptSummary {
  attemptId: string;
  quizId: string;
  chapterId: string;
  quizType: "partQuiz" | "chapterAssessment";
  score: number;
  totalMarks: number;
  passed: boolean;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  percentage: number;
  weakTopics: string[];
  attemptedAt: string;
}

export interface SubjectRecord {
  _id: string;
  name: string;
  subjectCode: string;
  order: number;
}

export interface ChapterRecord {
  _id: string;
  subjectId: string;
  title: string;
  order: number;
}

export interface SubjectOverviewItem {
  id: string;
  name: string;
  subjectCode: string;
  chapterCount: number;
}

export interface RecentActivityItem {
  id: string;
  quizType: "partQuiz" | "chapterAssessment";
  chapterTitle: string;
  subjectName: string | null;
  score: number;
  totalMarks: number;
  percentage: number;
  passed: boolean;
  attemptedAt: string;
}

export interface DashboardData {
  progress: ProgressSummary;
  quizzesAttempted: number;
  subjectOverview: SubjectOverviewItem[];
  recentActivity: RecentActivityItem[];
}
