# CONTEXT.md — Project Snapshot

> Read this before starting a new session. It reflects the actual code on disk, not the original planning docs where they've since diverged (noted explicitly below where that happens).

---

# Project Overview

**Purpose:** An MCA Entrance Exam Preparation Platform for IGDTUW aspirants. Students browse subjects → chapters → lessons (study content + practice questions), attempt quizzes (20-mark part quizzes per lesson, plus a larger Chapter Assessment per chapter), and track progress/streaks. This is **not** a Tuition Institute Management System — there is no Student/Teacher/Batch/Attendance concept anywhere in this codebase.

**Tech stack:**
- Next.js 16 (App Router), TypeScript — installed version is 16.2.11; planning docs still say "Next.js 15," treat the installed version as authoritative
- MongoDB Atlas + Mongoose
- Zod for request validation
- bcryptjs + jsonwebtoken for authentication
- Tailwind CSS v4 (CSS-first config, no `tailwind.config.ts`) — student frontend is under active development, see "Frontend Implementation Status" below

**Architecture summary:**
- Modular monolith — one Next.js app, one database, no separate backend service.
- All routes are App Router Route Handlers (`app/api/**/route.ts`), using `NextRequest`/`NextResponse`.
- No controllers/services/repositories layer yet — business logic lives directly in each `route.ts`, per this project's own `CLAUDE.md` ("avoid unnecessary abstractions until the project is significantly larger").
- Every collection has exactly one Mongoose model file in `models/`, matching `Database.md`'s lean 9-collection schema.
- **Known divergence from `Architecture.md`/`PRD_v2.md`:** those documents specify Google OAuth via Auth.js. The actual implementation uses custom email + password authentication (bcrypt-hashed password, JWT in an httpOnly cookie). This was an explicit, deliberate direction change made mid-project — Auth.js is not used, `googleId` remains on the `User` model as an optional/unused field for a possible future OAuth addition.

---

# Completed Backend Modules

## 1. Authentication

**Purpose:** Establishes user identity via email/password, issues a JWT stored in an httpOnly cookie.

**Implemented APIs:**
- `POST /api/auth/register` — creates a user (hashes password with bcrypt), signs a JWT, sets the `token` cookie, returns the user (no password).
- `POST /api/auth/login` — verifies email/password, signs a JWT, sets the `token` cookie, updates `lastLoginAt`.
- `GET /api/auth/me` — reads the `token` cookie, verifies it, returns the current user.
- `POST /api/auth/logout` — clears the `token` cookie.

**Business rules:**
- Email must be unique; duplicate registration returns `409`.
- Password is never returned in any response (`select: false` on the schema; explicitly re-selected with `+password` only inside the login route for comparison).
- `googleId` is optional + sparse-unique on `User` (not populated by this auth flow — reserved for a possible future OAuth addition).

**Validation (Zod):**
- Register: `name` (non-empty), `email` (valid email), `password` (min 6 chars).
- Login: `email` (valid email), `password` (non-empty).

**Status:** Complete.

## 2. Subjects

**Purpose:** Top-level grouping of chapters (e.g., C/C++, Mathematics).

**Implemented APIs:** `GET /api/subjects`, `GET /api/subjects/[id]`, `POST /api/subjects`, `PATCH /api/subjects/[id]`, `DELETE /api/subjects/[id]`.

**Business rules:**
- `subjectCode` must be unique — checked pre-write, returns `409` on conflict (also checked again on `PATCH` if `subjectCode` is being changed).
- List is sorted by `order` ascending.
- Write operations require a valid JWT (`getAuthUserId()`); no admin-role check (any authenticated user can write — a deliberate, explicit choice, not an oversight).

**Validation (Zod):** `examCode`, `subjectCode`, `name` (non-empty strings), `schemaType` (`"TYPE_1_TECHNICAL_LANGUAGE" | "TYPE_2_MATH_LR"`), `order` (integer). `PATCH` accepts a partial body, rejects an empty `{}`.

**Status:** Complete.

## 3. Chapters

**Purpose:** A syllabus chapter within a subject.

**Implemented APIs:** `GET /api/chapters` (+ optional `?subjectId=` filter), `GET /api/chapters/[id]`, `POST /api/chapters`, `PATCH /api/chapters/[id]`, `DELETE /api/chapters/[id]`.

