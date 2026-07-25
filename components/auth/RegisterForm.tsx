"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { ApiError } from "@/lib/api/client";
import { AuthInput } from "@/components/auth/AuthInput";
import { FormError } from "@/components/auth/FormError";
import { UserIcon, MailIcon, LockIcon, ArrowRightIcon } from "@/components/layout/icons";

export function RegisterForm() {
  const { register } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await register(name, email, password);
      router.push(searchParams.get("redirect") || "/");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="auth-card-enter flex w-full max-w-sm flex-col gap-5 rounded-2xl border border-border bg-card p-8"
    >
      <FormError message={error} />
      <AuthInput
        id="name"
        label="Name"
        value={name}
        onChange={setName}
        autoComplete="name"
        icon={UserIcon}
      />
      <AuthInput
        id="email"
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        autoComplete="email"
        icon={MailIcon}
      />
      <AuthInput
        id="password"
        label="Password"
        type="password"
        value={password}
        onChange={setPassword}
        autoComplete="new-password"
        icon={LockIcon}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-150 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        {isSubmitting ? "Creating account..." : "Create account"}
        {!isSubmitting && <ArrowRightIcon className="h-4 w-4" />}
      </button>
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand hover:text-brand-80">
          Sign in
        </Link>
      </p>
    </form>
  );
}
