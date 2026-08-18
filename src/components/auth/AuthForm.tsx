"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signInAction, signUpAction, type AuthState } from "@/lib/actions/auth";
import PasswordInput from "./PasswordInput";

const initialState: AuthState = { error: null };

export default function AuthForm({
  mode,
  redirectTo,
  message,
}: {
  mode: "login" | "signup";
  redirectTo: string;
  message?: string;
}) {
  const [state, formAction, pending] = useActionState(
    mode === "login" ? signInAction : signUpAction,
    initialState
  );

  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-24">
      <h1 className="font-display text-4xl mb-2 text-center">
        {mode === "login" ? "Sign In" : "Create Account"}
      </h1>
      <p className="text-sm text-ink/60 mb-10 text-center">
        {mode === "login"
          ? "Access your orders, saved details and account."
          : "Create an account to check out and track your orders."}
      </p>

      {message && (
        <p className="mb-6 text-sm bg-blush-soft border border-blush px-4 py-3 text-ink/80">
          {message}
        </p>
      )}
      {state.error && (
        <p className="mb-6 text-sm bg-red-50 border border-red-200 text-red-700 px-4 py-3">
          {state.error}
        </p>
      )}

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="redirect" value={redirectTo} />

        {mode === "signup" && (
          <div>
            <label className="text-xs tracking-[0.15em] uppercase font-medium block mb-2">
              Full Name
            </label>
            <input
              name="fullName"
              type="text"
              autoComplete="name"
              className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink"
            />
          </div>
        )}

        <div>
          <label className="text-xs tracking-[0.15em] uppercase font-medium block mb-2">
            Email
          </label>
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink"
          />
        </div>

        <div>
          <label className="text-xs tracking-[0.15em] uppercase font-medium block mb-2">
            Password
          </label>
          <PasswordInput
            name="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            minLength={8}
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="w-full bg-ink text-cream py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors disabled:opacity-50"
        >
          {pending ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>

      <p className="text-sm text-ink/60 mt-8 text-center">
        {mode === "login" ? (
          <>
            New to OMAAKA?{" "}
            <Link
              href={`/signup?redirect=${encodeURIComponent(redirectTo)}`}
              className="text-ink underline underline-offset-4"
            >
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
              className="text-ink underline underline-offset-4"
            >
              Sign in
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
