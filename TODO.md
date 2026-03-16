# TODO.md - Controle de Produção Setup Plan

## Status: In Progress ✅

### 1. Backend completion ✅
   - Create backend/.env ✅
   - Create backend/server.js ✅
   - Run `cd backend && npx prisma migrate dev --name init` ✅ (Migration 20260316180240_init applied, DB synced)
   - Run `cd backend && npx prisma generate` ✅ (Client generated to ./generated/prisma)
   - Backend server [RUNNING] (restart after generate to fix Prisma error)

### 2. Frontend setup [PENDING]
   - Run `cd frontend && npx create-next-app@latest . --typescript --tailwind --app --no-src-dir`
   - Install deps: `cd frontend && npm install axios chart.js react-chartjs-2 bootstrap react-bootstrap`
   - Create frontend/.env.local
   - Create frontend/lib/api.ts

### 3. Testing [PENDING]
   - Backend: `cd backend && npm run dev`
   - Frontend: `cd frontend && npm run dev`

### 4. Git commit [PENDING]
   - `git add . && git commit -m "Initial setup: backend and frontend structure" && git push origin main`

Updated as steps complete.
