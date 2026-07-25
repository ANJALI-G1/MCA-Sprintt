import { apiFetch } from "@/lib/api/client";
import type { AuthUser } from "@/types/auth";

interface AuthResponse {
  user: AuthUser;
}

export function login(email: string, password: string) {
  return apiFetch<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function register(name: string, email: string, password: string) {
  return apiFetch<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: { name, email, password },
  });
}

export function logout() {
  return apiFetch<{ loggedOut: boolean }>("/api/auth/logout", {
    method: "POST",
  });
}

export function getMe() {
  return apiFetch<AuthResponse>("/api/auth/me", {
    method: "GET",
  });
}
