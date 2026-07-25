import type { ComponentType, SVGProps } from "react";

interface AuthInputProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  required?: boolean;
  error?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
}

export function AuthInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  required = true,
  error,
  icon: Icon,
}: AuthInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        )}
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border bg-card py-2.5 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus:ring-2 focus:ring-brand/30 ${
            Icon ? "pl-10 pr-4" : "px-4"
          } ${error ? "border-error focus:border-error" : "border-border focus:border-brand"}`}
        />
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
