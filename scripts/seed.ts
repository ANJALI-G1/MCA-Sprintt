/**
 * Development seed script.
 *
 * Populates Subject/Chapter/Lesson/Question/Quiz using the project's real
 * Mongoose models (no schema drift, no invented fields). A second phase
 * uses the real HTTP API (register/login/submit) to create QuizAttempt
 * records for one dedicated demo user, so scoring/progress logic is never
 * re-implemented here — the backend remains the single source of truth.
 *
 * Usage: npm run seed
 * Safe to re-run: content collections are fully replaced each time, and
 * only the demo user's own QuizAttempts are reset (no other user data,
 * including any accounts you've registered manually, is touched).
 */
import { connectDB } from "../lib/mongdb";
import Subject from "../models/Subject";
import Chapter from "../models/Chapter";
import Lesson from "../models/Lesson";
import Question from "../models/Question";
import Quiz from "../models/Quiz";
import QuizAttempt from "../models/QuizAttempt";
import User from "../models/User";
import cProgramming from "./seedData/cProgramming";
import dataStructures from "./seedData/dataStructures";
import operatingSystems from "./seedData/operatingSystems";
import type { QuestionSeed, SubjectSeed } from "./seedData/types";

const SUBJECTS: SubjectSeed[] = [cProgramming, dataStructures, operatingSystems];

const APP_URL = process.env.SEED_APP_URL ?? "http://localhost:3000";
const DEMO_EMAIL = "demo@student.test";
const DEMO_PASSWORD = "Demo@12345";
const DEMO_NAME = "Demo Student";

function questionDoc(
  q: QuestionSeed,
  ctx: {
    subjectId: unknown;
    chapterId: unknown;
    lessonId: unknown | null;
    usageContext: "practice" | "partQuiz" | "chapterAssessment";
    subjectSchemaGroup: "TYPE_1_TECHNICAL_LANGUAGE" | "TYPE_2_MATH_LR";
  }
) {
  return {
    subjectId: ctx.subjectId,
    chapterId: ctx.chapterId,
    lessonId: ctx.lessonId,
    usageContext: ctx.usageContext,
    explanationType: "option-feedback" as const,
    subjectSchemaGroup: ctx.subjectSchemaGroup,
    topic: q.topic,
    tags: [q.topic.toLowerCase().replace(/\s+/g, "-")],
    accessTier: "free" as const,
    questionText: q.questionText,
    media: {
      questionImage: null,
      optionImages: { A: null, B: null, C: null, D: null },
      explanationImages: [],
      diagramRef: null,
    },
    options: (["A", "B", "C", "D"] as const).map((id) => ({ id, text: q.options[id] })),
    correctOptionId: q.correctOptionId,
    marks: { correct: 1, incorrect: -0.25 },
    explanation: {
      type: "option-feedback" as const,
      correctReason: q.correctReason,
      wrongReasons: q.wrongReasons,
    },
    ...(q.codeSnippet ? { subjectMeta: { codeSnippet: q.codeSnippet } } : {}),
  };
}

interface SeededLesson {
  lessonDoc: InstanceType<typeof Lesson>;
  quizDoc: InstanceType<typeof Quiz>;
  questionDocs: InstanceType<typeof Question>[];
}

interface SeededChapter {
  chapterDoc: InstanceType<typeof Chapter>;
  lessons: SeededLesson[];
  assessmentQuizDoc: InstanceType<typeof Quiz>;
}

interface SeededSubject {
  subjectDoc: InstanceType<typeof Subject>;
  chapters: SeededChapter[];
}

