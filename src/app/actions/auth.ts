"use server";

// Server actions for accounts: register, login, logout.
// They are plain async functions called from <form> elements — no API routes needed.

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { createSession, destroySession, hashPassword, verifyPassword } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";
import type { ActionState } from "@/lib/types";

const USERNAME_PATTERN = /^[a-zA-Z0-9_-]{3,24}$/;

export async function register(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!USERNAME_PATTERN.test(username)) {
    return { status: "error", error: "Usernames are 3–24 letters, numbers, dashes or underscores." };
  }
  if (password.length < 8) {
    return { status: "error", error: "Passwords need at least 8 characters." };
  }
  if (password !== confirm) {
    return { status: "error", error: "Those passwords don't match." };
  }

  const db = await readDb();
  if (db.users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return { status: "error", error: "That username is already taken." };
  }

  const user = {
    id: randomUUID(),
    username,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  await writeDb(db);

  await createSession(user.id);
  redirect("/schedule");
}

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const db = await readDb();
  const user = db.users.find((u) => u.username.toLowerCase() === username.toLowerCase());
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { status: "error", error: "Wrong username or password." };
  }

  await createSession(user.id);
  redirect("/schedule");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/login");
}
