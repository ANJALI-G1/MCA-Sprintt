import type { ComponentType, SVGProps } from "react";
import {
  HomeIcon,
  SubjectsIcon,
  ProgressIcon,
  ProfileIcon,
  SettingsIcon,
} from "@/components/layout/icons";

export interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  requiresAuth?: boolean;
}

// Home ("/") answers "what should I study next?" and is accessible to
// everyone — it adapts its own content by auth state, like Subjects and
// Settings. Only Progress and Profile are real auth-gated destinations —
// Settings holds application-level preferences (e.g. theme), not account
// data, so it stays open to guests too.
export const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "Subjects", href: "/subjects", icon: SubjectsIcon },
  { label: "Progress", href: "/progress", icon: ProgressIcon, requiresAuth: true },
  { label: "Profile", href: "/profile", icon: ProfileIcon, requiresAuth: true },
  { label: "Settings", href: "/settings", icon: SettingsIcon },
];