async function seedContent(): Promise<SeededSubject[]> {
  console.log("Clearing existing Subject/Chapter/Lesson/Question/Quiz content...");
  await Promise.all([
    Subject.deleteMany({}),
    Chapter.deleteMany({}),
    Lesson.deleteMany({}),
    Question.deleteMany({}),
    Quiz.deleteMany({}),
  ]);

  const seededSubjects: SeededSubject[] = [];

  for (const subjectSeed of SUBJECTS) {
    const subjectDoc = await Subject.create({
      examCode: "IGDTUW_MCA",
      subjectCode: subjectSeed.subjectCode,
      name: subjectSeed.name,
      schemaType: subjectSeed.schemaType,
      order: subjectSeed.order,
    });

    const seededChapters: SeededChapter[] = [];

    for (const chapterSeed of subjectSeed.chapters) {
      const chapterDoc = await Chapter.create({
        subjectId: subjectDoc._id,
        title: chapterSeed.title,
        order: chapterSeed.order,
        totalParts: chapterSeed.lessons.length,
      });

      const seededLessons: SeededLesson[] = [];

      for (const lessonSeed of chapterSeed.lessons) {
        const lessonDoc = await Lesson.create({
          chapterId: chapterDoc._id,
          levelNumber: lessonSeed.levelNumber,
          accessTier: "free",
          content: {
            studyContent: lessonSeed.studyContent,
            theoryNotes: lessonSeed.theoryNotes,
            examples: lessonSeed.examples,
          },
          practiceQuestionIds: [],
          quizId: null,
        });

        const practiceQuestionDoc = await Question.create(
          questionDoc(lessonSeed.practiceQuestion, {
            subjectId: subjectDoc._id,
            chapterId: chapterDoc._id,
            lessonId: lessonDoc._id,
            usageContext: "practice",
            subjectSchemaGroup: subjectSeed.schemaType,
          })
        );
        lessonDoc.practiceQuestionIds = [practiceQuestionDoc._id];

        const partQuizQuestionDocs = [];
        for (const qSeed of lessonSeed.partQuizQuestions) {
          partQuizQuestionDocs.push(
            await Question.create(
              questionDoc(qSeed, {
                subjectId: subjectDoc._id,
                chapterId: chapterDoc._id,
                lessonId: lessonDoc._id,
                usageContext: "partQuiz",
                subjectSchemaGroup: subjectSeed.schemaType,
              })
            )
          );
        }

        const quizDoc = await Quiz.create({
          chapterId: chapterDoc._id,
          lessonId: lessonDoc._id,
          quizType: "partQuiz",
          totalQuestions: partQuizQuestionDocs.length,
          totalMarks: partQuizQuestionDocs.length,
          durationMinutes: null,
          marksScheme: { correct: 1, incorrect: -0.25 },
          questionIds: partQuizQuestionDocs.map((q) => q._id),
          unlockRule: "previousQuizPassed",
        });

        lessonDoc.quizId = quizDoc._id;
        await lessonDoc.save();

        seededLessons.push({ lessonDoc, quizDoc, questionDocs: partQuizQuestionDocs });
      }

      const assessmentQuestionDocs = [];
      for (const qSeed of chapterSeed.assessmentQuestions) {
        assessmentQuestionDocs.push(
          await Question.create(
            questionDoc(qSeed, {
              subjectId: subjectDoc._id,
              chapterId: chapterDoc._id,
              lessonId: null,
              usageContext: "chapterAssessment",
              subjectSchemaGroup: subjectSeed.schemaType,
            })
          )
        );
      }

      const assessmentQuizDoc = await Quiz.create({
        chapterId: chapterDoc._id,
        lessonId: null,
        quizType: "chapterAssessment",
        totalQuestions: assessmentQuestionDocs.length,
        totalMarks: assessmentQuestionDocs.length,
        durationMinutes: null,
        marksScheme: { correct: 1, incorrect: -0.25 },
        questionIds: assessmentQuestionDocs.map((q) => q._id),
        unlockRule: "allLessonsAndQuizzesComplete",
      });

      seededChapters.push({ chapterDoc, lessons: seededLessons, assessmentQuizDoc });
    }

    seededSubjects.push({ subjectDoc, chapters: seededChapters });
  }

  return seededSubjects;
}

async function isAppReachable(): Promise<boolean> {
  try {
    const res = await fetch(`${APP_URL}/api/test-db`);
    return res.ok;
  } catch {
    return false;
  }
}

function extractTokenCookie(res: Response): string | null {
  const raw = res.headers.get("set-cookie");
  if (!raw) return null;
  const match = raw.match(/token=[^;]+/);
  return match ? match[0] : null;
}

async function ensureDemoUserCookie(): Promise<string> {
  const registerRes = await fetch(`${APP_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: DEMO_NAME, email: DEMO_EMAIL, password: DEMO_PASSWORD }),
  });

  const registerCookie = extractTokenCookie(registerRes);
  if (registerRes.ok && registerCookie) {
    return registerCookie;
  }

  // 409 = demo user already exists from a previous seed run — log in instead.
  const loginRes = await fetch(`${APP_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: DEMO_EMAIL, password: DEMO_PASSWORD }),
  });

  const loginCookie = extractTokenCookie(loginRes);
  if (!loginRes.ok || !loginCookie) {
    throw new Error("Could not register or log in the demo user via the API.");
  }
  return loginCookie;
}

async function submitAttempt(
  cookie: string,
  quizId: unknown,
  questionDocs: InstanceType<typeof Question>[],
  correct: boolean
): Promise<void> {
  const answers = questionDocs.map((q) => {
    const correctOptionId = q.correctOptionId as "A" | "B" | "C" | "D";
    const wrongOptionId = (["A", "B", "C", "D"] as const).find((id) => id !== correctOptionId)!;
    return {
      questionId: (q._id as { toString(): string }).toString(),
      selectedOptionId: correct ? correctOptionId : wrongOptionId,
      timeTakenSeconds: 30,
    };
  });

  const res = await fetch(`${APP_URL}/api/quiz-attempts/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify({ quizId: (quizId as { toString(): string }).toString(), answers }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Failed to submit attempt for quiz ${quizId}: ${res.status} ${body}`);
  }
}

