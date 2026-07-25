"use client";

import { useEffect, useState } from "react";
import { listSubjects } from "@/lib/admin/subjects";
import { listChapters } from "@/lib/admin/chapters";
import { listLessons } from "@/lib/admin/lessons";
import type { ChapterRecord, LessonRecord, SubjectRecord } from "@/types/admin";

export interface ScopeValue {
  subjectId: string;
  chapterId: string;
  lessonId: string;
}

export const EMPTY_SCOPE: ScopeValue = { subjectId: "", chapterId: "", lessonId: "" };

interface ScopeSelectorProps {
  value: ScopeValue;
  onChange: (value: ScopeValue) => void;
  /** Show the Lesson dropdown at all. Default true. */
  showLesson?: boolean;
  /** Let the lesson be left unset (e.g. chapterAssessment questions/quizzes have no lesson). */
  lessonOptional?: boolean;
}

const selectClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

export function ScopeSelector({
  value,
  onChange,
  showLesson = true,
  lessonOptional = false,
}: ScopeSelectorProps) {
  const [subjects, setSubjects] = useState<SubjectRecord[]>([]);
  const [chapters, setChapters] = useState<ChapterRecord[]>([]);
  const [lessons, setLessons] = useState<LessonRecord[]>([]);

  useEffect(() => {
    listSubjects().then((res) => setSubjects(res.subjects));
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => {
      if (!value.subjectId) {
        setChapters([]);
        return;
      }
      listChapters(value.subjectId).then((res) => setChapters(res.chapters));
    });
  }, [value.subjectId]);

  useEffect(() => {
    Promise.resolve().then(() => {
      if (!showLesson || !value.chapterId) {
        setLessons([]);
        return;
      }
      listLessons(value.chapterId).then((res) => setLessons(res.lessons));
    });
  }, [value.chapterId, showLesson]);

  return (
    <div className="flex flex-wrap gap-3">
      <div className="flex min-w-[200px] flex-1 flex-col gap-1">
        <label className="text-xs font-medium text-muted-foreground">Subject</label>
        <select
          className={selectClass}
          value={value.subjectId}
          onChange={(e) => onChange({ subjectId: e.target.value, chapterId: "", lessonId: "" })}
        >
          <option value="">Select a subject...</option>
          {subjects.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name} ({s.subjectCode})
            </option>
          ))}
        </select>
      </div>

      <div className="flex min-w-[200px] flex-1 flex-col gap-1">
        <label className="text-xs font-medium text-muted-foreground">Chapter</label>
        <select
          className={selectClass}
          value={value.chapterId}
          disabled={!value.subjectId}
          onChange={(e) => onChange({ ...value, chapterId: e.target.value, lessonId: "" })}
        >
          <option value="">Select a chapter...</option>
          {chapters.map((c) => (
            <option key={c._id} value={c._id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      {showLesson && (
        <div className="flex min-w-[200px] flex-1 flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground">Lesson</label>
          <select
            className={selectClass}
            value={value.lessonId}
            disabled={!value.chapterId}
            onChange={(e) => onChange({ ...value, lessonId: e.target.value })}
          >
            <option value="">
              {lessonOptional ? "None (chapter-level)" : "Select a lesson..."}
            </option>
            {lessons.map((l) => (
              <option key={l._id} value={l._id}>
                {l.levelNumber}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
