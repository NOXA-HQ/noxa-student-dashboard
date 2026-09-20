import type { Metadata } from "next";
import { logout } from "@/app/actions/auth";
import AddClassForm from "@/app/components/AddClassForm";
import ScheduleBoard from "@/app/components/ScheduleBoard";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { timeToMinutes } from "@/lib/time";

export const metadata: Metadata = { title: "My week" };

// The protected weekly view: requires a session, loads the user's items,
// and renders the board + the "add a class" sidebar.
export default async function SchedulePage() {
  const user = await requireUser();
  const db = await readDb();

  const items = db.scheduleItems
    .filter((item) => item.userId === user.id)
    .sort((a, b) => a.day - b.day || timeToMinutes(a.start) - timeToMinutes(b.start));

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400 to-sky-500 text-sm font-black text-slate-950">
              N
            </span>
            <span className="text-lg font-bold tracking-tight">Noxa</span>
            <span className="text-slate-700">/</span>
            <span className="text-sm font-medium text-slate-400">My week</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-400 sm:block">
              Hi, <span className="font-semibold text-slate-200">{user.username}</span>
            </span>
            <form action={logout}>
              <button
                type="submit"
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 items-start gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-6">
        <ScheduleBoard items={items} />
        <AddClassForm />
      </main>

      <footer className="border-t border-slate-800/60 py-4 text-center text-xs text-slate-600">
        Noxa · a full-stack learning project — Next.js, server actions, JSON storage
      </footer>
    </div>
  );
}
