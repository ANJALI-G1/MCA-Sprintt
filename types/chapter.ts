export interface LessonRecord {
  _id: string;
  chapterId: string;
  levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
}

export interface ChapterOverviewItem {
  id: string;
  title: string;
  order: number;
  lessonCount: number;
  firstLessonId: string | null;
}

export interface ChaptersPageData {
  subject: {
    id: string;
    name: string;
    subjectCode: string;
  };
  chapters: ChapterOverviewItem[];
  currentChapterId: string | null;
}
