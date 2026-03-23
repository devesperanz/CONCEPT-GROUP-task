# Task Feedback Web

A simple task management web app I built to practice working with Next.js, Tailwind CSS, and shadcn/ui. Nothing too fancy — just a clean interface where you can see your tasks, search through them, and filter by status.

## What it does

- Fetches tasks from a public API (JSONPlaceholder) on load
- Shows a quick summary at the top — total, completed, and pending counts
- Search tasks by title in real time
- Filter between All, Pending, and Completed
- Click the checkbox to mark a task as done (or undo it)
- Skeleton loading state while tasks are fetching
- Handles errors gracefully if the fetch fails

## Tech stack

- **Next.js 16** — app router, client components
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** — Input, Select, Checkbox components
- **Lucide React** — icons

## Getting started

Clone the repo and install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you're good to go.

## Project structure

```
app/
  page.tsx       # Main task list page
  layout.tsx     # Root layout
  globals.css    # Global styles + Tailwind theme tokens
components/
  ui/            # shadcn components (input, select, checkbox, etc.)
lib/
  utils.ts       # Utility helpers
```

## Notes

Tasks are pulled from [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos) — a free fake REST API, so no backend setup needed. Checking/unchecking tasks is local state only and won't persist on refresh. That's intentional for now since this is more of a frontend UI exercise.
