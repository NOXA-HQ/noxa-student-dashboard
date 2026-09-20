"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, register } from "@/app/actions/auth";
import { ACTION_IDLE } from "@/lib/types";

const inputClasses =
  "w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30";

// One component for both auth screens — the mode picks the server action.
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [state, formAction, pending] = useActionState(
    isRegister ? register : login,
    ACTION_IDLE,
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="username" className="mb-1 block text-xs font-medium text-slate-400">
          Username
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          required
          minLength={3}
          maxLength={24}
          placeholder="e.g. sarah_k"
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-xs font-medium text-slate-400">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          required
          minLength={isRegister ? 8 : undefined}
          placeholder={isRegister ? "At least 8 characters" : "••••••••"}
          className={inputClasses}
        />
      </div>
      {isRegister && (
        <div>
          <label htmlFor="confirm" className="mb-1 block text-xs font-medium text-slate-400">
            Confirm password
          </label>
          <input
            id="confirm"
            name="confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="Same password again"
            className={inputClasses}
          />
        </div>
      )}

      {state.status === "error" && (
        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-indigo-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "One moment…" : isRegister ? "Create account" : "Log in"}
      </button>

      <p className="text-center text-sm text-slate-400">
        {isRegister ? (
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-indigo-400 hover:text-indigo-300">
              Log in
            </Link>
          </>
        ) : (
          <>
            New to Noxa?{" "}
            <Link href="/register" className="font-medium text-indigo-400 hover:text-indigo-300">
              Create an account
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