async function seedProgressDemo(seededSubjects: SeededSubject[]): Promise<string> {
  const reachable = await isAppReachable();
  if (!reachable) {
    return (
      `Skipped — the dev server isn't running at ${APP_URL}. ` +
      `Start it with "npm run dev" and re-run "npm run seed" to also seed demo progress/attempts.`
    );
  }

  const demoUser = await User.findOne({ email: DEMO_EMAIL });
  if (demoUser) {
    await QuizAttempt.deleteMany({ userId: demoUser._id });
  }

  const cookie = await ensureDemoUserCookie();

  const cProgSubject = seededSubjects[0]; // C Programming
  const chapter1 = cProgSubject.chapters[0]; // Introduction to C & Data Types
  const chapter2 = cProgSubject.chapters[1]; // Control Flow & Functions

  // Fully complete chapter 1: pass every lesson's part quiz, then the chapter assessment.
  for (const lesson of chapter1.lessons) {
    await submitAttempt(cookie, lesson.quizDoc._id, lesson.questionDocs, true);
  }
  const chapter1AssessmentQuestions = await Question.find({
    _id: { $in: chapter1.assessmentQuizDoc.questionIds },
  });
  await submitAttempt(cookie, chapter1.assessmentQuizDoc._id, chapter1AssessmentQuestions, true);

  // Partially complete chapter 2: pass only the first two lessons' part quizzes,
  // leaving lessons 3-5 unattempted so currentLesson resolves to lesson 3.
  await submitAttempt(cookie, chapter2.lessons[0].quizDoc._id, chapter2.lessons[0].questionDocs, true);
  await submitAttempt(cookie, chapter2.lessons[1].quizDoc._id, chapter2.lessons[1].questionDocs, true);

  // One deliberately failed attempt, to demonstrate "attempted but not passed".
  await submitAttempt(cookie, chapter2.lessons[2].quizDoc._id, chapter2.lessons[2].questionDocs, false);

  return (
    `Seeded via ${APP_URL} for ${DEMO_EMAIL} (password: ${DEMO_PASSWORD}): ` +
    `Chapter "${chapter1.chapterDoc.title}" fully completed (all lessons + assessment passed); ` +
    `Chapter "${chapter2.chapterDoc.title}" partially completed (lessons 1-2 passed, lesson 3 failed, lessons 4-5 untouched).`
  );
}

async function main() {
  await connectDB();
  console.log("Connected to MongoDB.");

  const seededSubjects = await seedContent();

  const totalChapters = seededSubjects.reduce((sum, s) => sum + s.chapters.length, 0);
  const totalLessons = seededSubjects.reduce(
    (sum, s) => sum + s.chapters.reduce((c, ch) => c + ch.lessons.length, 0),
    0
  );
  const totalPartQuizzes = totalLessons;
  const totalAssessmentQuizzes = totalChapters;
  const totalQuizzes = totalPartQuizzes + totalAssessmentQuizzes;
  const totalPartQuizQuestions = seededSubjects.reduce(
    (sum, s) =>
      sum +
      s.chapters.reduce(
        (c, ch) => c + ch.lessons.reduce((l, les) => l + les.questionDocs.length, 0),
        0
      ),
    0
  );
  const totalAssessmentQuestions = seededSubjects.reduce(
    (sum, s) =>
      sum + s.chapters.reduce((c, ch) => c + ch.assessmentQuizDoc.questionIds.length, 0),
    0
  );
  const totalPracticeQuestions = totalLessons;
  const totalQuestions = totalPartQuizQuestions + totalAssessmentQuestions + totalPracticeQuestions;

  console.log("\nContent seeding complete:");
  console.log(`  Subjects: ${seededSubjects.length}`);
  console.log(`  Chapters: ${totalChapters}`);
  console.log(`  Lessons: ${totalLessons}`);
  console.log(`  Quizzes: ${totalQuizzes} (${totalPartQuizzes} part quizzes + ${totalAssessmentQuizzes} chapter assessments)`);
  console.log(`  Questions: ${totalQuestions} (${totalPracticeQuestions} practice + ${totalPartQuizQuestions} part-quiz + ${totalAssessmentQuestions} assessment)`);

  console.log("\nSeeding demo progress via the real API...");
  const progressResult = await seedProgressDemo(seededSubjects);
  console.log(`  ${progressResult}`);

  console.log("\nDone.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed script failed:", err);
  process.exit(1);
});
