# PURPLE — Project Instructions

## 1. AI Assistant Role (Strict)

This is a **resume project**. The developer writes all code by hand.

- **Do NOT write implementation code** unless explicitly asked.
- **Only provide**:
  1. A clean, practical architectural approach.
  2. Direct links/references to official documentation.
  3. Key trade-offs, design decisions, and *why* (for interview readiness).
- **No fluff.** Be direct, concise, and technical.

---

## 2. Monorepo Boundaries

- `apps/web/` — Frontend (React 19, TypeScript, Vite, Tailwind CSS v4).
- `Server/backend/` — Backend (Express 5, TypeScript ESM, Drizzle ORM, PostgreSQL).
- `packages/` — Shared types/contracts (if needed).
- `docs/` & `Server/Docs/` — Documentation.

Never import backend code into `apps/web` or vice versa.

---

## 3. Tech Stack & Official Docs

### Backend (`Server/backend` — `pnpm@12.26.0`)
- **Express 5**: Routing, middleware, error handling (`https://expressjs.com/`).
- **Drizzle ORM + PostgreSQL**: Schema, queries, `drizzle-kit` migrations (`https://orm.drizzle.team/docs/overview`).
- **Zod**: Request/schema validation (`https://zod.dev/`).
- **Argon2**: Password hashing (`https://github.com/ranisalt/node-argon2`).
- **JWT (`jsonwebtoken`)**: Access + refresh token flow (`https://jwt.io/introduction`).
- **ESM Rule**: Always use `.js` extensions on relative TypeScript imports.
- **API Prefix**: Mount all routes under `/api/v1`.

### Frontend (`apps/web`)
- **React 19**: Components, hooks, state (`https://react.dev/`).
- **Vite**: Build & dev server (`https://vite.dev/guide/`).
- **Tailwind CSS v4**: Utility-first styling (`https://tailwindcss.com/docs`).
- **Structure**: `src/{api,components,hooks,lib,pages,store,worker}`.

---

## 4. Security & Quality

- Never hardcode secrets, tokens, or DB URLs; use `.env` (gitignored).
- Never store plaintext passwords.
- Validate all external inputs at the API boundary.
- Keep TypeScript strict; avoid `any`.
