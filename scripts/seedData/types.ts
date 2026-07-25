export interface QuestionSeed {
  topic: string;
  questionText: string;
  options: { A: string; B: string; C: string; D: string };
  correctOptionId: "A" | "B" | "C" | "D";
  correctReason: string;
  wrongReasons: Record<string, string>;
  codeSnippet?: { language: string; code: string };
}

export interface LessonSeed {
  levelNumber: "L1" | "L2" | "L3" | "L4" | "L5";
  studyContent: string;
  theoryNotes: string;
  examples: { title: string; body: string }[];
  practiceQuestion: QuestionSeed;
  partQuizQuestions: QuestionSeed[];
}

export interface ChapterSeed {
  title: string;
  order: number;
  lessons: LessonSeed[];
  assessmentQuestions: QuestionSeed[];
}

export interface SubjectSeed {
  subjectCode: string;
  name: string;
  schemaType: "TYPE_1_TECHNICAL_LANGUAGE" | "TYPE_2_MATH_LR" | "TYPE_3_LANGUAGE";
  order: number;
  chapters: ChapterSeed[];
}
