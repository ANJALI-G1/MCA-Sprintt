import type { ComponentType, SVGProps } from "react";

type StatTone = "brand" | "success" | "warning" | "muted";

const TONE_CLASSES: Record<StatTone, string> = {
  brand: "bg-brand-15 text-brand",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  muted: "bg-muted text-muted-foreground",
};

interface StatCardProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  helperText: string;
  tone?: StatTone;
  muted?: boolean;
  featured?: boolean;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  helperText,
  tone = "brand",
  muted = false,
  featured = false,
}: StatCardProps) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
        featured
          ? "border-brand-30 bg-brand-10"
          : "border-border bg-card hover:border-border-strong"
      } ${muted ? "opacity-70" : ""}`}
    >
      <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${TONE_CLASSES[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-2xl font-semibold text-foreground">{value}</span>
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">{helperText}</span>
      </div>
    </div>
  );
}
