# Parking Slot Manager (PSM)

This is a minimal React + TypeScript app (Vite) implementing the Parking Slot Manager described in `specs.md`.

## Features

- Parking slot list with availability status
- Park vehicle page (validates available slots, generates parking ticket)
- Ticket list with active and closed tickets
- Real-time parking duration tracking
- Vehicle exit functionality to free up slots

## Run locally

```bash
npm install
npm run dev
```

The development server will open at `http://localhost:5173`

## Routes

- `/slots` — Slot List
- `/tickets/new` — Park Vehicle
- `/tickets` — Ticket List

## Notes

- State is persisted via `localStorage` for slots and tickets.
- No backend; everything is in-browser and follows the rules in `specs.md`.
- Pre-populated with 10 parking slots on first run.
- Functional components only (React hooks for state management).
- Full TypeScript support with strict type checking.
