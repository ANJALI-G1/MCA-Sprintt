/**
 * Reusable content-import script.
 *
 * Adds new Chapters/Levels(Lessons)/Questions/Quizzes from hand-written
 * content files under content/chapters/, using the project's real Mongoose
 * models — no schema drift, no invented fields, no manual MongoDB edits.
 *
 * Safe to re-run: an existing Chapter (matched by subjectId+title) is reused
 * rather than duplicated, an existing Level/Lesson (matched by
 * chapterId+levelNumber) is left untouched and skipped, and an existing
 * Chapter Assessment (matched by chapterId+quizType) is likewise skipped.
 * This means adding a brand-new L6 to a chapter file that already has
 * L1-L5 imported, then re-running, creates only L6.
 *
 * Usage:
 *   npm run import-content                               # imports every *.ts file in content/chapters/
 *   npm run import-content -- content/chapters/foo.ts     # imports just one file
 */
import path from "path";
import { existsSync, readdirSync } from "fs";
import { fileURLToPath, pathToFileURL } from "url";
import mongoose from "mongoose";
import { connectDB } from "../lib/mongdb";
import Subject from "../models/Subject";
import Chapter from "../models/Chapter";
import Lesson from "../models/Lesson";
import Question from "../models/Question";
import Quiz from "../models/Quiz";
import { chapterContentSchema } from "../content/schema";
import type { ChapterContent, QuestionInput } from "../content/types";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHAPTERS_DIR = path.resolve(__dirname, "../content/chapters");

const DEFAULT_MARKS = { correct: 1, incorrect: -0.25 };

interface FileReport {
  file: string;
  ok: boolean;
  error?: string;
  chapterTitle?: string;
  chapterCreated?: boolean;
  levelsCreated: string[];
  levelsSkipped: string[];
  assessment?: "created" | "skipped" | "absent";
  questionsCreated: number;
}

function buildExplanation(input: QuestionInput["explanation"]) {
  if ("correctReason" in input) {
    return {
      type: "option-feedback" as const,
      correctReason: input.correctReason,
      wrongReasons: input.wrongReasons,
    };
  }
  return {
    type: "step-by-step" as const,
    correctAnswerText: input.correctAnswerText,
    stepByStepExplanation: input.stepByStepExplanation,
  };
}

function buildSubjectMeta(input: QuestionInput) {
  const meta: Record<string, unknown> = {};
  if (input.codeSnippet) meta.codeSnippet = input.codeSnippet;
  if (input.mathMeta) meta.mathMeta = input.mathMeta;
  if (input.lrMeta) meta.lrMeta = input.lrMeta;
  if (input.vocabularyMeta) meta.vocabularyMeta = input.vocabularyMeta;
  return Object.keys(meta).length > 0 ? meta : undefined;
}

interface QuestionContext {
  subjectId: mongoose.Types.ObjectId;
  chapterId: mongoose.Types.ObjectId;
  lessonId: mongoose.Types.ObjectId | null;
  usageContext: "practice" | "partQuiz" | "chapterAssessment";
  subjectSchemaGroup: "TYPE_1_TECHNICAL_LANGUAGE" | "TYPE_2_MATH_LR";
}

/** Reuses an identical existing question (same slot + text) instead of re-inserting it. */
async function findOrCreateQuestion(
  input: QuestionInput,
  ctx: QuestionContext,
  session: mongoose.ClientSession
): Promise<{ id: mongoose.Types.ObjectId; created: boolean }> {
  const existing = await Question.findOne({
    chapterId: ctx.chapterId,
    lessonId: ctx.lessonId,
    usageContext: ctx.usageContext,
    questionText: input.questionText,
  }).session(session);
  if (existing) {
    return { id: existing._id as mongoose.Types.ObjectId, created: false };
  }

  const explanation = buildExplanation(input.explanation);
  const subjectMeta = buildSubjectMeta(input);

  const [doc] = await Question.create(
    [
      {
        subjectId: ctx.subjectId,
        chapterId: ctx.chapterId,
        lessonId: ctx.lessonId,
        usageContext: ctx.usageContext,
        explanationType: explanation.type,
        subjectSchemaGroup: ctx.subjectSchemaGroup,
        topic: input.topic,
        tags: input.tags ?? [],
        accessTier: input.accessTier ?? "free",
        questionText: input.questionText,
        options: (["A", "B", "C", "D"] as const).map((id) => ({
          id,
          text: input.options[id],
        })),
        correctOptionId: input.correctOptionId,
        marks: input.marks ?? DEFAULT_MARKS,
        explanation,
        ...(subjectMeta ? { subjectMeta } : {}),
      },
    ],
    { session }
  );

  return { id: doc._id as mongoose.Types.ObjectId, created: true };
}

