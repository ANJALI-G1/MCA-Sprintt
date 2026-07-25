export interface ChapterDetailLesson {
  id: string;
  levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
}

export interface ChapterDetailPageData {
  subjectId: string;
  subjectName: string;
  chapter: {
    id: string;
    title: string;
    order: number;
  };
  lessons: ChapterDetailLesson[];
  /** null if no chapterAssessment quiz has been created for this chapter yet. */
  assessmentQuizId: string | null;
}
