"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/anjali/subjects", label: "Subjects" },
  { href: "/anjali/chapters", label: "Chapters" },
  { href: "/anjali/lessons", label: "Lessons" },
  { href: "/anjali/questions", label: "Questions" },
  { href: "/anjali/quizzes", label: "Quizzes" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex w-48 shrink-0 flex-col gap-1 border-r border-border bg-card p-4">
      <span className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Content Admin
      </span>
      {NAV_ITEMS.map((item) => {
        const active = pathname?.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
