"use client";

// The weekly schedule grid: Mon–Sun columns, an 08:00–22:00 time window,
// click-to-edit class blocks, a highlight for today and a "now" line.
// Items arrive as props from the server; edits/deletes go through server actions.

import { useActionState, useEffect, useRef, useState } from "react";
import { deleteScheduleItem, updateScheduleItem } from "@/app/actions/schedule";
import {
  COLORS,
  DAYS,
  DAY_END_HOUR,
  DAY_END_MIN,
  DAY_START_HOUR,
  DAY_START_MIN,
  HOUR_HEIGHT_PX,
} from "@/lib/constants";
import { isoDayOfWeek, timeToMinutes } from "@/lib/time";
import { useClientNow } from "@/lib/useClientNow";
import { ACTION_IDLE, type ScheduleItem } from "@/lib/types";
import ScheduleFields from "./ScheduleFields";

const GRID_HEIGHT = (DAY_END_HOUR - DAY_START_HOUR) * HOUR_HEIGHT_PX;
const GRID_COLUMNS = "56px repeat(7, minmax(0, 1fr))";
const HOUR_LABELS = Array.from(
  { length: DAY_END_HOUR - DAY_START_HOUR },
  (_, i) => DAY_START_HOUR + i,
);

/** Minutes since midnight → pixels from the top of the grid. */
function y(minutes: number): number {
  return ((minutes - DAY_START_MIN) / 60) * HOUR_HEIGHT_PX;
}

export default function ScheduleBoard({ items }: { items: ScheduleItem[] }) {
  // "Now" comes from the browser clock (the server may be in another timezone)
  // and is null until the component has hydrated.
  const now = useClientNow();
  const today = now ? isoDayOfWeek(now) : null;
  const nowMinutes = now ? now.getHours() * 60 + now.getMinutes() : null;
  const [editing, setEditing] = useState<ScheduleItem | null>(null);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl backdrop-blur">
      <div className="overflow-x-auto">
        <div className="min-w-[860px]">
          {/* Day headers */}
          <div className="grid border-b border-slate-800" style={{ gridTemplateColumns: GRID_COLUMNS }}>
            <div />
            {DAYS.map((day) => (
              <div
                key={day.value}
                className={`py-3 text-center text-xs font-semibold uppercase tracking-wider ${
                  today === day.value ? "text-indigo-300" : "text-slate-500"
                }`}
              >
                {day.short}
                {today === day.value && (
                  <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-indigo-400 align-middle" />
                )}
              </div>
            ))}
          </div>

          {/* Time grid */}
          <div className="relative flex" style={{ height: GRID_HEIGHT }}>
            {/* Hour labels in the left gutter */}
            <div className="relative w-14 shrink-0">
              {HOUR_LABELS.map((hour) => (
                <span
                  key={hour}
                  className="absolute right-2.5 -translate-y-1/2 text-[10px] font-medium tabular-nums text-slate-600"
                  style={{ top: y(hour * 60) }}
                >
                  {String(hour).padStart(2, "0")}:00
                </span>
              ))}
            </div>

            {/* The seven day columns */}
            <div className="relative grid flex-1" style={{ gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}>
              {/* Hour lines */}
              {[...HOUR_LABELS, DAY_END_HOUR].map((hour) => (
                <div
                  key={hour}
                  className="pointer-events-none absolute inset-x-0 border-t border-slate-800/70"
                  style={{ top: y(hour * 60) }}
                />
              ))}

              {/* Soft tint on today's column */}
              {today !== null && (
                <div
                  className="pointer-events-none absolute inset-y-0 bg-indigo-500/[0.05]"
                  style={{ left: `calc((100% / 7) * ${today - 1})`, width: "calc(100% / 7)" }}
                />
              )}

              {/* Class blocks */}
              {items.map((item) => {
                const palette = COLORS[item.color] ?? COLORS.indigo;
                const start = timeToMinutes(item.start);
                const end = timeToMinutes(item.end);
                const duration = end - start;
                return (
                  <div
                    key={item.id}
                    className="group absolute p-[3px]"
                    style={{
                      left: `calc((100% / 7) * ${item.day - 1})`,
                      width: "calc(100% / 7)",
                      top: y(start),
                      height: Math.max(y(end) - y(start), 18),
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className={`block h-full w-full cursor-pointer overflow-hidden rounded-md border px-2 py-1 text-left shadow-md transition hover:brightness-110 ${palette.block}`}
                    >
                      <span className="block truncate text-[11px] font-semibold leading-tight text-white">
                        {item.title}
                      </span>
                      <span
                        className={`block truncate text-[10px] leading-tight text-white/80 ${duration < 50 ? "hidden" : ""}`}
                      >
                        {item.start}–{item.end}
                        {item.room ? ` · ${item.room}` : ""}
                      </span>
                    </button>
                    {/* Little × to delete, revealed on hover */}
                    <form action={deleteScheduleItem} className="absolute right-1.5 top-1.5">
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${item.title}`}
                        className="hidden h-4 w-4 items-center justify-center rounded-full bg-slate-950/60 text-[10px] leading-none text-white/90 hover:bg-slate-950 group-hover:flex"
                      >
                        ×
                      </button>
                    </form>
                  </div>
                );
              })}

              {/* Empty state */}
              {items.length === 0 && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <p className="max-w-xs text-center text-sm text-slate-500">
                    Your week is empty — add your first class with the form →
                  </p>
                </div>
              )}

              {/* Current-time marker */}
              {today !== null &&
                nowMinutes !== null &&
                nowMinutes >= DAY_START_MIN &&
                nowMinutes <= DAY_END_MIN && (
                  <div
                    className="pointer-events-none absolute z-10"
                    style={{
                      left: `calc((100% / 7) * ${today - 1})`,
                      width: "calc(100% / 7)",
                      top: y(nowMinutes),
                    }}
                  >
                    <div className="relative border-t-2 border-rose-400">
                      <span className="absolute -left-1 -top-[5px] h-2 w-2 rounded-full bg-rose-400" />
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>

      {editing && <EditDialog item={editing} onClose={() => setEditing(null)} />}
    </section>
  );
}

// Native <dialog> running the update server action.
// It unmounts when closed, so useActionState starts fresh every time.
function EditDialog({ item, onClose }: { item: ScheduleItem; onClose: () => void }) {
  const [state, formAction, pending] = useActionState(updateScheduleItem, ACTION_IDLE);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  // Close automatically once the save succeeds.
  useEffect(() => {
    if (state.status === "success") onClose();
  }, [state, onClose]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault(); // Esc pressed — close ourselves via React
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose(); // backdrop clicked
      }}
      className="m-auto max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl backdrop:bg-black/60"
    >
      <form action={formAction} className="w-80 space-y-3">
        <input type="hidden" name="id" value={item.id} />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Edit class
        </h2>

        <ScheduleFields idPrefix="edit" defaults={item} />

        {state.status === "error" && (
          <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
            {state.error}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-indigo-500 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
