import type { QuizQuestion } from "@/types/quiz";

interface QuizQuestionCardProps {
  question: QuizQuestion;
  selectedOptionId: string | undefined;
  onSelect: (optionId: string) => void;
}

export function QuizQuestionCard({ question, selectedOptionId, onSelect }: QuizQuestionCardProps) {
  return (
    <fieldset className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:p-8">
      <legend className="text-base font-medium leading-7 text-foreground md:text-lg">
        {question.questionText}
      </legend>
      <div className="flex flex-col gap-3">
        {question.options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm transition-colors duration-150 ${
                isSelected
                  ? "border-brand bg-brand-10 text-foreground"
                  : "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted"
              }`}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option.id}
                checked={isSelected}
                onChange={() => onSelect(option.id)}
                className="h-4 w-4 shrink-0 accent-secondary focus-visible:ring-2 focus-visible:ring-secondary/40"
              />
              <span className="font-medium text-muted-foreground">{option.id}.</span>
              <span>{option.text}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
