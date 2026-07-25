@AGENTS.md

# MCA Sprint - Claude Context

## Project

This project is an MCA Entrance Exam Preparation Platform for IGDTUW aspirants.

Students can:

- Study subjects
- Read chapters and lessons
- Attempt quizzes
- Track progress
- Purchase premium content
- View analytics

This is **not** a Tuition Institute Management System.

---

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- MongoDB Atlas
- Mongoose
- Tailwind CSS

---

## Source of Truth

Always read these documents before implementing features:

- PRD.md
- PRD_v2.md
- Database.md
- Architecture.md
- API.md
- Design.md
- UserFlow.md

Never contradict these documents.

If user instructions conflict with these files, ask for clarification instead of making assumptions.

---

## Current Structure

app/
components/
models/
lib/
hooks/
utils/

API routes:

app/api/

Mongo connection:

lib/mongdb.ts

---

## Coding Standards

- TypeScript only
- App Router only
- Async/Await
- Mongoose
- Keep code simple
- No unnecessary abstractions

Avoid:

- controllers
- services
- repositories

until the project becomes significantly larger.

---

## Database

Current models include:

- User
- Subject
- Chapter
- Lesson
- Question
- Quiz
- QuizAttempt
- Progress
- Payment

Do not introduce unrelated models unless the PRD changes.

---

## API Standards

Every API should:

- Connect using connectDB()
- Validate input
- Return proper HTTP status codes

Success:

{
  "success": true,
  "data": {}
}

Failure:

{
  "success": false,
  "message": "Error message"
}

---

## General Rules

Keep the implementation practical.

Do not over-engineer.

Follow the existing project structure.

When unsure, ask before making architectural changes.
