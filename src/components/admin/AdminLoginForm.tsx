"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signInAction, type AuthState } from "@/lib/actions/auth";
import PasswordInput from "@/components/auth/PasswordInput";

const initialState: AuthState = { error: null };

export default function AdminLoginForm({
  redirectTo,
  message,
}: {
  redirectTo: string;
  message?: string;
}) {
  const [state, formAction, pending] = useActionState(signInAction, initialState);

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <p className="font-display text-cream text-3xl tracking-[0.15em] text-center mb-1">
          OMAAKA
        </p>
        <p className="text-cream/50 text-xs tracking-[0.2em] uppercase text-center mb-10">
          Admin Portal
        </p>

        {message && (
          <p className="mb-6 text-sm bg-cream/10 border border-cream/20 text-cream px-4 py-3">
            {message}
          </p>
        )}
        {state.error && (
          <p className="mb-6 text-sm bg-red-950/40 border border-red-800 text-red-200 px-4 py-3">
            {state.error}
          </p>
        )}

        <form action={formAction} className="space-y-4">
          <input type="hidden" name="redirect" value={redirectTo} />
          <div>
            <label className="text-xs tracking-[0.15em] uppercase font-medium text-cream/70 block mb-2">
              Email
            </label>
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className="w-full bg-transparent border border-cream/30 text-cream px-4 py-3 text-sm focus:outline-none focus:border-cream"
            />
          </div>
          <div>
            <label className="text-xs tracking-[0.15em] uppercase font-medium text-cream/70 block mb-2">
              Password
            </label>
            <PasswordInput name="password" autoComplete="current-password" dark />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="w-full bg-cream text-ink py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-blush transition-colors disabled:opacity-50"
          >
            {pending ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <p className="text-xs text-cream/40 mt-8 text-center">
          Not an admin?{" "}
          <Link href="/" className="underline underline-offset-4">
            Return to the storefront
          </Link>
        </p>
      </div>
    </div>
  );
}