async function loadContentFile(filePath: string): Promise<ChapterContent> {
  const mod = await import(pathToFileURL(filePath).href);
  const raw = mod.default;
  const parsed = chapterContentSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw new Error(`Invalid content shape at "${issue.path.join(".")}": ${issue.message}`);
  }
  return parsed.data as ChapterContent;
}

async function processChapterFile(filePath: string): Promise<FileReport> {
  const report: FileReport = {
    file: filePath,
    ok: true,
    levelsCreated: [],
    levelsSkipped: [],
    questionsCreated: 0,
  };

  let content: ChapterContent;
  try {
    content = await loadContentFile(filePath);
  } catch (err) {
    report.ok = false;
    report.error = (err as Error).message;
    return report;
  }

  const subject = await Subject.findOne({ subjectCode: content.subjectCode });
  if (!subject) {
    const allSubjects = await Subject.find().select("subjectCode");
    const codes = allSubjects.map((s) => s.subjectCode).join(", ") || "(none)";
    report.ok = false;
    report.error = `Subject "${content.subjectCode}" not found. Existing subjects: ${codes}`;
    return report;
  }

  const session = await mongoose.startSession();
  try {
    await session.withTransaction(async () => {
      let chapter = await Chapter.findOne({
        subjectId: subject._id,
        title: content.chapter.title,
      }).session(session);

      if (!chapter) {
        [chapter] = await Chapter.create(
          [
            {
              subjectId: subject._id,
              title: content.chapter.title,
              order: content.chapter.order,
              totalParts: content.levels.length,
            },
          ],
          { session }
        );
        report.chapterCreated = true;
      } else {
        report.chapterCreated = false;
      }
      report.chapterTitle = chapter.title;

      for (const [index, level] of content.levels.entries()) {
        const levelNumber = level.levelNumber ?? `L${index + 1}`;

        const existingLesson = await Lesson.findOne({
          chapterId: chapter._id,
          levelNumber,
        }).session(session);
        if (existingLesson) {
          report.levelsSkipped.push(levelNumber);
          continue;
        }

        const [lesson] = await Lesson.create(
          [
            {
              chapterId: chapter._id,
              levelNumber,
              accessTier: level.accessTier ?? "free",
              content: {
                studyContent: level.studyContent,
                theoryNotes: level.theoryNotes,
                examples: level.examples ?? [],
              },
              practiceQuestionIds: [],
              quizId: null,
            },
          ],
          { session }
        );

        const practiceQuestionIds: mongoose.Types.ObjectId[] = [];
        for (const q of level.practiceQuestions) {
          const { id, created } = await findOrCreateQuestion(
            q,
            {
              subjectId: subject._id,
              chapterId: chapter._id,
              lessonId: lesson._id,
              usageContext: "practice",
              subjectSchemaGroup: subject.schemaType,
            },
            session
          );
          practiceQuestionIds.push(id);
          if (created) report.questionsCreated++;
        }

        const quizQuestionIds: mongoose.Types.ObjectId[] = [];
        for (const q of level.quizQuestions) {
          const { id, created } = await findOrCreateQuestion(
            q,
            {
              subjectId: subject._id,
              chapterId: chapter._id,
              lessonId: lesson._id,
              usageContext: "partQuiz",
              subjectSchemaGroup: subject.schemaType,
            },
            session
          );
          quizQuestionIds.push(id);
          if (created) report.questionsCreated++;
        }

        const [quiz] = await Quiz.create(
          [
            {
              chapterId: chapter._id,
              lessonId: lesson._id,
              quizType: "partQuiz",
              totalQuestions: quizQuestionIds.length,
              totalMarks: quizQuestionIds.length,
              durationMinutes: level.quiz?.durationMinutes ?? null,
              marksScheme: level.quiz?.marksScheme ?? DEFAULT_MARKS,
              questionIds: quizQuestionIds,
              unlockRule: "previousQuizPassed",
            },
          ],
          { session }
        );

        lesson.practiceQuestionIds = practiceQuestionIds;
        lesson.quizId = quiz._id;
        await lesson.save({ session });

        report.levelsCreated.push(levelNumber);
      }

      if (content.chapterAssessment) {
        const existingAssessment = await Quiz.findOne({
          chapterId: chapter._id,
          quizType: "chapterAssessment",
        }).session(session);

        if (existingAssessment) {
          report.assessment = "skipped";
        } else {
          const assessmentQuestionIds: mongoose.Types.ObjectId[] = [];
          for (const q of content.chapterAssessment.questions) {
            const { id, created } = await findOrCreateQuestion(
              q,
              {
                subjectId: subject._id,
                chapterId: chapter._id,
                lessonId: null,
                usageContext: "chapterAssessment",
                subjectSchemaGroup: subject.schemaType,
              },
              session
            );
            assessmentQuestionIds.push(id);
            if (created) report.questionsCreated++;
          }

          await Quiz.create(
            [
              {
                chapterId: chapter._id,
                lessonId: null,
                quizType: "chapterAssessment",
                totalQuestions: assessmentQuestionIds.length,
                totalMarks: assessmentQuestionIds.length,
                durationMinutes: content.chapterAssessment.durationMinutes ?? null,
                marksScheme: content.chapterAssessment.marksScheme ?? DEFAULT_MARKS,
                questionIds: assessmentQuestionIds,
                unlockRule: "allLessonsAndQuizzesComplete",
              },
            ],
            { session }
          );
          report.assessment = "created";
        }
      } else {
        report.assessment = "absent";
      }

      const lessonCount = await Lesson.countDocuments({ chapterId: chapter._id }).session(session);
      if (chapter.totalParts !== lessonCount) {
        chapter.totalParts = lessonCount;
        await chapter.save({ session });
      }
    });
  } catch (err) {
    report.ok = false;
    report.error = (err as Error).message;
  } finally {
    await session.endSession();
  }

  return report;
}

