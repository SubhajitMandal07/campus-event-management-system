# Campus Event Management System

React 18 + Vite + Tailwind CSS v4 + React Router v6. Data is stored in `localStorage`.

## Features
- Home, Student Dashboard, All Events (search + category/date filters), Event Details
- Event registration with validation, duplicate and capacity checks
- My Registrations (look up by email, cancel)
- Admin Dashboard with add / edit / delete (switch role with the dropdown in the navbar)
- Lazy loading: every page is loaded with `React.lazy()` + `Suspense` (see `src/App.jsx`)
- Responsive layout with a mobile menu

## Run locally
```bash
npm install
npm run dev
```

## Deploy
1. Push to GitHub: `git init && git add . && git commit -m "Campus events app" && git remote add origin <repo-url> && git push -u origin main`
2. On vercel.com choose **Add New > Project**, import the repo (Vite is auto-detected), and click **Deploy**.
`vercel.json` makes client-side routes work on refresh.
