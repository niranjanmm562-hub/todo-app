# Daymark

A calm, modern task dashboard built with React. Daymark helps you plan your day, organize tasks by category and priority, and keep an eye on your progress — all saved locally in your browser.

> **Make today count.**

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Data & Persistence](#data--persistence)
- [Responsive Design](#responsive-design)
- [Testing Checklist](#testing-checklist)
- [Notes](#notes)

---

## Features

### Task management
- **Create** tasks with a title, category, priority, and optional due date.
- **Edit** any task — the original task ID and creation date are preserved.
- **Delete** tasks with a single click.
- **Complete / uncomplete** tasks using the round check button.
- **Validation** prevents empty titles and surfaces a helpful error message.
- **Creation dates** are shown on every task.

### Organization
- **Categories:** Personal, Work, Study, Shopping, Other.
- **Priorities:** High, Medium, Low — each with its own color-coded tag.
- **Due dates** (optional) power the *Due today* and *Upcoming* views.

### Filtering & search
- Sidebar views: **All tasks**, **In progress**, **Completed**, **Due today**, **Upcoming**.
- Category filters with live task counts.
- Live search by title, combined with whichever filter is active.
- Sensible sorting: unfinished tasks first, then by nearest due date.

### Dashboard
- Stat cards for **Total tasks**, **In progress**, and **Completed**.
- Live **completion percentage** in the sidebar week card.
- Counts in the sidebar update instantly as tasks change.
- Friendly empty states for both "no tasks" and "no search matches".

### Accounts (demo)
- Dedicated `/login` and `/signup` routes with client-side validation.
- Password visibility toggle, terms acceptance, and inline error/notice messages.
- **No backend:** auth is a demo flow. Use *Continue without an account* to return to the dashboard.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 8 |
| Language | JavaScript (ES6+) |
| Styling | Plain CSS3 (`index.css`, `App.css`, `AuthPage.css`) |
| State | React hooks (`useState`, `useEffect`, `useMemo`, `useRef`) |
| Storage | Browser `localStorage` |
| Linting | ESLint with React Hooks & React Refresh plugins |

No icon library or CSS framework is required — all icons are lightweight inline glyphs.

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or newer
- npm

### Install & run

```bash
cd todo
npm install
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`). Open it in your browser.

### Production build

```bash
npm run build
npm run preview
```

The optimized bundle is written to `dist/`.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module replacement. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Run ESLint across the project. |

---

## Project Structure

```text
todo/
├── public/
├── src/
│   ├── components/
│   │   ├── AuthPage.jsx      # Login / signup screen (demo flow)
│   │   ├── AuthPage.css
│   │   ├── StatsCard.jsx     # Dashboard statistic card
│   │   ├── TaskForm.jsx      # Modal form for creating & editing tasks
│   │   └── TaskItem.jsx      # Single task row
│   ├── hooks/
│   │   └── useTodos.js       # Task state + localStorage sync
│   ├── utils/
│   │   └── storage.js        # Safe load/save with data validation
│   ├── App.jsx               # Layout, filters, search, dashboard
│   ├── App.css               # Dashboard styles
│   ├── index.css             # Global styles and design tokens
│   └── main.jsx              # App entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## How It Works

1. `useTodos` initializes state from `loadTasks()`.
2. Every state change is written back to `localStorage` via an effect.
3. `App` derives visible tasks with `useMemo`, applying the active view filter, category filter, and search query together.
4. Dashboard statistics are computed from the full task list, so they always reflect the real totals rather than the filtered view.
5. Creating and editing share a single modal (`TaskForm`); editing passes the existing task in and preserves its `id` and `createdAt`.

### Task shape

```js
{
  id: "uuid",                 // crypto.randomUUID()
  title: "Prepare the proposal",
  category: "Work",           // Personal | Work | Study | Shopping | Other
  priority: "High",           // High | Medium | Low
  completed: false,
  dueDate: "2026-12-20",      // "YYYY-MM-DD" or ""
  createdAt: "2026-12-15T09:30:00.000Z"
}
```

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `⌘ K` / `Ctrl K` | Focus the task search bar |
| `Esc` | Close the task form modal |

---

## Data & Persistence

- Tasks are stored under the `daymark-tasks` key in `localStorage`.
- `loadTasks()` validates stored data before use:
  - ignores non-array or malformed JSON,
  - drops entries without a valid `id` or `title`,
  - falls back to safe defaults for unknown categories, priorities, and dates.
- `saveTasks()` fails silently if storage is unavailable (e.g. private browsing or quota limits), so the app never crashes.
- To reset everything, clear the `daymark-tasks` key from your browser's dev tools.

---

## Responsive Design

The layout adapts across desktop, laptop, tablet, and mobile:
- The sidebar becomes a compact navigation area on smaller screens.
- The stats grid and task toolbar reflow into stacked layouts.
- The auth page hides its decorative story panel on narrow viewports.
- Task rows keep their controls accessible with touch-friendly targets.

---

## Testing Checklist

- [ ] Add a task with each category and priority.
- [ ] Submit an empty title and confirm the validation message appears.
- [ ] Edit a task and verify its ID and creation date are unchanged.
- [ ] Complete and uncomplete a task; confirm stats update.
- [ ] Delete a task; confirm stats and sidebar counts update.
- [ ] Combine a filter with a search query.
- [ ] Try the *Due today* and *Upcoming* views with dated tasks.
- [ ] Refresh the page and confirm tasks persist.
- [ ] Corrupt the `daymark-tasks` value in dev tools and confirm the app still loads.
- [ ] Resize to mobile width and check navigation and the task form.
- [ ] Run `npm run build` and `npm run lint` without errors.

---

## Notes

- This is a **frontend-only** project. There is no server, database, or authentication service; sign-in and sign-up are UI demos that hand control back to the local workspace.
- Tasks live in the browser you use them in — they do not sync across devices or browsers.
- Icons are rendered as text glyphs to keep the bundle dependency-free; swapping in an icon library is straightforward if desired.

---

Made for the things that matter. · Daymark © 2026
