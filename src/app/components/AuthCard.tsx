import type { ReactNode } from "react";
import Link from "next/link";

// Shared card + logo used by the login and register screens.
export default function AuthCard({
  subtitle,
  children,
}: {
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full max-w-sm">
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-sky-500 text-lg font-black text-slate-950 shadow-lg shadow-indigo-500/25">
          N
        </span>
        <span className="text-2xl font-bold tracking-tight">Noxa</span>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl backdrop-blur">
        <h1 className="mb-6 text-center text-lg font-semibold text-slate-300">{subtitle}</h1>
        {children}
      </div>
      <p className="mt-6 text-center text-xs text-slate-500">
        Part of the{" "}
        <Link
          href="https://github.com/NOXA-HQ/noxa-student-dashboard"
          className="underline hover:text-slate-400"
        >
          noxa-student-dashboard
        </Link>{" "}
        learning project
      </p>
    </div>
  );
}
