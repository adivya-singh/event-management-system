# Event Management System

A college capstone project for managing events and participant bookings. The project has an ASP.NET Core Web API backend and a React frontend built with Vite.

## Project structure

- `backend/` — ASP.NET Core Web API targeting .NET 10
- `frontend/` — React + Vite application
- `PROJECT_PLAN.md` — planned implementation phases and remaining features

## Prerequisites

- .NET 10 SDK
- Node.js and npm

## Run locally

Open two terminals from the project root.

Terminal 1 — start the API:

```powershell
cd backend
dotnet run
```

The API listens at `http://localhost:5075`. Its starter health endpoint is `http://localhost:5075/api/health`.

Terminal 2 — install frontend dependencies and start Vite:

```powershell
cd frontend
npm ci
npm run dev
```

Open the frontend at `http://localhost:5173`.

## Current scope

The frontend and API are starter projects. Authentication, database persistence, event workflows, bookings, dashboards, and reports are planned work. See `PROJECT_PLAN.md` for the phases.

Keep credentials and connection strings out of committed files. Use .NET User Secrets or environment variables for local secrets; `.gitignore` excludes common local secret files and generated build output.
