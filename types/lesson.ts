export interface LessonExample {
  title: string;
  body: string;
}

export interface LessonRecord {
  _id: string;
  chapterId: string;
  levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
  content: {
    studyContent: string;
    theoryNotes: string;
    examples: LessonExample[];
  };
  quizId: string | null;
}

export interface LessonSibling {
  id: string;
  levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
}

export interface LessonQuizPreview {
  id: string;
  quizType: "partQuiz" | "chapterAssessment";
  totalQuestions: number;
  durationMinutes: number | null;
}

export interface LessonPageData {
  subject: { id: string; name: string; subjectCode: string };
  chapter: { id: string; title: string };
  lesson: {
    id: string;
    levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
    content: {
      studyContent: string;
      theoryNotes: string;
      examples: LessonExample[];
    };
    quizId: string | null;
    quiz: LessonQuizPreview | null;
  };
  previousLesson: LessonSibling | null;
  nextLesson: LessonSibling | null;
}
