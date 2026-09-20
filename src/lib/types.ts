// Shared types for the whole app.

export type ColorKey = "indigo" | "sky" | "emerald" | "amber" | "rose" | "violet";

export type User = {
  id: string;
  username: string;
  passwordHash: string;
  createdAt: string; // ISO date string
};

export type Session = {
  token: string;
  userId: string;
  expiresAt: string; // ISO date string
};

export type ScheduleItem = {
  id: string;
  userId: string;
  title: string;
  day: number; // 1 = Monday … 7 = Sunday
  start: string; // "HH:MM" (24h)
  end: string; // "HH:MM" (24h)
  room: string;
  color: ColorKey;
};

// The whole on-disk "database" (data/db.json).
export type Db = {
  users: User[];
  sessions: Session[];
  scheduleItems: ScheduleItem[];
};

// What server actions hand back to the forms that called them,
// used with React's useActionState hook.
export type ActionState = {
  status: "idle" | "error" | "success";
  error?: string;
};

export const ACTION_IDLE: ActionState = { status: "idle" };
