import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongdb";
import Subject from "@/models/Subject";
import Chapter from "@/models/Chapter";
import Lesson from "@/models/Lesson";
import Quiz from "@/models/Quiz";
import QuizAttempt from "@/models/QuizAttempt";
import { getAuthUserId } from "@/lib/auth";
import { successResponse, errorResponse } from "@/utils/apiResponse";

function idToString(id: unknown): string {
  return (id as mongoose.Types.ObjectId).toString();
}

export async function GET(request: NextRequest) {
  try {
    const userId = getAuthUserId(request);
    if (!userId) {
      return errorResponse("Authentication required", 401);
    }

    await connectDB();

    const [subjects, chapters, lessons, quizzes, passedAttempts] =
      await Promise.all([
        Subject.find().sort({ order: 1 }),
        Chapter.find().sort({ subjectId: 1, order: 1 }),
        Lesson.find().sort({ chapterId: 1, levelNumber: 1 }),
        Quiz.find(),
        QuizAttempt.find({ userId, passed: true }).select("quizId"),
      ]);

    // Progress is entirely derived from Subject/Chapter/Lesson/Quiz content
    // plus this user's passed QuizAttempts — nothing here is client-supplied.
    const existingQuizIds = new Set(quizzes.map((quiz) => idToString(quiz._id)));
    const passedQuizIds = new Set(
      passedAttempts
        .map((attempt) => attempt.quizId.toString())
        .filter((quizId) => existingQuizIds.has(quizId))
    );

    const totalSubjects = subjects.length;
    const totalChapters = chapters.length;
    const totalLessons = lessons.length;
    const totalQuizzes = quizzes.length;
    const completedQuizzes = passedQuizIds.size;

    const lessonCompletionMap = new Map<string, boolean>();
    const lessonsByChapter = new Map<string, typeof lessons>();
    for (const lesson of lessons) {
      const chapterKey = idToString(lesson.chapterId);
      if (!lessonsByChapter.has(chapterKey)) {
        lessonsByChapter.set(chapterKey, []);
      }
      lessonsByChapter.get(chapterKey)!.push(lesson);

      const completed = lesson.quizId
        ? passedQuizIds.has(idToString(lesson.quizId))
        : false;
      lessonCompletionMap.set(idToString(lesson._id), completed);
    }
    const completedLessons = [...lessonCompletionMap.values()].filter(
      Boolean
    ).length;

    const chapterAssessmentByChapter = new Map<string, (typeof quizzes)[number]>();
    for (const quiz of quizzes) {
      if (quiz.quizType === "chapterAssessment") {
        chapterAssessmentByChapter.set(idToString(quiz.chapterId), quiz);
      }
    }

    const chapterCompletionMap = new Map<string, boolean>();
    const chaptersBySubject = new Map<string, typeof chapters>();
    for (const chapter of chapters) {
      const subjectKey = idToString(chapter.subjectId);
      if (!chaptersBySubject.has(subjectKey)) {
        chaptersBySubject.set(subjectKey, []);
      }
      chaptersBySubject.get(subjectKey)!.push(chapter);

      const chapterKey = idToString(chapter._id);
      const chapterLessons = lessonsByChapter.get(chapterKey) ?? [];
      // A chapter with no authored lessons yet can't be "completed".
      const allLessonsDone =
        chapterLessons.length > 0 &&
        chapterLessons.every((lesson) =>
          lessonCompletionMap.get(idToString(lesson._id))
        );
      const assessment = chapterAssessmentByChapter.get(chapterKey);
      const assessmentPassed = assessment
        ? passedQuizIds.has(idToString(assessment._id))
        : false;

      chapterCompletionMap.set(chapterKey, allLessonsDone && assessmentPassed);
    }
    const completedChapters = [...chapterCompletionMap.values()].filter(
      Boolean
    ).length;

    const subjectCompletionMap = new Map<string, boolean>();
    for (const subject of subjects) {
      const subjectKey = idToString(subject._id);
      const subjectChapters = chaptersBySubject.get(subjectKey) ?? [];
      const allChaptersDone =
        subjectChapters.length > 0 &&
        subjectChapters.every((chapter) =>
          chapterCompletionMap.get(idToString(chapter._id))
        );
      subjectCompletionMap.set(subjectKey, allChaptersDone);
    }
    const completedSubjects = [...subjectCompletionMap.values()].filter(
      Boolean
    ).length;

    // "Current" = the first not-yet-completed item, in syllabus order —
    // i.e. where the student should resume.
    let currentSubject: { id: unknown; name: string } | null = null;
    let currentChapter: { id: unknown; title: string } | null = null;
    let currentLesson: { id: unknown; levelNumber: string } | null = null;

    const nextSubject = subjects.find(
      (subject) => !subjectCompletionMap.get(idToString(subject._id))
    );

    if (nextSubject) {
      currentSubject = { id: nextSubject._id, name: nextSubject.name };

      const subjectChapters =
        chaptersBySubject.get(idToString(nextSubject._id)) ?? [];
      const nextChapter = subjectChapters.find(
        (chapter) => !chapterCompletionMap.get(idToString(chapter._id))
      );

      if (nextChapter) {
        currentChapter = { id: nextChapter._id, title: nextChapter.title };

        const chapterLessons =
          lessonsByChapter.get(idToString(nextChapter._id)) ?? [];
        const nextLesson = chapterLessons.find(
          (lesson) => !lessonCompletionMap.get(idToString(lesson._id))
        );

        if (nextLesson) {
          currentLesson = {
            id: nextLesson._id,
            levelNumber: nextLesson.levelNumber,
          };
        }
      }
    }

    // Lessons are the finest-grained study unit, so overall completion is
    // driven by lesson completion (no explicit weighting spec exists yet).
    const overallPercentage =
      totalLessons > 0
        ? Math.round((completedLessons / totalLessons) * 10000) / 100
        : 0;

    return successResponse({
      completedSubjects,
      totalSubjects,
      completedChapters,
      totalChapters,
      completedLessons,
      totalLessons,
      completedQuizzes,
      totalQuizzes,
      overallPercentage,
      currentSubject,
      currentChapter,
      currentLesson,
    });
  } catch {
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
