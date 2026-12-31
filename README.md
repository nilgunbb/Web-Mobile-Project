# FoodRescue

Initial team setup with the instructor's fixed backend configured for FoodRescue and React Router placeholder pages. Node.js 24 is required.

Run these in separate PowerShell terminals from the project root.

```powershell
cd backend
npm ci
Copy-Item .env.example .env
npm start
```

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. Use the template copy step only on first setup. Keep local data and .env out of Git. See backend/README.md for API details.

Part 1 covers discovery, user profiles and dashboard. Part 2 owns listing pages. Part 3 owns reservations, orders and favourites. See frontend/src/App.jsx for routes. Use feature branches and have a teammate review and merge each pull request.