**Subject relationship:** `Chapter.subjectId` references `Subject`. Every create/update validates `subjectId` is a real ObjectId and that the `Subject` exists (`404` otherwise) before writing.

**Business rules:**
- List sorted by `order` ascending.
- GET is public; POST/PATCH/DELETE require a valid JWT.

**Validation (Zod):** `subjectId`, `title` (non-empty), `order` (integer), `totalParts` (optional integer, defaults to 5 via the model).

**Status:** Complete.

## 4. Lessons

**Purpose:** One chapter part (L1–L5) — study content, theory notes, examples, plus links to practice questions and its part quiz.

**Implemented APIs:** `GET /api/lessons` (+ optional `?chapterId=` filter), `GET /api/lessons/[id]`, `POST /api/lessons`, `PATCH /api/lessons/[id]`, `DELETE /api/lessons/[id]`.

**Chapter relationship:** `Lesson.chapterId` references `Chapter`. Validated as a real ObjectId; `Chapter` existence verified (`404` otherwise) before create/update.

**Level uniqueness:** One `Lesson` per `(chapterId, levelNumber)` pair — enforced at the DB level (unique index) and pre-checked in the API for a friendly `409` instead of a raw duplicate-key error. On `PATCH`, if either `chapterId` or `levelNumber` changes, the *effective* pair (merging the patch with whichever field wasn't sent) is re-checked against the rest of the collection, excluding the document being updated. A raw `E11000` is also caught as a race-condition backstop and converted to `409`.

**Business rules:**
- `levelNumber` must be one of `L1`–`L5`.
- List sorted by `chapterId, levelNumber`.
- GET public; POST/PATCH/DELETE require auth.

**Validation (Zod):** `chapterId`, `levelNumber` (enum), `accessTier` (optional `"free" | "premium"`), `content: {studyContent, theoryNotes, examples?[{title, body}]}`, `practiceQuestionIds?`, `quizId?`.

**Status:** Complete.

## 5. Questions

**Purpose:** Single polymorphic collection covering every question across every subject (no per-subject tables).

**Implemented APIs:** `GET /api/questions`, `GET /api/questions/[id]`, `POST /api/questions`, `PATCH /api/questions/[id]`, `DELETE /api/questions/[id]`.

**Filters (GET):** `subjectId`, `chapterId`, `lessonId` (each validated as ObjectId), `usageContext` (validated against enum), `topic` (exact match), `tags` (comma-separated, matched via `$in`). Sorted newest-first.

**Question validation:**
- `usageContext`: `practice | partQuiz | chapterAssessment`.
- `explanationType`: `option-feedback | step-by-step`.
- `subjectSchemaGroup`: `TYPE_1_TECHNICAL_LANGUAGE | TYPE_2_MATH_LR`.
- `options`: exactly 4, ids constrained to `A|B|C|D`, ids unique (which, combined with the 4-value domain, guarantees full `A–D` coverage).
- `correctOptionId` must match one of the supplied `options` — enforced via a schema-level `.refine()` on create; on `PATCH`, since `options`/`correctOptionId` can be updated independently, the *effective* merged values (patch data falling back to the current document) are validated instead.

**Explanation types:** `explanation` schema accepts both the `option-feedback` shape (`correctReason`, `wrongReasons`) and the `step-by-step` shape (`correctAnswerText`, `stepByStepExplanation`) as all-optional fields — whichever the `type` discriminator calls for is expected to be populated, but this isn't cross-validated against `type` (kept lenient, matching the model's own leniency).

**Media structure:** `questionImage`, `optionImages {A,B,C,D}`, `explanationImages[]`, `diagramRef` — all optional/nullable.

**Marks:** `marks.correct >= 0`, `marks.incorrect <= 0`.

**Subject metadata (polymorphic):** `subjectMeta.codeSnippet` (C/C++), `.vocabularyMeta` (English, free-form), `.mathMeta` (Math), `.lrMeta` (Logical Reasoning) — all optional, schema preserved exactly as defined in `Question.ts`, not simplified.

