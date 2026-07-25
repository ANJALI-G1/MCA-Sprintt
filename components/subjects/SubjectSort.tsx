import type { SubjectSortMode } from "@/lib/subjects/subjects";

interface SubjectSortProps {
  value: SubjectSortMode;
  onChange: (value: SubjectSortMode) => void;
}

const OPTIONS: { value: SubjectSortMode; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "alphabetical", label: "A–Z" },
];

export function SubjectSort({ value, onChange }: SubjectSortProps) {
  return (
    <div
      role="group"
      aria-label="Sort subjects"
      className="inline-flex shrink-0 gap-1 rounded-xl border border-border bg-card p-1"
    >
      {OPTIONS.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-secondary/40 ${
              isActive
                ? "bg-secondary/10 text-secondary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
