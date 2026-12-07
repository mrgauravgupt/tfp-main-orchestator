# Dead Code and Technical Debt Report

## Dead and Redundant Code Register

| ID | File or Symbol | Location | Evidence | Verification Status | Removal Risk |
|---|---|---|---|---|---|
| `DEAD-001` | `buildLoginPath` unused imports | `tfpphotographers/apps/web/src/pages/quick-requests/[requestId].astro:11`, `create.astro:13`, `index.astro:6` | Flagged by `astro check` (`ts(6133)`) | **Confirmed dead code** | Low |
| `DEAD-002` | `tfp-moderation-service/` repository | `tfp-moderation-service/` (105 code files, 26,008 lines) | Explicitly documented as retained historical checkout excluded from active deployment (`README.md:85-86`) | **Confirmed dead code** (historical retention) | Low (archive/unlink) |
| `DEAD-003` | Test-only legacy password auth routes | `tfpphotographers/apps/api/src/modules/auth/auth.routes.ts:615-775` | Gated behind `if (ENV.NODE_ENV === 'test')` (`SYSTEM_GUIDE.md:54`) | **Dynamically / test referenced** | Medium (requires test migration) |
| `DEAD-004` | Local `deny()` wrapper in quick-request routes | `tfpphotographers/apps/api/src/modules/quick-request/quick-request.routes.ts:79-81` | Duplicates `sendError()` from `apps/api/src/utils/http-errors.ts` | **Confirmed redundant** | Low |
| `DEAD-005` | `console.error` in `vitals.repository.ts` | `tfpphotographers/apps/api/src/modules/telemetry/repositories/vitals.repository.ts:21,38` | Bypasses Pino `appLogger` | **Technical debt** | Low |

---

## Module-by-Module Assessment

### 1. `tfpphotographers/apps/api` (Fastify API + Background Worker)
- **Responsibility:** Core REST API, auth, domain modules, outbox/background job runner.
- **Architecture Compliance:** Partial — `server.ts`, `worker.ts`, `runtime-services.ts`, `report`, and `admin/violation` follow clean layering; 8+ command modules (`*-command-store`) and 3 services (`ModerationService`, `TranslationService`, `OpportunityCleanupService`) access Prisma directly (`FIND-001`).
- **Code Quality & Duplication:** `quick-request.routes.ts`, `opportunity.routes.ts`, and `auth.routes.ts` are oversized with inline logic (`FIND-009`). `publicEntityMedia` causes N+1 queries across 6 list endpoints (`FIND-002`).
- **Testing Gaps:** DB-backed API tests require `with-test-env.sh` + DB reset and were not executed in read-only mode.
- **Recommended Improvements:** Batch `publicEntityMedia`, slim fat routes, and migrate `*-command-store` commands/services behind repositories.

### 2. `tfpphotographers/apps/web` (Astro SSR + Client Scripts + SCSS)
- **Responsibility:** Localized SSR web frontend, API proxy routes, admin dashboard.
- **Architecture Compliance:** Good — `middleware.ts` and `api-fetch.ts` cleanly separate locale/auth context; `import-graph` blocks DB imports in web source.
- **Code Quality & Duplication:** 4,689 lines of untyped `.js` in `scripts/admin/`, 4 monolithic detail `.astro` pages (`FIND-010`), duplicated modal close-button markup (`FIND-011`), unused `buildLoginPath` imports (`FIND-012`).
- **Testing:** `astro check` 0 errors; `vitest run` 1016/1018 passed, 2 failed (`FIND-006`).

### 3. `tfpphotographers/apps/mobile` (Expo React Native)
- **Responsibility:** iOS/Android native app using `ContentRepository` HTTP adapter.
- **Architecture Compliance:** Good — strict separation from server/Node imports enforced by `import-graph`.
- **Code Quality:** 4 screens > 640 lines (`ContestScreens.tsx` 808 lines, `HomeScreen.tsx` 750 lines, `FIND-010`).
- **Testing:** `vitest run` 811/812 passed, 1 failed (`e2e-guard.contract.test.ts` on 7 unclassified Web features, `FIND-004`).

### 4. `tfpphotographers/apps/edge-media` (Cloudflare Worker)
- **Responsibility:** Edge upload streaming and public rendition caching.
- **Architecture Compliance:** Compliant — 4 focused files (`index.ts`, `config.ts`, `upload.ts`, `media-cache.ts`), `tsc --noEmit` passed.

### 5. `tfpphotographers/packages/*` (`shared`, `config`, `database`, `storage`, `email`, `i18n`, `moderation`, `uploads`)
- **Responsibility:** Cross-platform contracts, config, Prisma schema/client, storage/email ports, translations.
- **Issues:** `packages/shared/dist` stale (`FIND-003`), `packages/storage` tests require `with-test-env.sh` (`FIND-008`), `base.repository.ts` has 3 `as any` casts (`FIND-013`). `config` (128/128), `i18n` (145/145), `email` (29/29) Vitest suites passed.

### 6. `tfp-collage-service` (TypeScript Image Processing Service)
- **Responsibility:** Ad-hoc collage HTTP endpoint + durable `image_processing_jobs` worker.
- **Issues:** `imageProcessingWorker.ts` is 927 lines (`FIND-010`); `server.test.js` has 1 failure on `databaseTarget` check ordering + stale `dist/` (`FIND-007`). `tsc --noEmit` passed.

### 7. `tfp-ai-interface` (Python FastAPI Inference + Outbox Worker)
- **Responsibility:** Private inference API and PostgreSQL outbox AI worker.
- **Issues:** `ruff check` passed; `pytest -q` failed 6/202 tests in `test_image_request_budget.py` (`FIND-005`).

### 8. `tfp-inhouse-moderation` & `tfp-moderation-service`
- **Responsibility:** `tfp-inhouse-moderation` (22 `.py` files, 1,403 lines) is the in-house moderation research/gateway service; `tfp-moderation-service` (105 files, 26,008 lines) is a retired historical checkout (`DEAD-002`).
