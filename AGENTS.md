# Global Balbatika Montessori

No root `package.json` or workspace tooling: `admin/`, `balbatika-frontend/`, and `balbatika-server/` are independent npm projects with separate lockfiles. Run all npm commands inside the package directory.

## Commands
- `admin`, `balbatika-frontend`: `npm install`, `npm run dev`, `npm run build`, `npm run lint` (`eslint`). Both default to port 3000; use `npm run dev -- -p 3001` when running both.
- `balbatika-server`: `npm install`, `npm run dev` (`tsx watch src/server.ts`), `npm run build` (`tsc` -> `dist/`), `npm start` (`node dist/server.js`), `npm run typecheck` (`tsc --noEmit`), `npm run seed:admin`.
- No test suites, CI workflows, or root scripts. `balbatika-server/node_modules` can lag `package-lock.json` (e.g. `bcrypt`/`jsonwebtoken` missing); run `npm install` there before dev/typecheck.

## Server setup and wiring
- `balbatika-server/.env` is required (template: `.env.example`): `src/config/env.ts` throws on import if `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, or `MONGO_DB_URI` is missing, so every server command needs it. Default `PORT` is 5000 (local `.env` uses 4000). `npm run seed:admin` also needs `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, which `.env.example` omits.
- Entry `src/server.ts` -> `src/app.ts`: CORS allows only `CLIENT_SITE_ORIGIN` with credentials, `GET /` is the health check, and auth is mounted at `POST /api/admin/auth/login`. No frontend-to-server API calls exist yet.
- ESM `nodenext`: relative imports in `.ts` files require `.js` extensions.
- `authenticateAdmin` (`src/middlewares/auth.middleware.ts`) expects `Authorization: Bearer <token>` and sets `req.adminId` (declared in `src/type/express.d.ts`); it is not attached to any route yet.
- `Admin.password` and `Admin.refreshToken` are `select: false`; `adminLogin` explicitly calls `.select("+password")`.
- Misspelled paths are intentional/existing: `src/util/app.errow.ts`, `src/noitce/model/admin.notice.ts`.

## Next.js apps
- Both use Next 16.5.3, React 19.3.1, and Tailwind 4 via `@tailwindcss/turbopack` in `next.config.ts`, with `cacheComponents` and `partialPrefetching` enabled.
- Each app has its own `AGENTS.md` auto-written/re-added by `next dev` (do not delete): read `node_modules/next/dist/docs/` before writing Next code. `admin/AGENTS.md` also contains the `experimental.agentFeedback` workflow enabled only in `admin/next.config.ts`.
