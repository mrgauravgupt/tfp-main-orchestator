# Audit Coverage and Limitations Report

## Directories & Modules Inspected
- **Root Orchestrator:** `README.md`, `RULES.md`, `AGENTS.md`, `docs/README.md`, `docs/reviews/2026-09-08-deep-architecture-audit-and-implementation-plan.md`, `contracts/ai-outbox.schema.json`, `scripts/contracts/validate-ai-outbox-contract.test.mjs`, `.github/workflows/`.
- **`tfpphotographers/`:**
  - `apps/api/src/`: `server.ts`, `worker.ts`, `application/runtime-services.ts`, `plugins/*` (`error-boundary.ts`, `health.ts`, `http-security.ts`, `session-security.ts`, `rate-limit.ts`), `background/*`, `modules/auth/*`, `modules/moderation/*`, `modules/media/*`, `modules/message/*`, `modules/quick-request/*`, `modules/opportunity/*`, `modules/event/*`, `modules/contest/*`, `modules/user/*`, `modules/admin/*`, `modules/legal/*`, `modules/translation/*`.
  - `apps/web/src/`: `middleware.ts`, `utils/api-fetch.ts`, `components/*` (modals, cards, galleries), `pages/*` (detail pages, quick-requests), `scripts/admin/*`, `styles/*`.
  - `apps/mobile/src/`: `presentation/screens/*`, `infrastructure/api/*`, `presentation/testing/*`.
  - `apps/edge-media/src/`: `config.ts`, `index.ts`, `upload.ts`, `media-cache.ts`.
  - `packages/`: `config`, `shared`, `database`, `storage`, `email`, `i18n`, `moderation`, `uploads`.
  - `scripts/architecture/`: `enforce-boundaries.mjs`, `verify-shared-runtime-exports.mjs`.
- **`tfp-ai-interface/`:** `pyproject.toml`, `src/tfp_ai_interface/api.py`, `settings.py`, `worker_service.py`, `worker_adapters.py`, `image.py`, `tests/test_image_request_budget.py`.
- **`tfp-collage-service/`:** `package.json`, `src/config.ts`, `databaseTarget.ts`, `services/imageProcessingWorker.ts`, `tests/server.test.ts`.
- **`tfp-inhouse-moderation/`:** `app/` directory structure and static scan.
- **`tfp-moderation-service/`:** Git status and file inventory (confirmed historical checkout).

## Commands & Checks Executed
1. `node --test scripts/contracts/validate-ai-outbox-contract.test.mjs` — **PASS (3/3)**
2. `tfpphotographers`: `enforce-boundaries.mjs` + `import-graph.test.mjs` + `http-persistence-boundary.test.mjs` — **PASS (47/47)**
3. `tfpphotographers`: `eslint --max-warnings=0 --ext .js,.cjs,.mjs,.ts apps packages scripts` — **PASS (0 errors/warnings)**
4. `tfpphotographers`: `pnpm -r typecheck` (12/12 workspace projects) — **PASS (0 errors)**
5. `tfpphotographers`: `design-token-audit.mjs`, `mobile-design-token-audit.mjs`, `inline-assets-audit.mjs` — **PASS**
6. `tfpphotographers`: `verify-shared-runtime-exports.mjs` — **FAIL** (`FIND-003`)
7. `tfpphotographers`: `pnpm --filter config test` (128/128), `i18n test` (145/145), `email test` (29/29) — **PASS**
8. `tfpphotographers`: `pnpm --filter web test` — **FAIL** (1016/1018 passed, 2 failed; `FIND-006`)
9. `tfpphotographers`: `pnpm --filter mobile test` — **FAIL** (811/812 passed, 1 failed; `FIND-004`)
10. `tfpphotographers`: `pnpm --filter storage test` — **FAIL** (60/63 passed, 3 failed; `FIND-008`)
11. `tfp-ai-interface`: `uv run ruff check src tests` (**PASS**), `uv run pytest -q` (**FAIL**: 183 passed, 6 failed, 13 skipped; `FIND-005`)
12. `tfp-collage-service`: `tsc --noEmit` (**PASS**), `NODE_ENV=test node --test dist/tests/*.test.js` (**FAIL**: 89 passed, 1 failed, 4 skipped; `FIND-007`)

## Exclusions & Limitations
- **Database-destructive suites not executed:** `apps/api`, `packages/database`, `packages/uploads`, and Playwright E2E suites (`test:vitest`, `test:e2e`) were **not** executed because `tfpphotographers/package.json` wraps them in `migrate.sh reset`, which is prohibited in a read-only audit.
- **No live runtime / browser / device / `EXPLAIN ANALYZE` execution:** Live OCI UAT, PostgreSQL query plans, Backblaze B2, and mobile simulator runs were not executed.
- **Uncommitted working-tree state:** `tfpphotographers`, `tfp-ai-interface`, and `tfp-collage-service` all had uncommitted local modifications at audit time; findings reflect the workspace state on disk as of 6 December 2026.
