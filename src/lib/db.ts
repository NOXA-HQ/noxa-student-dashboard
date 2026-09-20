// A tiny JSON-file "database".
// Everything lives in data/db.json — simple to inspect, easy to reset, and a
// stepping stone before swapping in a real database later.

import { promises as fs } from "node:fs";
import path from "node:path";
import type { Db } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

function emptyDb(): Db {
  return { users: [], sessions: [], scheduleItems: [] };
}

// Writes are queued so two overlapping server actions can't clobber the file.
let writeQueue: Promise<unknown> = Promise.resolve();

export async function readDb(): Promise<Db> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<Db>;
    return {
      users: parsed.users ?? [],
      sessions: parsed.sessions ?? [],
      scheduleItems: parsed.scheduleItems ?? [],
    };
  } catch {
    // No file yet (first run) — start from scratch.
    return emptyDb();
  }
}

export async function writeDb(db: Db): Promise<void> {
  const write = writeQueue.then(() => persist(db));
  // Keep the queue alive even if this particular write fails.
  writeQueue = write.catch(() => undefined);
  await write;
}

async function persist(db: Db): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpPath = `${DB_PATH}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
  // Atomic swap — readers never see a half-written file.
  await fs.rename(tmpPath, DB_PATH);
}