**Business rules:**
- `subjectId`, `chapterId`, `lessonId` (if provided) validated as ObjectIds; referenced `Subject`/`Chapter`/`Lesson` must exist (`404` otherwise).
- GET public; POST/PATCH/DELETE require auth.

**Status:** Complete.

## 6. Quizzes

**Purpose:** Both the 20-mark part quiz and the Chapter Assessment, discriminated by `quizType`.

**Implemented APIs:** `GET /api/quizzes`, `GET /api/quizzes/[id]`, `POST /api/quizzes`, `PATCH /api/quizzes/[id]`, `DELETE /api/quizzes/[id]`.

**Filters (GET):** `chapterId`, `lessonId`, `quizType` (each validated). Sorted newest-first.

**`quizType`:** `partQuiz | chapterAssessment`. If `partQuiz`, `lessonId` is required; if `chapterAssessment`, `lessonId` must be absent/`null`.

**`unlockRule`:** `previousQuizPassed | allLessonsAndQuizzesComplete`.

**`marksScheme`:** `correct >= 0`, `incorrect <= 0`.

**Chapter/Lesson/Question validation:**
- `chapterId`, `lessonId` (if present), and every entry in `questionIds` validated as real ObjectIds.
- Referenced `Chapter` must exist; `Lesson` must exist if `lessonId` given; every `Question` in `questionIds` must exist (`404` on any miss).
- Every fetched question must belong to the given `chapterId`, and to the given `lessonId` if one was specified — `400` on mismatch (this is a consistency check, not a missing-resource check, hence `400` not `404`).
- `questionIds` must be unique and non-empty.
- `totalQuestions > 0`; `totalMarks`/`durationMinutes` are nullable but validated (`>= 0` / `> 0`) when present, matching their documented "open item" status in `Database.md` rather than being force-required.

**Unique partQuiz per lesson:** enforced at the DB level (partial unique index on `lessonId` where `quizType: "partQuiz"`) and pre-checked for a friendly `409`. On `PATCH`, re-checked using effective merged values whenever `lessonId` or `quizType` changes; `E11000` caught as a backstop.

**Business rules:** GET public; POST/PATCH/DELETE require auth.

**Status:** Complete.

---

# Current Database Hierarchy

```
Subject
 └── Chapter
      ├── Lesson (L1–L5, one per chapter part)
      │    ├── Question (usageContext: "practice", embedded via practiceQuestionIds)
      │    └── Quiz (quizType: "partQuiz", one per lesson, embedded via quizId)
      └── Quiz (quizType: "chapterAssessment", one per chapter, lessonId: null)

Question ── referenced by Lesson.practiceQuestionIds and Quiz.questionIds
            (also directly tagged with subjectId/chapterId/lessonId for filtering)

User ── Progress (1:1, not yet implemented)
User ── QuizAttempt (1:N, not yet implemented)
User ── Payment (1:N, future/inactive placeholder)
```

**Relationships:**
- `Subject` is the root; `Chapter.subjectId` references it.
- `Chapter` owns both its `Lesson`s (five parts, L1–L5) and its own `Quiz` of type `chapterAssessment`.
- `Lesson` owns a set of practice `Question`s and exactly one `Quiz` of type `partQuiz`.
- `Question` is a flat, polymorphic collection — every question carries `subjectId`/`chapterId`/`lessonId` directly (not just reachable by traversing the hierarchy), which is what makes the filter-heavy `GET /api/questions` endpoint efficient.
- `Quiz` documents don't have their own `subjectId` — subject is only reachable indirectly via `chapterId → Chapter.subjectId`. (This came up explicitly during Quiz API design — the Quiz model intentionally has no direct subject reference.)
- `QuizAttempt` and `Progress` (not yet built) will hang off `User`, per `Database.md`.

---

# Authentication Flow

