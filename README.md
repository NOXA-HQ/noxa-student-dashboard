# Noxa — student dashboard

A student productivity dashboard built as a **full-stack learning project**.

Right now it answers one question: *what does my week look like?*

## What's inside

- **Weekly schedule** — add, edit, colour-code and delete recurring classes on a
  Mon–Sun time grid, with today's column and the current time highlighted.
- **Accounts** — register and log in; every user only sees their own schedule.
  Passwords are hashed with scrypt, sessions are httpOnly cookies.

## Tech

| Layer     | Choice                                                     |
| --------- | ---------------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org) (App Router, server actions) |
| Language  | TypeScript                                                 |
| Styling   | Tailwind CSS v4                                            |
| Storage   | JSON file at `data/db.json` (gitignored)                   |

No external database, no auth library — everything is small and readable on
purpose, so each moving part can be studied and later swapped for something
more production-grade.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000, create an account, and start filling your week.
To wipe all local data (users + schedules), delete the `data/` folder.

## Project tour

```
src/
├─ app/
│  ├─ actions/         "use server" functions: auth + schedule CRUD
│  ├─ components/      client components (forms, calendar grid, edit dialog)
│  ├─ login/ · register/   auth screens
│  ├─ schedule/        the protected weekly view
│  ├─ layout.tsx       fonts + metadata
│  └─ page.tsx         redirects to /schedule or /login
└─ lib/
   ├─ types.ts         shared TypeScript types
   ├─ db.ts            JSON-file storage (queued + atomic writes)
   ├─ auth.ts          scrypt password hashing + cookie sessions
   ├─ constants.ts     days, hours and colours used by the grid
   └─ time.ts          "HH:MM" helpers
```

- **Reading data** happens in server components; `requireUser()` checks the
  session cookie and redirects to `/login` when nobody is signed in.
- **Writing data** happens in server actions called from plain `<form>`
  elements — there is no client-side fetch code anywhere.
- **Storage** is `lib/db.ts`: read the JSON file, mutate the array, write it
  back (atomically, one write at a time).

## Ideas for next steps

- Task / assignment tracker with due dates
- Grades & GPA overview
- Swap the JSON file for SQLite — `lib/db.ts` is the only file that changes
- Week navigation, one-off events vs. recurring ones