function printReport(r: FileReport) {
  if (!r.ok) {
    console.log(`  FAILED: ${r.error}`);
    return;
  }
  console.log(
    `  Chapter "${r.chapterTitle}" ${r.chapterCreated ? "created" : "already existed (reused)"}`
  );
  console.log(
    r.levelsCreated.length ? `  Levels created: ${r.levelsCreated.join(", ")}` : "  Levels created: none"
  );
  if (r.levelsSkipped.length) {
    console.log(`  Levels skipped (already exist): ${r.levelsSkipped.join(", ")}`);
  }
  console.log(`  Chapter assessment: ${r.assessment}`);
  console.log(`  Questions created: ${r.questionsCreated}`);
}

function printSummary(reports: FileReport[]) {
  const ok = reports.filter((r) => r.ok);
  const failed = reports.filter((r) => !r.ok);
  console.log(`\n${"=".repeat(60)}`);
  console.log(`Import summary: ${ok.length} file(s) succeeded, ${failed.length} failed.`);
  if (failed.length > 0) {
    console.log("Failures:");
    for (const f of failed) {
      console.log(`  - ${path.basename(f.file)}: ${f.error}`);
    }
  }
}

async function main() {
  await connectDB();

  const argFile = process.argv[2];
  let files: string[];

  if (argFile) {
    files = [path.resolve(process.cwd(), argFile)];
  } else if (existsSync(CHAPTERS_DIR)) {
    files = readdirSync(CHAPTERS_DIR)
      .filter((f) => f.endsWith(".ts"))
      .map((f) => path.join(CHAPTERS_DIR, f))
      .sort();
  } else {
    files = [];
  }

  if (files.length === 0) {
    console.log(
      `No content files found in ${CHAPTERS_DIR}.\n` +
        `Copy content/examples/example-chapter.ts into content/chapters/, edit it, and re-run.`
    );
    process.exit(0);
  }

  const reports: FileReport[] = [];
  for (const file of files) {
    console.log(`\nImporting ${path.relative(process.cwd(), file)} ...`);
    const report = await processChapterFile(file);
    reports.push(report);
    printReport(report);
  }

  printSummary(reports);

  const anyFailed = reports.some((r) => !r.ok);
  process.exit(anyFailed ? 1 : 0);
}

main().catch((err) => {
  console.error("Import script crashed:", err);
  process.exit(1);
});
