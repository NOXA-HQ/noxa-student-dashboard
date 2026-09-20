"use server";

// Server actions for the weekly schedule: create, update, delete.
// Every action re-checks the session and only ever touches the logged-in
// user's own items.

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { COLORS, DEFAULT_COLOR, DAY_END_MIN, DAY_START_MIN } from "@/lib/constants";
import { readDb, writeDb } from "@/lib/db";
import { isValidTime, timeToMinutes } from "@/lib/time";
import type { ActionState, ColorKey, ScheduleItem } from "@/lib/types";

type ItemFields = Pick<ScheduleItem, "title" | "day" | "start" | "end" | "room" | "color">;

// Read + validate the shared form fields, used by both create and update.
function readFields(
  formData: FormData,
): { ok: true; fields: ItemFields } | { ok: false; error: string } {
  const title = String(formData.get("title") ?? "").trim();
  const room = String(formData.get("room") ?? "").trim();
  const day = Number(formData.get("day"));
  const start = String(formData.get("start") ?? "");
  const end = String(formData.get("end") ?? "");
  const color = String(formData.get("color") ?? DEFAULT_COLOR) as ColorKey;

  if (title.length === 0 || title.length > 80) {
    return { ok: false, error: "Give your class a name (up to 80 characters)." };
  }
  if (!Number.isInteger(day) || day < 1 || day > 7) {
    return { ok: false, error: "Pick a day of the week." };
  }
  if (!isValidTime(start) || !isValidTime(end)) {
    return { ok: false, error: "Times need to look like 09:30." };
  }
  if (timeToMinutes(start) >= timeToMinutes(end)) {
    return { ok: false, error: "The end time has to be after the start time." };
  }
  if (timeToMinutes(start) < DAY_START_MIN || timeToMinutes(end) > DAY_END_MIN) {
    return { ok: false, error: "Keep times between 08:00 and 22:00." };
  }
  if (room.length > 40) {
    return { ok: false, error: "Room names are limited to 40 characters." };
  }
  if (!(color in COLORS)) {
    return { ok: false, error: "Pick one of the available colours." };
  }

  return { ok: true, fields: { title, room, day, start, end, color } };
}

export async function createScheduleItem(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const parsed = readFields(formData);
  if (!parsed.ok) return { status: "error", error: parsed.error };

  const db = await readDb();
  db.scheduleItems.push({ id: randomUUID(), userId: user.id, ...parsed.fields });
  await writeDb(db);

  revalidatePath("/schedule");
  return { status: "success" };
}

export async function updateScheduleItem(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const parsed = readFields(formData);
  if (!parsed.ok) return { status: "error", error: parsed.error };

  const db = await readDb();
  const item = db.scheduleItems.find((i) => i.id === id && i.userId === user.id);
  if (!item) {
    return { status: "error", error: "That entry is no longer on your schedule." };
  }

  Object.assign(item, parsed.fields);
  await writeDb(db);

  revalidatePath("/schedule");
  return { status: "success" };
}

export async function deleteScheduleItem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");

  const db = await readDb();
  db.scheduleItems = db.scheduleItems.filter((i) => !(i.id === id && i.userId === user.id));
  await writeDb(db);

  revalidatePath("/schedule");
}
