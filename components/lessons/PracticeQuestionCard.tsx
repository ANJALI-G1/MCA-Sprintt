"use client";

import { useState } from "react";
import { CheckCircleIcon, AlertIcon } from "@/components/layout/icons";
import type { PracticeQuestionRecord } from "@/types/practiceQuestion";

interface PracticeQuestionCardProps {
  index: number;
  question: PracticeQuestionRecord;
}

// Unlike Part Quiz's QuizQuestionCard (which just records a selection for
// later submission) or Quiz Results' QuizReviewItem (which only ever
// displays an already-answered attempt), this card owns its own answered
// state locally — practice questions are ungraded and give feedback the
// moment an option is clicked, with no submit step and nothing sent to the
// backend.
export function PracticeQuestionCard({ index, question }: PracticeQuestionCardProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const isAnswered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === question.correctOptionId;
  const wrongReasonForSelection =
    isAnswered && !isCorrect && question.explanation.wrongReasons
      ? question.explanation.wrongReasons[selectedOptionId]
      : undefined;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium leading-6 text-foreground">
          <span className="text-muted-foreground">Q{index}.</span> {question.questionText}
        </p>
        {isAnswered && (
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isCorrect ? "bg-success/10 text-success" : "bg-error/10 text-error"
            }`}
          >
            {isCorrect ? (
              <CheckCircleIcon className="h-3.5 w-3.5" />
            ) : (
              <AlertIcon className="h-3.5 w-3.5" />
            )}
            {isCorrect ? "Correct" : "Incorrect"}
          </span>
        )}
      </div>

      {question.codeSnippet && (
        <pre className="max-w-full overflow-x-auto whitespace-pre-wrap rounded-lg bg-muted p-4 font-mono text-sm leading-6 text-foreground/90">
          {question.codeSnippet.code}
        </pre>
      )}

      <div className="flex flex-col gap-2">
        {question.options.map((option) => {
          const isCorrectOption = option.id === question.correctOptionId;
          const isSelectedOption = option.id === selectedOptionId;

          const style = !isAnswered
            ? "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted"
            : isCorrectOption
              ? "border-success bg-success/10 text-foreground"
              : isSelectedOption
                ? "border-error bg-error/10 text-foreground"
                : "border-border bg-card text-muted-foreground";

          return (
            <button
              key={option.id}
              type="button"
              disabled={isAnswered}
              onClick={() => setSelectedOptionId(option.id)}
              className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors duration-150 ${style} ${
                isAnswered ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <span className="font-medium">{option.id}.</span>
              <span className="flex-1">{option.text}</span>
              {isAnswered && isCorrectOption && (
                <span className="text-xs font-medium text-success">Correct answer</span>
              )}
              {isAnswered && isSelectedOption && !isCorrectOption && (
                <span className="text-xs font-medium text-error">Your answer</span>
              )}
            </button>
          );
        })}
      </div>

      {isAnswered &&
        (question.explanation.correctReason ||
          wrongReasonForSelection ||
          question.explanation.correctAnswerText ||
          question.explanation.stepByStepExplanation) && (
          <div className="flex flex-col gap-1.5 rounded-xl bg-muted p-4 text-sm">
            {question.explanation.correctReason && (
              <p className="text-foreground">{question.explanation.correctReason}</p>
            )}
            {wrongReasonForSelection && <p className="text-muted-foreground">{wrongReasonForSelection}</p>}
            {question.explanation.correctAnswerText && (
              <p className="font-medium text-foreground">Answer: {question.explanation.correctAnswerText}</p>
            )}
            {question.explanation.stepByStepExplanation && (
              <p className="whitespace-pre-line text-muted-foreground">
                {question.explanation.stepByStepExplanation}
              </p>
            )}
          </div>
        )}
    </div>
  );
}