- **Mechanism:** custom email + password, not Auth.js/Google OAuth (see divergence note in Project Overview).
- **Password storage:** bcrypt-hashed (`bcryptjs`, cost factor 10), stored with `select: false` so it's excluded from normal queries by default.
- **JWT:** signed with `jsonwebtoken` using `JWT_SECRET` (env var), payload is `{ userId }`, 7-day expiry. Helpers live in `lib/auth.ts`: `signToken()`, `verifyToken()`.
- **Cookie:** the JWT is set as an httpOnly cookie named `token` (`secure` in production, `sameSite: "lax"`, `path: "/"`, 7-day `maxAge`). Never exposed to client-side JS. `logout` clears it by setting `maxAge: 0`.
- **Protected routes:** every `POST`/`PATCH`/`DELETE` across Subjects/Chapters/Lessons/Questions/Quizzes calls `getAuthUserId(request)` as the first step; a `null` return short-circuits with `401` before any DB or validation work happens. There is currently **no role-based (`admin`-only) gating** — any authenticated user can write to any of these modules. This was an explicit choice, confirmed during Subject API design, not an oversight.
- **`getAuthUserId(request)`** (`lib/auth.ts`): reads the `token` cookie, verifies it, returns the `userId` string or `null` on any failure (missing cookie, expired/invalid token). No DB lookup — it's a pure/sync check, which is why it doesn't confirm the user still exists or fetch their role.

---

# Shared Utilities

**`lib/mongdb.ts`** *(filename intentionally not "mongodb.ts" — kept as-is per instruction, not renamed)*
- `connectDB()` — cached MongoDB connection using `global.mongoose` so repeated calls (and dev hot-reloads) reuse one connection instead of opening a new one each time. Throws at import time if `MONGODB_URI` is missing.

**`lib/auth.ts`**
- `signToken(payload)`, `verifyToken(token)` — JWT sign/verify against `JWT_SECRET`.
- `getAuthUserId(request)` — the auth-guard helper used by every protected route (see Authentication Flow above).

**`utils/apiResponse.ts`**
- `successResponse(data, status = 200)` → `{ success: true, data }`
- `errorResponse(message, status = 400)` → `{ success: false, message }`
- Used by every route in the project — this is the one consistent response envelope across the whole API surface.

**Validation approach:** every request body is validated with a Zod schema defined **inline in the route file itself** (no shared `lib/validators/` folder exists yet — sub-schemas like `optionSchema`/`marksSchema`/`mediaSchema` are duplicated between a resource's `route.ts` and `[id]/route.ts` rather than extracted, deliberately matching this project's "no unnecessary abstractions" rule). `PATCH` schemas are built as `.partial()` versions of the create schema, with a `.refine()` rejecting an empty `{}` body.

---

# API Design Standards

