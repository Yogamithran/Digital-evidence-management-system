# Sentinel — Digital Evidence Management System

A frontend-only DEMS demo built with React, Vite, JavaScript, React Router, and Lucide React. All displayed records are sample data and all interactions run locally in the browser. There are no backend APIs, database connections, or real authentication.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

1. Change into the `frontend` folder: `cd frontend` from the project root.
2. Install dependencies: `npm.cmd install` (PowerShell) or `npm install` (Command Prompt).
3. Start Vite: `npm.cmd run dev` (PowerShell) or `npm run dev` (Command Prompt).
4. Open the local URL printed by Vite (typically `http://localhost:5173`).

Use any non-empty email and password on the login screen. Demo login state is stored in browser local storage. Sign out from the profile menu.

## Production build

- From `frontend/`, `npm.cmd run build` creates the production bundle in `frontend/dist/` (PowerShell; use `npm run build` in Command Prompt).
- From `frontend/`, `npm.cmd run preview` serves that bundle locally for review (PowerShell; use `npm run preview` in Command Prompt).

## Frontend demo behavior

- Cases, search, status/priority filters, and case creation use React state.
- Evidence uploads add browser-selected filenames and sample metadata to the local view; file bytes are not sent or persisted. Hash values are illustrative and are not calculated against uploaded file bytes.
- Custody filters, investigator directory, notification popover, settings toggles, and profile fields are frontend-only.
- Report buttons download local CSV exports generated in the browser.
- Authentication is mock-only and is not suitable for production use.

## Backend integration boundary

The application currently uses sample data in `src/data/mockData.js` and browser-side state. Replace that data/state layer with calls to the future Flask REST API when it becomes available. Do not treat this demo as evidence storage, a cryptographic verification service, an audit-log authority, or an authentication system.
