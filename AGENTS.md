# AGENTS.md — React Todo Application

## 1. Project Overview

Build a modern, responsive, professional Todo Application using React.js.

The application should help users manage their daily tasks efficiently with an attractive user interface, smooth interactions, and a clean user experience.

The application must be fully functional, not just a static UI.

## 2. Technology Stack

- Frontend: React.js
- Language: JavaScript (ES6+)
- Styling: CSS3
- Build Tool: Vite
- Icons: Lucide React
- State Management: React Hooks (useState, useEffect)
- Storage: Browser LocalStorage
- Package Manager: npm

## 3. Core Features

### Task Management
- Add new tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed.
- Mark tasks as pending.
- Prevent empty task submissions.
- Display task creation dates.

### Task Categories
Allow users to organize tasks into categories:
- Personal
- Work
- Study
- Shopping
- Other

### Task Filtering
Provide filtering options:
- All Tasks
- Active Tasks
- Completed Tasks
- Today
- Upcoming

### Search Functionality
- Add a search bar.
- Search tasks by title.
- Update search results dynamically.

### Task Priority
Support three priority levels:
- High
- Medium
- Low

Use visually distinct indicators for each priority.

### Dashboard
Display:
- Total tasks
- Completed tasks
- Pending tasks
- Completion percentage

Update dashboard statistics automatically whenever tasks change.

### Data Persistence
- Save tasks in LocalStorage.
- Load saved tasks when the application starts.
- Preserve tasks after refreshing the browser.
- Handle empty or invalid LocalStorage data safely.

## 4. UI/UX Design Requirements

Create a clean, modern dashboard interface.

### Layout
- Sidebar navigation.
- Main task dashboard.
- Header with application name.
- Search bar.
- Add Task button.
- Task list section.
- Statistics cards.

### Design Style
- Modern SaaS dashboard design.
- Clean typography.
- Rounded cards.
- Subtle shadows.
- Consistent spacing.
- Professional color palette.
- Smooth hover effects.
- Responsive layout.

### Responsive Design
The application must work properly on:
- Desktop
- Laptop
- Tablet
- Mobile devices

## 5. Component Architecture

Create reusable React components.

Suggested structure:

```text
todo-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   ├── Dashboard.jsx
│   │   ├── StatsCard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   ├── SearchBar.jsx
│   │   └── FilterTabs.jsx
│   ├── hooks/
│   │   └── useTodos.js
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── index.html
└── AGENTS.md
```

## 6. Functional Requirements

1. Every button must perform its intended action.
2. Tasks must update immediately without refreshing.
3. Editing must preserve the original task ID.
4. Deleting a task must update dashboard statistics.
5. Completing a task must update its status.
6. Search and filters must work together.
7. LocalStorage must remain synchronized with task state.
8. Display helpful empty states when no tasks exist.
9. Show validation messages for invalid input.
10. Avoid unnecessary page reloads.

## 7. Code Quality

- Use functional React components.
- Use React Hooks appropriately.
- Follow clean code principles.
- Keep components small and reusable.
- Use meaningful variable and function names.
- Avoid unnecessary dependencies.
- Avoid duplicate code.
- Handle errors gracefully.
- Do not use hardcoded sample data as the only task source.

## 8. Development Instructions

Before implementation:

1. Inspect the existing project structure.
2. Check installed dependencies.
3. Create missing files and folders.
4. Install required packages.
5. Implement the application feature by feature.
6. Test every feature.
7. Fix all console errors.
8. Verify the production build.

Do not overwrite existing project files without checking their contents first.

## 9. Testing Requirements

Verify the following:

- Adding a task works.
- Editing a task works.
- Deleting a task works.
- Completing a task works.
- Filtering works.
- Searching works.
- Priority selection works.
- Categories work.
- Statistics update correctly.
- Tasks persist after browser refresh.
- Mobile responsiveness works.

## 10. Final Deliverables

Deliver a complete working React Todo Application.

Requirements:
- Fully functional frontend.
- Professional dashboard UI.
- Responsive design.
- Persistent task storage.
- Reusable component architecture.
- Clean and readable code.
- No broken buttons.
- No runtime errors.
- Successful production build.

## 11. Execution Commands

Initialize the project using:

```bash
npm create vite@latest todo-app -- --template react
cd todo-app
npm install
npm install lucide-react
npm run dev
```

Build the production application using:

```bash
npm run build
```

## IMPORTANT

Do not stop after creating the UI.

Implement all features completely, connect all components, test the application, and ensure the final project runs successfully.

Prioritize functionality, maintainability, responsive design, and professional user experience.