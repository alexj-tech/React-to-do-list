# React Todo App

![CI](https://github.com/alexj-tech/React-to-do-list/actions/workflows/ci.yml/badge.svg)

A task manager built with **React 18**, **React Router**, **react-hook-form + Yup** and **Tailwind CSS / daisyUI**.
Each user registers, logs in and gets their own task list that is saved between visits.

**Live demo:** https://alexj-tech.github.io/React-to-do-list/

## Features

- **Register and login** with form validation (required fields, valid email, 8+ character password, matching confirm password)
- **Protected dashboard**: pages need a logged-in user, otherwise you are sent to the login page
- **Tasks**: add with priority and due date, mark as done, edit inline (Enter to save, Esc to cancel), delete
- **Filter and search**: All / Active / Done tabs with counts, live search, "clear completed"
- **Smart order**: open tasks first, then by due date, then by priority; overdue tasks shown in red
- **Saved per user** in the browser, so two accounts on the same computer never see each other's tasks
- **Passwords are hashed** (SHA-256) before they are stored, never kept as plain text
- **17 automated tests** (Vitest + Testing Library), including a full journey: register → log in → add → complete → filter → search → delete
- **CI/CD**: every push runs lint, tests and build, then deploys to GitHub Pages

## Project structure

```
src/
├── App.jsx                 # routes (login, register, protected dashboard)
├── context/AuthContext.jsx # who is logged in, login / register / logout
├── hooks/useTodos.js       # todo state with useReducer, saved to localStorage
├── lib/
│   ├── todoReducer.js      # add / toggle / edit / delete / clear (pure function)
│   ├── filters.js          # filter, search, sort, overdue, counts
│   ├── auth.js             # account storage and password hashing
│   └── storage.js          # safe localStorage helpers
├── components/             # forms, navigation, table, toolbar, ProtectedRoute
└── pages/                  # Login, Register, Dashboard
```

The logic (reducer, filters, auth) is kept in plain functions outside the components,
so it can be tested without rendering anything.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # run all tests
npm run build    # production build in dist/
```

## Design notes

- **Why localStorage instead of a server?** The app is fully static, so it can be hosted for free on GitHub Pages
  and anyone can try it. All storage goes through `lib/auth.js` and `hooks/useTodos.js`, so swapping in a REST API
  later only changes those two files.
- **Not production auth.** Hashing in the browser keeps passwords out of plain text, but real authentication must
  happen on a server (with salted hashing such as bcrypt and secure sessions).
- **HashRouter** is used so page refreshes work on GitHub Pages without server rewrite rules.

## Tech stack

React 18 · React Router 6 · react-hook-form · Yup · Tailwind CSS · daisyUI · Vite · Vitest · Testing Library · ESLint · GitHub Actions · GitHub Pages
