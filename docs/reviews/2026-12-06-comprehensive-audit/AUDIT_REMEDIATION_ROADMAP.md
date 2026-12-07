# Audit Remediation Roadmap

## Phase 1: Critical Security, Correctness, and Build/Test Failures (Immediate)
- **Scope:** `FIND-003`, `FIND-004`, `FIND-005`, `FIND-006`, `FIND-007`, `FIND-008`
- **Actions:**
  1. Rebuild `packages/shared` (`pnpm --filter shared build`) and verify `verify-shared-runtime-exports.mjs` passes (`FIND-003`).
  2. Classify the 7 Web features in `apps/mobile/tests/e2e/scripts/guard.mjs` coverage matrix (`FIND-004`).
  3. Fix the 6 failing tests in `tfp-ai-interface/tests/test_image_request_budget.py` (`FIND-005`).
  4. Fix the 2 failing contract tests in `apps/web` (`FIND-006`), rebuild `tfp-collage-service` `dist/` and fix `server.test.ts` (`FIND-007`), and make `packages/storage` tests self-contained (`FIND-008`).
- **Validation:** All unit test suites and `verify:package-builds` exit 0.

## Phase 2: Major Architectural & Design Pattern Violations
- **Scope:** `FIND-001`, `FIND-009`
- **Actions:**
  1. Extract repository methods for `ModerationService`, `TranslationService`, and `OpportunityCleanupService`.
  2. Incrementally replace `*-command-store.ts` raw Prisma delegates with domain repository methods and tighten `enforce-boundaries.mjs` to detect `this.prisma.*` in `.service.ts` and raw delegate aliases in `.commands.ts`.
  3. Slim `quick-request.routes.ts`, `opportunity.routes.ts`, and `auth.routes.ts` by moving schemas to `*.contracts.ts` and projections/orchestration to `*.service.ts`.
- **Validation:** `pnpm lint:architecture` + API unit/integration tests pass.

## Phase 3: Performance & Database Optimization
- **Scope:** `FIND-002`
- **Actions:**
  1. Implement `findEntitySourcesBatch` and `publicEntityMediaBatch` in `MediaDeliveryRepository` and `MediaDeliveryQuery`.
  2. Migrate all 6 list endpoints (`message.routes.ts`, `search.query.ts`, `event-read-routes.ts`, `contest-read-routes.ts`, `opportunity-read-routes.ts`, `user-activity-routes.ts`) to batch media resolution.
- **Validation:** Query count assertions in API tests confirm O(1) media queries per list request.

## Phase 4: Reusable Components & UI Consolidation
- **Scope:** `FIND-011`, `DUP-001`, `DUP-003`, `DUP-004`
- **Actions:**
  1. Extract `ModalCloseButton.astro` / `ModalShell.astro` for `<dialog data-modal>` components.
  2. Replace `quick-request.routes.ts:deny()` with `sendError()`.
  3. Extract SSR loaders/view-models from the 4 monolithic `.astro` detail pages into `apps/web/src/features/<domain>/`.
- **Validation:** `pnpm --filter web test`, `astro check`, and `qa:design-tokens` pass.

## Phase 5: Dead Code Removal & Code Simplification
- **Scope:** `FIND-010`, `FIND-012`, `FIND-013`
- **Actions:**
  1. Remove unused `buildLoginPath` imports in `apps/web/src/pages/quick-requests/*.astro`.
  2. Route `vitals.repository.ts` errors through `appLogger` instead of `console.error`.
  3. Migrate `apps/web/src/scripts/admin/*.js` (4,689 lines) to TypeScript and split `tfp-collage-service/src/services/imageProcessingWorker.ts` (927 lines) by job handler.
  4. Replace `as any` casts in `base.repository.ts` and UI components with proper types; archive `tfp-moderation-service` when historical reference is no longer required.
- **Validation:** `pnpm -r typecheck`, `pnpm lint:eslint`, and `tfp-collage-service` `pnpm validate` pass.
