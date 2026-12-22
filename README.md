<<<<<<< HEAD
# Sentinel – Digital Evidence Management System (DEMS)

A professional Digital Evidence Management System designed to support digital forensic investigations, evidence management, investigator assignments, and chain-of-custody tracking.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- React Router DOM
- Lucide React

**Backend (Separate Development)**
- Python
- Flask REST API
- Database (to be decided)

## Project Structure

```text
Digital-Evidence-Management-System/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── data/
│   │   └── styles/
│   ├── package.json
│   └── README.md
│
├── backend/
│   └── Backend development area
│
├── README.md
└── .gitignore
```

## Frontend Modules

1. **Login** – Mock authentication and login interface.
2. **Dashboard** – Investigation statistics and recent activities.
3. **Case Management** – Investigation case creation and management.
4. **Evidence Management** – Evidence upload, metadata and SHA-256 information.
5. **Chain of Custody** – Evidence collection, transfer, access and verification timeline.
6. **Investigators** – Investigator profiles, roles and availability.
7. **Reports** – Investigation reports and download interface.
8. **Settings** – User profile and application preferences.

## Backend Development Requirements

The backend developer is responsible for implementing:

- User authentication and authorization.
- Case management APIs.
- Evidence upload and secure storage.
- SHA-256 hash generation and integrity verification.
- Chain-of-custody event recording.
- Investigator management.
- Report generation and retrieval.
- User profile and settings APIs.
- Database integration.

## Development Responsibilities

| Responsibility | Assigned Work |
|---|---|
| Frontend Developer | React UI, components, navigation and frontend interactions |
| Backend Developer | Flask APIs, database, authentication and backend business logic |

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Integration Notes

- Frontend and backend are maintained separately.
- The frontend currently uses mock data and mock authentication.
- No Flask APIs or database connections are included in the frontend.
- Backend integration will be performed after the API contracts are finalized.
- Existing frontend functionality should be preserved during integration.

## Project Goal

To build a centralized digital evidence management platform that supports investigation workflows, evidence integrity, secure evidence handling and reliable chain-of-custody tracking.
=======
# Digital-evidence-management-system
A secure web-based platform for managing digital forensic evidence, investigation cases, and chain of custody records
>>>>>>> c9d3b0a1f6a1f152579273887c5cf3308ee942e9
