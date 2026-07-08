# Kanban Board

A drag-and-drop task board built with React — organize work across To Do, In Progress, and Done columns, with tasks that persist locally in the browser.

## Features

- **Drag-and-drop task management** — move tasks between columns or reorder them within a column, powered by [dnd-kit](https://dndkit.com/)
- **Create, edit, and delete tasks** via a modal form with title, description, priority, and status fields
- **Priority levels** (low / medium / high) with color-coded badges
- **Persistent state** — tasks are saved to `localStorage` via a custom `useLocalStorage` hook, so the board survives page refreshes
- **Responsive layout** — columns stack vertically on small screens and lay out side-by-side on larger ones

## Tech Stack

- **React 19** — component architecture and hooks (`useState`, `useEffect`)
- **Vite** — dev server and build tooling
- **Tailwind CSS 4** — utility-first styling
- **dnd-kit** (`core`, `sortable`, `utilities`) — accessible drag-and-drop and sortable lists
- **ESLint** — code linting

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL in your browser to view the app.

### Other scripts

```bash
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint       # run ESLint
```

## Project Structure

```
src/
├── components/
│   ├── Board.jsx       # drag-and-drop context, column layout, reorder/move logic
│   ├── Column.jsx      # droppable column with task list
│   ├── TaskCard.jsx    # draggable/sortable task card
│   └── TaskModal.jsx   # create/edit task form
├── data/
│   └── initialTasks.js # seed data for first load
├── hooks/
│   └── useLocalStorage.js # syncs state with localStorage
├── App.jsx              # top-level state and layout
└── main.jsx              # app entry point
```
