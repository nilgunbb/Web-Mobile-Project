# FoodRescue · Part 1

A local Web & Mobile I project for Baku. Requires Node.js 24 LTS and npm. Open the folder containing backend and frontend in VS Code.

## Run on Windows

In a PowerShell terminal, run the following once to install and configure the instructor's backend.

```powershell
cd backend
npm ci
Copy-Item .env.example .env
npm start
```

On macOS or Linux use `cp .env.example .env` for the copy step. Keep the server running. The template selects food-rescue. Check http://127.0.0.1:3001/api/meta if another scenario appears. A shell SCENARIO value overrides the file.

Open a second terminal at the project root.

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. Later you only need npm start in backend and npm run dev in frontend. Port 5173 must be free. The instructor's API accepts that port. For sample data with fresh dates, stop the server and run npm run reset in backend, then restart. Reset discards local edits.

## Try it

- Discover searches titles and descriptions. Choose filters, sorting and order, then press Search. Try vegetarian and a minimum discount of 5. Reset clears everything. Category pictures are illustrative emoji.
- Choose an account in the header. usr-026 has multiple pages of transactions, usr-001 runs a business and usr-029 starts with no orders. Profiles can be edited under Profile. Community links open read-only public views.
- Dashboard shows pending requests, pickup times in Baku and sortable history. Statistics count only completed orders. Monetary values stay in qəpik until display.
- The supplied seed grants businesses both roles. The UI uses provider as Business and consumer-only as Customer for the separate FoodRescue experience. API data and permissions are unchanged. Account selection is simulated locally.

## Where to start reading

1. frontend/src/main.jsx mounts the router and user provider. App.jsx maps URLs to pages. The selected user ID is a React key so changing accounts clears the previous page state.
2. context/UserContext.jsx fetches the user directory, remembers the selected ID and exposes useUser(). Call it inside a component to get currentUser, business, users or switchUser.
3. api/client.js wraps fetch. For example, request('/transactions', currentUser.id) supplies X-User-Id. getAll follows hasNextPage. hooks/useApi.js handles loading, errors, retries and ignoring stale responses.
4. pages/HomePage.jsx receives the controlled form from components/Filters.jsx. The backend combines filters before pagination. All displayed prices are AZN.
5. pages/ProfilePage.jsx sends changes with PATCH /users/me. pages/DashboardPage.jsx requests the current role's transactions. utils/statistics.js calculates totals.
6. styles.css contains shared styles. React and React DOM render the interface, React Router DOM handles pages, and Vite with the React plugin runs and builds the frontend.

## Team handoff

Part 2 owns FoodDetailsPage, MyListingsPage and ListingFormPage. Part 3 owns ReservationPage, OrdersPage, OrderDetailsPage and FavouritesPage. These are placeholder files under frontend/src/pages. See App.jsx for their routes. Food titles and dashboard order links lead to placeholders until those pages are implemented. Messaging and all other bonuses are omitted.

The backend is the instructor's wm1-2026-fall-final-project-backend-fixed package. Only the scenario in .env.example changed. Swagger is at http://127.0.0.1:3001/api-docs/. Local data, .env, node_modules and dist stay outside Git.

## Git and checks

This folder contains completed Part 1 work. Use a feature branch and a peer-reviewed pull request for the features. Only initial setup may go directly to main. Do not approve or merge your own PR. Review AI_USAGE.md and record your own verification and contributions. Each member should test locally and keep the team reports current.

Run npm test in backend and npm run build in frontend. See TESTING.md for the checks performed.
