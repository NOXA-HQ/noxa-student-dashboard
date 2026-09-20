"use client";

import { useActionState } from "react";
import { createScheduleItem } from "@/app/actions/schedule";
import { isoDayOfWeek } from "@/lib/time";
import { useClientNow } from "@/lib/useClientNow";
import { ACTION_IDLE } from "@/lib/types";
import ScheduleFields from "./ScheduleFields";

// Sidebar form for adding a class to the weekly schedule.
export default function AddClassForm() {
  const [state, formAction, pending] = useActionState(createScheduleItem, ACTION_IDLE);

  // The server doesn't know the visitor's timezone, so "today" is filled in
  // from the browser clock once this component has mounted.
  const now = useClientNow();
  const today = now ? isoDayOfWeek(now) : null;

  return (
    <aside className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl backdrop-blur lg:sticky lg:top-24">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
        Add a class
      </h2>
      <p className="mt-1 text-xs text-slate-500">Your schedule repeats weekly.</p>

      {/* Remount once we know "today", so the day picker starts on the right day */}
      <form key={today ?? "prerender"} action={formAction} className="mt-4 space-y-3">
        <ScheduleFields idPrefix="add" defaults={{ day: today ?? 1 }} />

        {state.status === "error" && (
          <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
            {state.error}
          </p>
        )}
        {state.status === "success" && (
          <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
            Added to your week ✓
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-indigo-500 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Adding…" : "Add to my week"}
        </button>
      </form>
    </aside>
  );
}