- **Route structure:** `app/api/<resource>/route.ts` (GET list + POST create) and `app/api/<resource>/[id]/route.ts` (GET one + PATCH + DELETE). Flat, resource-per-folder — no nested resource routes (e.g., no `/api/subjects/[id]/chapters`).
- **GET is always public** — no auth check, no cookie read.
- **POST/PATCH/DELETE always require auth** — `getAuthUserId(request)` first, `401` if `null`, before any body parsing or DB access.
- **ObjectId validation:** every id — path params and any id referenced in a request body (`subjectId`, `chapterId`, `lessonId`, `questionIds[]`, etc.) — is checked with `mongoose.Types.ObjectId.isValid()` before it's used in a query. Malformed ids return `400`, never reach the database.
- **Zod validation:** every request body is parsed with `.safeParse()`; on failure, the **first** Zod issue's message is returned as the `errorResponse` message (not the full issue list) — kept simple, matches the project's "no over-engineering" instruction.
- **HTTP status codes:** `200` (read/update success), `201` (create success), `400` (validation failure or malformed ObjectId), `401` (missing/invalid auth), `404` (referenced document — including the resource itself — doesn't exist), `409` (uniqueness conflict: duplicate `subjectCode`, duplicate `(chapterId, levelNumber)` lesson, duplicate `partQuiz` per lesson), `500` (unexpected error, caught generically).
- **Error handling:** every route handler body is wrapped in `try/catch`; the `catch` returns a generic `500` message (never leaks raw error details to the client), except where a specific `E11000` (Mongo duplicate-key) code is checked first and converted to a friendly `409`.
- **Sorting:** list endpoints sort by whatever field represents natural order for that resource — `order` for Subjects/Chapters, `chapterId, levelNumber` for Lessons, `createdAt: -1` (newest-first) for Questions/Quizzes.
- **Filter conventions:** optional filters are read from `request.nextUrl.searchParams`, validated the same way a body field would be (ObjectId format, enum membership), and only added to the Mongo filter object if present — never required, never break an unfiltered request.
- **Referenced-document existence checks:** whenever a create/update body references another collection by id (e.g., a Lesson's `chapterId`, a Question's `subjectId`/`chapterId`/`lessonId`, a Quiz's `questionIds`), that document's existence is verified with a DB read before the write proceeds — `404` if missing. On `PATCH`, this only re-runs for whichever reference fields are actually present in the request body (not on every update), using *effective* values that merge the patch with the current document's existing values where a cross-field consistency rule (e.g., Quiz's chapter/lesson/question consistency, Question's `correctOptionId`-in-`options`) needs the full picture.

---

# Current Progress

**Backend — Completed:**
- Authentication (register/login/me/logout)
- Subjects (full CRUD)
- Chapters (full CRUD)
- Lessons (full CRUD)
- Questions (full CRUD)
- Quizzes (full CRUD)
- **Quiz Attempts** — `POST /api/quiz-attempts/submit` (scores against `Quiz.marksScheme`, computes `weakTopics`), `GET /api/quiz-attempts/my`, `GET /api/quiz-attempts/[id]`
- **Progress** — `GET /api/progress`; note this endpoint is entirely *derived* on read from `Subject`/`Chapter`/`Lesson`/`Quiz`/`QuizAttempt` — it does not read or write the `progress` collection at all, so `Progress.currentStreak`/`streakFreezesRemaining`/`lastActiveDate` remain schema-only and unpopulated anywhere in the codebase

**Backend — Not yet implemented:**
- Payments (Phase 3 in the original PRD — deferred; only the `Payment` model exists as a stub, no API)

**Frontend — Completed** (student-facing app under `app/(protected)/` + `app/(auth)/`):
- ✅ Feature 1 — Authentication (login/register/logout, session via `AuthContext`/`useAuth`, `AuthGuard`)
- ✅ Feature 2 — Application Layout (`AppShell`, `Header`, `Sidebar`, `BottomNav`, driven by `lib/navigation.ts`)
- ✅ Feature 3 — Student Dashboard (`/dashboard`)
- ✅ Feature 4 — Subject Listing (`/subjects`)
- ✅ Feature 5 — Chapter Listing (`/subjects/[subjectId]`)
- ✅ Feature 6 — Lesson Viewer (`/subjects/[subjectId]/chapters/[chapterId]/lessons/[lessonId]`)
- ✅ Feature 7 — Quiz Experience (`/subjects/[subjectId]/chapters/[chapterId]/quiz/[quizId]`) — quiz-taking UI; submits via the real `POST /api/quiz-attempts/submit`, never computes scores/pass-fail itself
- ✅ Feature 8 — Quiz Results (`/subjects/[subjectId]/chapters/[chapterId]/quiz/[quizId]/results/[attemptId]`) — score/percentage/pass-fail/weak-topics summary plus a full per-question review, sourced entirely from `GET /api/quiz-attempts/[id]` (which already returns `passed`, `weakTopics`, and per-answer `isCorrect`) plus per-question `GET /api/questions/[id]` fetches for review text/explanations
- ✅ Feature 9 — Progress (`/progress`) — overall completion ring + per-category bars and stat cards (`GET /api/progress`'s aggregate output, unmodified), Continue Learning (reused from Dashboard as-is), and a full quiz attempt history with per-attempt weak topics (`GET /api/quiz-attempts/my`, no capped slice unlike the Dashboard's Recent Activity)

**Frontend — Next up:**
- Profile / Settings — remaining placeholder routes under `app/(protected)/`

**Student learning flow (fully implemented end-to-end):**
```
Dashboard
   ↓
Subjects
   ↓
Chapter Listing
   ↓
Lesson Viewer
   ↓
Quiz
   ↓
Quiz Results
   ↓
Progress
```

---

# Frontend Architectural Decisions (established across Features 1–8)

These are standing conventions for all frontend work in this codebase, not just backend rules:

- **The current implementation is the source of truth**, not the planning docs (`PRD.md`, `PRD_v2.md`, `Architecture.md`, `API.md`, `Design.md`, `UserFlow.md`) — those documents still describe Google OAuth/Auth.js and nested API routes that were never built. Every feature's plan explicitly re-confirms this against fresh reads of the actual code before implementing.
- **Never invent backend APIs or database fields.** If a UI need isn't backed by an existing endpoint/field, the gap is reported and the UI is built around real data only (e.g., `Lesson`/`Quiz` have no `title` field — the frontend derives student-facing labels from `levelNumber`/`quizType` + chapter title instead of inventing one).
- **Never duplicate backend business logic on the frontend.** Completion/progress derivation, scoring, and pass/fail all stay server-side. The frontend consumes `GET /api/progress`'s aggregate output and the real `POST /api/quiz-attempts/submit` response rather than recomputing any of it. Per-subject/per-chapter completion percentages are deliberately *not* derived client-side even though the raw ingredients are technically fetchable, because the derivation rule itself belongs to the backend.
- **Reuse existing APIs whenever possible**, and verify assumptions against the live backend (curl / a throwaway script) before relying on them, rather than assuming a shape.
- **Build reusable components incrementally, not preemptively.** A shared component (or generic hook) is only extracted once the same pattern has genuinely repeated across features — extracting too early was explicitly rejected in favor of feature-scoped components first.
- **Do not refactor previously approved features** when building a new one. Cross-feature navigation wiring (e.g., Subject cards → Chapter Listing, Chapter cards → Lesson Viewer) is done as its own explicit, scoped change, not bundled silently into unrelated work.
- **Separate API calls (`lib/<feature>/`), state management (`hooks/`), and presentation (`components/<feature>/`)** in every feature — no fetching inside presentational components, no business logic inside UI components.
- **Preserve hierarchical routing.** Page URLs mirror the student's learning journey (`/subjects/[subjectId]/chapters/[chapterId]/lessons/[lessonId]/...`) rather than flat routes, even though the API layer itself is intentionally flat/non-nested — these are independent concerns.
- **Cross-feature reuse never edits the file being reused.** When a new feature needs "the same lookup/join logic, but slightly different" (e.g., Progress needed a full, un-capped attempt history with `weakTopics`, where Dashboard's existing `deriveRecentActivity` returns a capped slice without `weakTopics`), a small parallel function is added in the new feature's own `lib/` folder rather than modifying the approved original — confirmed as the right call during Feature 9.

---

# Backend Limitations Discovered While Building the Frontend (Features 6–9)

These are gaps between what the frontend needs and what the current backend actually provides — worked around rather than "fixed," per the standing rule that models/routes aren't touched unless a real gap is approved:

- **No batch-question-fetch endpoint.** `GET /api/questions` supports filters but not a "fetch these N specific ids in one call" mode, and there's no populate/join from `Quiz`/`QuizAttempt`. Verified (not assumed) before committing to it — both the Quiz Experience (Feature 7) and Quiz Results (Feature 8) fetch each question individually in parallel via `GET /api/questions/[id]`, reassembling order from `quiz.questionIds` or `attempt.answers` client-side.
- **`GET /api/questions/[id]` is public and unredacted.** It always returns `correctOptionId` and `explanation`, even mid-quiz-attempt before the student has answered. The Quiz Experience never asks the backend to redact this — it narrows the TypeScript type (`QuestionRecord` in `types/quiz.ts`) to simply not read those fields, so they're fetched but never rendered during an active attempt. Quiz Results' `QuestionReviewRecord` (`types/quizResult.ts`) deliberately does read them, since showing the correct answer/explanation is the entire point of a review screen.
- **`POST /api/quiz-attempts/submit`'s response omits `passed`.** Only `GET /api/quiz-attempts/[id]` includes `passed` (plus `weakTopics` and per-answer `isCorrect`). Quiz Results is built entirely around the `GET` shape; the submission flow only uses the `POST` response to obtain the new `attemptId` before redirecting.
- **`Quiz.unlockRule` is schema-only, enforced nowhere in the backend.** Any authenticated user can attempt any quiz regardless of prior progress. The frontend does not invent client-side gating for this — Start Quiz is always available from the Lesson Viewer.
- **`QuizAttempt.answers` only contains questions the student actually answered** (the submit endpoint skips unanswered ones entirely, it doesn't write placeholder entries). Quiz Results' review list is therefore built only from `attempt.answers` — unanswered questions are represented solely by the `unanswered` count already returned by the attempt, not synthesized as blank review entries.
- **`Progress.currentStreak` / `streakFreezesRemaining` / `lastActiveDate` are unpopulated.** `GET /api/progress` derives everything on read from `Subject`/`Chapter`/`Lesson`/`Quiz`/`QuizAttempt` and never touches the `progress` collection — so no streak data exists anywhere to display, despite the PRD's "Study Streaks" gamification requirement. Confirmed while building Feature 9: the Progress page's stat grid shows "Current Streak — Not tracked yet" honestly rather than fabricating a value; the streak feature needs backend work first (writing to `progress` on quiz submission), since streak logic (consecutive-day calculation, freeze consumption) is business logic, not display formatting.
- **`GET /api/progress` returns only aggregate counts and a single "current position" pointer** (`currentSubject`/`currentChapter`/`currentLesson`), not a per-subject or per-chapter completion breakdown array. Confirmed while building Feature 9 — the Progress page deliberately shows only this aggregate shape rather than reconstructing a per-subject breakdown by joining `Subject`/`Chapter`/`QuizAttempt` client-side, since that derivation rule belongs to the backend, not the frontend.
- **No user-profile-related APIs exist beyond `register`/`login`/`me`/`logout`.** `GET /api/auth/me` returns only `{id, name, email, role}` — no `createdAt`, `lastLoginAt`, `subscriptionStatus`, or `googleId`, even though those fields exist on the `User` model. There is no endpoint to update profile fields, change password, or upload an avatar. Confirmed while scoping Feature 10 (Profile & Settings) — see that feature's section for how this shapes the page.

---

# Next Recommended Development Order

1. **Progress page / Profile / Settings (frontend)** — remaining placeholder routes under `app/(protected)/`.
2. **Payment** — Razorpay integration (checkout + webhook), activating the currently-inactive `Payment` model and `User.subscriptionStatus` fields.
3. **Final optimization** — indexes review, response shape cleanup, and (per `Architecture.md`) revisiting whether Auth.js/Google OAuth should be added alongside the current email/password flow.

---

# Notes for Future Development

- **Models should not be modified unless necessary.** Every module built so far explicitly avoided touching its model except where a genuine gap existed (e.g., adding `password` to `User` was required to support the auth pivot — that was an explicit, approved exception, not the default).
- **Validation is performed with Zod**, inline per route file — there is no shared validators module yet. If duplication across modules grows painful, extracting common sub-schemas (ObjectId string, marks, etc.) into a `lib/validators/` folder would be the natural next step, but hasn't been done yet — introduce it deliberately, not incidentally.
- **MongoDB + Mongoose are used throughout** — no raw MongoDB driver calls, no other ORM.
- **Business logic belongs in the backend.** Score calculation, unlock-rule enforcement, and consistency checks (question-belongs-to-chapter, etc.) all live in the API layer, not the client.
- **Frontend handles quiz UI; backend calculates scores and stores attempts.** This matters directly for the next module (Quiz Attempt): the client should submit raw answers, not a computed score — trusting a client-computed score would be a scoring-integrity bug.
- **Keep APIs action-oriented for student workflows instead of generic CRUD where appropriate.** The six modules built so far are deliberately CRUD (they're content-management surfaces). Quiz Attempt should **not** follow the same CRUD shape — it's a one-way "submit and score" action, not an editable resource; expect something more like `POST /api/quizzes/[id]/attempts` rather than a generic `/api/quiz-attempts` CRUD set.
- **No admin-role gating exists yet.** Every write endpoint accepts any authenticated user. If/when this needs tightening, `User.role` (`"student" | "admin"`) already exists on the model for exactly this purpose — it's just not enforced anywhere yet.
- **Known documentation divergence:** `Architecture.md`/`PRD_v2.md` still describe Google OAuth via Auth.js as the MVP auth mechanism. The actual code uses email/password + JWT instead (see Authentication Flow). Those planning docs have not been updated to reflect this — treat the code, not those two documents, as authoritative for how auth actually works today.
