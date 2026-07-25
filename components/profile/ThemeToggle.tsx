"use client";

import { useTheme, type Theme } from "@/hooks/useTheme";

const OPTIONS: { value: Theme; label: string; description: string }[] = [
  { value: "dark", label: "Dark", description: "Easier on the eyes in low light (default)" },
  { value: "light", label: "Light", description: "Brighter, high-contrast surfaces" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm font-medium text-foreground">Theme</legend>
      <div className="flex flex-col gap-3 sm:flex-row">
        {OPTIONS.map((option) => {
          const isSelected = option.value === theme;
          return (
            <label
              key={option.value}
              className={`flex flex-1 cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors duration-150 ${
                isSelected
                  ? "border-brand bg-brand-10"
                  : "border-border bg-card hover:border-border-strong hover:bg-muted"
              }`}
            >
              <input
                type="radio"
                name="theme"
                value={option.value}
                checked={isSelected}
                onChange={() => setTheme(option.value)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-brand focus-visible:ring-2 focus-visible:ring-brand/40"
              />
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">{option.label}</span>
                <span className="text-xs text-muted-foreground">{option.description}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
