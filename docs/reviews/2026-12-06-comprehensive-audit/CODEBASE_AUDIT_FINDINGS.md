# Detailed Codebase Audit Findings

## Complete Findings Register

| ID | Category | Finding | Severity | Confidence | File and Lines | Effort |
|---|---|---|---|---|---|---|
| `FIND-001` | Architecture / Boundaries | Command-store `prisma` aliases & service-layer raw SQL bypass `enforce-boundaries.mjs` | P1 | Confirmed | `tfpphotographers/scripts/architecture/enforce-boundaries.mjs:140-144,294-302` | L |
| `FIND-002` | Database / Performance | N+1 `publicEntityMedia` queries across 6 API list endpoints | P1 | Confirmed | `tfpphotographers/apps/api/src/modules/media/application/media-delivery-query.ts:118-135` | M |
| `FIND-003` | Build / Package SSOT | `packages/shared/dist` stale; missing `isContestResourcePreviewable` runtime export | P1 | Confirmed | `tfpphotographers/packages/shared/src/contest-resource.ts:22` | S |
| `FIND-004` | Testing / Cross-Surface SSOT | Mobile E2E guard fails on 7 unclassified Web features | P1 | Confirmed | `tfpphotographers/apps/mobile/src/presentation/testing/__tests__/e2e-guard.contract.test.ts:120` | S |
| `FIND-005` | Testing / AI Service | 6 failing tests in `tfp-ai-interface/tests/test_image_request_budget.py` | P1 | Confirmed | `tfp-ai-interface/tests/test_image_request_budget.py:57-170` | S |
| `FIND-006` | Testing / Web UI | 2 failing Vitest specs in `apps/web` after component refactoring | P2 | Confirmed | `tfpphotographers/apps/web/tests/utils/media-descriptor-rendering.test.ts:8-11` | S |
| `FIND-007` | Testing / Config | `tfp-collage-service` `server.test.js` fails on `databaseTarget` check ordering + stale `dist/` | P2 | Confirmed | `tfp-collage-service/src/databaseTarget.ts:33-35` | S |
| `FIND-008` | Testing / Configuration | `packages/storage` unit tests fail 3/63 when invoked outside `with-test-env.sh` | P2 | Confirmed | `tfpphotographers/packages/storage/tests/image-metadata.test.ts:11` | S |
| `FIND-009` | Architecture / Routes | Fat route files with inline business logic, projections, and duplicate error helpers | P2 | Confirmed | `tfpphotographers/apps/api/src/modules/quick-request/quick-request.routes.ts:40-120` | M |
| `FIND-010` | Maintainability / Complexity | Oversized files & 4,689 lines of untyped plain JS in Web admin scripts | P2 | Confirmed | `tfpphotographers/apps/web/src/scripts/admin/index.js:1-1495` | L |
| `FIND-011` | UI Reusability | 9+ Web modal/dialog/lightbox components duplicate close-button markup; 50+ raw `<button>` tags | P2 | Confirmed | `tfpphotographers/apps/web/src/components/ConfirmDialog.astro:12` | M |
| `FIND-012` | Dead Code / Observability | Unused Astro imports, `console.error` bypassing Pino, retained historical repo | P3 | Confirmed | `tfpphotographers/apps/web/src/pages/quick-requests/[requestId].astro:11` | S |
| `FIND-013` | Type Safety | Scattered `as any` casts across repositories, UI components, and handlers | P3 | Confirmed | `tfpphotographers/packages/database/src/repositories/base.repository.ts` | S |

---

## Detailed Evidence Report

### FIND-001 — Command-store `prisma` aliases & service-layer raw SQL bypass `enforce-boundaries.mjs`
- **Category:** Architecture & Design Pattern Compliance
- **Severity:** P1 — High | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/scripts/architecture/enforce-boundaries.mjs:140-144, 294-302`
  - `tfpphotographers/apps/api/src/modules/auth/auth.commands.ts:3,17`
  - `tfpphotographers/apps/api/src/modules/event/event.commands.ts:5`
  - `tfpphotographers/apps/api/src/modules/user/user.commands.ts:4,26`
  - `tfpphotographers/apps/api/src/modules/user/commands/portfolio.commands.ts:3`
  - `tfpphotographers/apps/api/src/modules/opportunity/opportunity.commands.ts:11`
  - `tfpphotographers/apps/api/src/modules/contest/commands/*.ts`
  - `tfpphotographers/apps/api/src/modules/admin/admin-*.commands.ts`
  - `tfpphotographers/apps/api/src/modules/legal/legal.commands.ts:10,34,80`
  - `tfpphotographers/apps/api/src/modules/moderation/ModerationService.ts:106-119,197-208,272-288,308-322`
  - `tfpphotographers/apps/api/src/modules/translation/TranslationService.ts:142,367,408,512,546,699,725`
  - `tfpphotographers/apps/api/src/modules/opportunity/OpportunityCleanupService.ts:70,87,110,150,182,224,237`
- **Rule & Source:** `tfpphotographers/docs/architecture/ARCHITECTURE_RULEBOOK.md:96-115` states Prisma and Database Access are forbidden in `commands` and `generic services`.
- **Explanation:** `enforce-boundaries.mjs:294-302` only checks whether a `command` or `service` file has a direct import from `'database'` or `'@prisma/client'`. Meanwhile, `*-command-store.ts` modules export `Pick<PrismaClient, ...>` aliases (e.g., `export const userCommandStore: UserCommandStore = prisma`), and commands alias them right back to `const prisma = userCommandStore` and execute raw Prisma queries and `$transaction` blocks directly. Similarly, `ModerationService`, `TranslationService`, and `OpportunityCleanupService` receive `PrismaClient` via constructor injection (`import type { PrismaClient }`) and execute Prisma/raw SQL queries directly inside the service layer. (Note: `ModerationService` raw SQL uses `$1..$N` positional bind parameters, so it is NOT SQL-injectable.)
- **Impact:** `enforce-boundaries.mjs` reports `"Architecture boundary check passed"` while 8+ command modules and 3 services remain coupled to Prisma schemas, creating inconsistent layering compared to `report` and `admin/violation`.
- **Recommended Remediation:** Gradually move persistence queries out of commands and services into domain-specific repository methods (as done in `report` and `admin/violation`), and extend `enforce-boundaries.mjs` to flag `*-command-store` raw delegate exposure and `this.prisma.*` calls inside `.service.ts` files.
- **Estimated Effort:** L | **Regression Risk:** Medium (requires updating unit test doubles).
- **Verification:** `cd tfpphotographers && rg -n "CommandStore|commandStore|command-store" apps/api/src/modules`

---

### FIND-002 — N+1 `publicEntityMedia` queries across 6 API list endpoints
- **Category:** Database & Performance
- **Severity:** P1 — High | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/apps/api/src/modules/media/application/media-delivery-query.ts:118-135`
  - `tfpphotographers/apps/api/src/modules/media/repositories/media-delivery.repository.ts:10-62`
  - `tfpphotographers/apps/api/src/modules/message/message.routes.ts:40-55, 82-98`
  - `tfpphotographers/apps/api/src/modules/search/search.query.ts:56`
  - `tfpphotographers/apps/api/src/modules/event/event-read-routes.ts:111`
  - `tfpphotographers/apps/api/src/modules/contest/contest-read-routes.ts:93`
  - `tfpphotographers/apps/api/src/modules/opportunity/opportunity-read-routes.ts:193`
  - `tfpphotographers/apps/api/src/modules/user/user-activity-routes.ts:138`
- **Explanation:** `MediaDeliveryQuery.publicEntityMedia()` calls `this.repository.findEntitySources()` (1 `findMany` query) followed by `this.repository.findSource()` (1 `findUnique` query with nested `manifests -> renditions` and `aliases`). When invoked inside `Promise.all(items.map(...))` on list endpoints (such as `GET /messages/conversations` with `limit` up to 200), a single HTTP request triggers up to `2 * N` (up to 400) sequential Prisma queries.
- **Impact:** Linear query amplification under list pagination, increasing DB connection pool pressure and p95 latency.
- **Recommended Remediation:** Add `findEntitySourcesBatch` and `publicEntityMediaBatch` to `MediaDeliveryRepository` and `MediaDeliveryQuery` using `sourceEntityId: { in: entityIds }` and migrate all 6 list endpoints to batch-resolve avatars/collages in 1–2 queries.
- **Estimated Effort:** M | **Regression Risk:** Low.
- **Verification:** `cd tfpphotographers && rg -n "publicEntityMedia\(" apps/api/src/modules`

---

### FIND-003 — `packages/shared/dist` stale; missing `isContestResourcePreviewable` runtime export
- **Category:** Build & Package Management
- **Severity:** P1 — High | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/packages/shared/src/contest-resource.ts:22`
  - `tfpphotographers/scripts/architecture/verify-shared-runtime-exports.mjs:35`
- **Explanation:** `isContestResourcePreviewable` was added in `packages/shared/src/contest-resource.ts:22`, but `packages/shared/dist` has not been rebuilt, causing `verify-shared-runtime-exports.mjs` to fail.
- **Impact:** Any runtime consumer importing `shared` compiled JS (`dist/`) instead of TS source will fail at runtime with `undefined` export.
- **Recommended Remediation:** Run `pnpm --filter shared build` (and `pnpm verify:package-builds`) before packaging or testing.
- **Estimated Effort:** S | **Regression Risk:** None.
- **Verification:** `cd tfpphotographers && bash ./scripts/run-node20.sh ./scripts/architecture/verify-shared-runtime-exports.mjs`

---

### FIND-004 — Mobile E2E guard fails on 7 unclassified Web features
- **Category:** SSOT & Cross-Surface Governance
- **Severity:** P1 — High | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/apps/mobile/src/presentation/testing/__tests__/e2e-guard.contract.test.ts:120`
  - `tfpphotographers/apps/mobile/tests/e2e/scripts/guard.mjs`
- **Explanation:** Running `pnpm --filter mobile test` failed `e2e-guard.contract.test.ts` because 7 Web features (`CURATED_CREATOR_CATALOG`, `CURATED_OPPORTUNITY_CATALOG`, `CURATED_EVENT_CATALOG`, `CURATED_CONTEST_CATALOG`, `CURATED_PREREQUISITE_MEDIA`, `PUBLIC_COLLECTION_PAGINATION`, `PROFILE_OWNER_ACTIVITY`) are missing from the Mobile coverage matrix.
- **Impact:** Mobile CI/validation gate fails (`1 failed | 118 passed` files).
- **Recommended Remediation:** Classify all 7 features in the Mobile coverage ledger (either implemented with E2E coverage or explicitly `not-applicable` / `planned` per `RULES.md`).
- **Estimated Effort:** S | **Regression Risk:** None.
- **Verification:** `cd tfpphotographers && bash ./scripts/pnpm-node20.sh --filter mobile test`

---

### FIND-005 — 6 failing tests in `tfp-ai-interface/tests/test_image_request_budget.py`
- **Category:** Testing & Cross-Service Contract
- **Severity:** P1 — High | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfp-ai-interface/tests/test_image_request_budget.py:57-170`
  - `tfp-ai-interface/src/tfp_ai_interface/worker_adapters.py:102`
  - `tfp-ai-interface/src/tfp_ai_interface/settings.py:98-99`
- **Explanation:** Running `uv run pytest -q` in `tfp-ai-interface` failed 6/202 tests (`test_inhouse_gateway_over_actual_http_keeps_the_worker_contract[accept|reject|invalid|unavailable]` and `test_actual_loopback_request_obeys_total_budget_and_retry_guidance[0.02-None|2-openrouter_rate_limited]`). `client.ready()` returned `False` and `analyze_image` raised `InferenceRequestError: inference_http_400`.
- **Impact:** AI inference service test suite is red on `main` (with uncommitted changes in `image.py` / `test_image.py`).
- **Recommended Remediation:** Debug `LoopbackInferenceClient` + `create_app` settings in `test_image_request_budget.py` (e.g. `internal_api_key` / `require_internal_api_key` and `400` response cause) and restore a green pytest run.
- **Estimated Effort:** S | **Regression Risk:** Low.
- **Verification:** `cd tfp-ai-interface && uv run pytest -q`

---

### FIND-006 — 2 failing Vitest specs in `apps/web` after component refactoring
- **Category:** Testing & UI Contracts
- **Severity:** P2 — Medium | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/apps/web/tests/components/icon-system-contract.test.ts`
  - `tfpphotographers/apps/web/tests/utils/media-descriptor-rendering.test.ts:8-11`
- **Explanation:** `pnpm --filter web test` failed 2/1018 tests. `media-descriptor-rendering.test.ts` asserts `EventCard.astro` source directly contains `'loading="lazy"'`, which was moved into `<ListingCardMedia>` during a prior refactor.
- **Impact:** `apps/web` test suite fails (`2 failed | 145 passed` files).
- **Recommended Remediation:** Update both contract tests to assert against the delegated child component (`ListingCardMedia.astro`) or rendered HTML output rather than brittle source substrings.
- **Estimated Effort:** S | **Regression Risk:** None.
- **Verification:** `cd tfpphotographers && bash ./scripts/pnpm-node20.sh --filter web test`

---

### FIND-007 — `tfp-collage-service` `server.test.js` fails on `databaseTarget` check ordering + stale `dist/`
- **Category:** Testing & Configuration
- **Severity:** P2 — Medium | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfp-collage-service/src/databaseTarget.ts:33-35`
  - `tfp-collage-service/src/tests/server.test.ts:223-235`
- **Explanation:** `node --test dist/tests/*.test.js` failed 1/94 tests (`production config requires a private loopback listener`) because `readConfig()` validates `resolveDatabaseUrl` (throwing `UAT/production workers require TFP_EXPECTED_DATABASE_URL`) before validating the loopback `HOST` constraint. Additionally, `src/config.ts` and `src/tests/server.test.ts` have uncommitted edits not yet rebuilt into `dist/`.
- **Impact:** `tfp-collage-service` test suite fails and `dist/` is out of sync with `src/`.
- **Recommended Remediation:** Rebuild `dist/` (`pnpm build`), and either pass `TFP_EXPECTED_DATABASE_URL` in the loopback host test or validate loopback `host` before `resolveDatabaseUrl` in `readConfig()`.
- **Estimated Effort:** S | **Regression Risk:** Low.
- **Verification:** `cd tfp-collage-service && NODE_ENV=test bash ./scripts/run-node.sh --test dist/tests/*.test.js`

---

### FIND-008 — `packages/storage` unit tests fail 3/63 when invoked outside `with-test-env.sh`
- **Category:** Testing & Configuration
- **Severity:** P2 — Medium | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/packages/storage/tests/image-metadata.test.ts:11`
  - `tfpphotographers/packages/storage/tests/storage-factory.test.ts:32`
  - `tfpphotographers/packages/storage/tests/storage-delete-deadline.test.ts:37`
- **Explanation:** Running `pnpm --filter storage test` directly fails 3 tests (`Local storage upload signing secret is not configured`, and `storage-delete-deadline` `expected [] to have a length of 2`).
- **Impact:** Standalone package test execution is brittle without the root `with-test-env.sh` wrapper.
- **Recommended Remediation:** Provide deterministic test-only fixture secrets inside `image-metadata.test.ts` and `storage-factory.test.ts` (or a Vitest `setupFiles` hook) and investigate `storage-delete-deadline.test.ts` loopback request capture.
- **Estimated Effort:** S | **Regression Risk:** Low.

---

### FIND-009 — Fat route files with inline business logic, projections, and duplicate error helpers
- **Category:** Architecture / Separation of Concerns
- **Severity:** P2 — Medium | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/apps/api/src/modules/quick-request/quick-request.routes.ts:40-120` (414 lines)
  - `tfpphotographers/apps/api/src/modules/opportunity/opportunity.routes.ts:72-120` (547 lines)
  - `tfpphotographers/apps/api/src/modules/auth/auth.routes.ts:1-837` (837 lines)
- **Explanation:** `quick-request.routes.ts` defines `CONTACT_PATTERN` regex, `publicRequest()` DTO projection, `resolveChatInvitation()` state logic, a local `deny()` wrapper duplicating `sendError()`, and inline Zod `superRefine` schemas inside route handlers. `opportunity.routes.ts` embeds storage path builders and large inline schemas. `auth.routes.ts` spans 837 lines mixing OAuth, MFA, OTP, and test-only password routes.
- **Impact:** Violates `ARCHITECTURE_RULEBOOK.md` ("Route modules own HTTP transport only") and makes route behavior harder to unit-test without Fastify boot.
- **Recommended Remediation:** Extract schemas to `*.contracts.ts`, projections/orchestration to `*.service.ts`, and replace `deny()` with `sendError()`.
- **Estimated Effort:** M | **Regression Risk:** Low.

---

### FIND-010 — Oversized files & 4,689 lines of untyped plain JS in Web admin scripts
- **Category:** Maintainability & Code Quality
- **Severity:** P2 — Medium | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/apps/web/src/scripts/admin/index.js` (1,495 lines) + 7 sibling `runtime-*.js` files (total 4,689 lines)
  - `tfpphotographers/apps/web/src/pages/events/[slug].astro` (895 lines), `profile/[username].astro` (887), `contests/[slug].astro` (870), `opportunities/[slug].astro` (749)
  - `tfpphotographers/apps/mobile/src/presentation/screens/ContestScreens.tsx` (808 lines), `HomeScreen.tsx` (750), `ProfileScreen.tsx` (653), `EventScreens.tsx` (646)
  - `tfp-collage-service/src/services/imageProcessingWorker.ts` (927 lines)
- **Explanation:** The Web admin client runtime is written in untyped plain `.js` (with `index.js` at 1,495 lines), bypassing TypeScript checking. Four Astro detail pages, four mobile screens, and `imageProcessingWorker.ts` exceed 640–920 lines each, mixing data loading, view-model shaping, and UI/job handlers.
- **Impact:** Higher cognitive load, weaker static type safety in admin UI, and higher merge-conflict risk.
- **Recommended Remediation:** Migrate `scripts/admin/*.js` to TypeScript incrementally; split detail page loaders/view-models into `features/*` and split `imageProcessingWorker.ts` per job type.
- **Estimated Effort:** L | **Regression Risk:** Medium.

---

### FIND-011 — 9+ Web modal/dialog/lightbox components duplicate close-button markup; 50+ raw `<button>` tags
- **Category:** UI Component Reusability
- **Severity:** P2 — Medium | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/apps/web/src/components/ConfirmDialog.astro:12`
  - `tfpphotographers/apps/web/src/components/ReportModal.astro:38`
  - `tfpphotographers/apps/web/src/components/CountryModal.astro:29`
  - `tfpphotographers/apps/web/src/components/AuthModal.astro:29`
  - `tfpphotographers/apps/web/src/components/admin/AdminOverlayLayout.astro:15`
  - `tfpphotographers/apps/web/src/components/detail/ContestSubmissionLightbox.astro:32`
  - `tfpphotographers/apps/web/src/pages/contests/[slug]/submissions/[submissionId].astro:405`
- **Explanation:** Each modal/dialog/lightbox implements its own `<dialog data-modal>` backdrop and raw `<button type="button" class="...__close" data-close-modal aria-label={t('common.close')}>` markup, and 50+ template sites use raw `<button>` instead of `Button.astro` or a shared `ModalCloseButton.astro`.
- **Impact:** Repeated boilerplate and risk of inconsistent focus/touch-target (`44px`) accessibility across dialogs.
- **Recommended Remediation:** Extract a shared `ModalShell.astro` / `ModalCloseButton.astro` for `<dialog data-modal>` containers while keeping specialized lightboxes separate where justified.
- **Estimated Effort:** M | **Regression Risk:** Low.

---

### FIND-012 — Unused Astro imports, `console.error` bypassing Pino, retained historical repo
- **Category:** Dead Code & Observability
- **Severity:** P3 — Low | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/apps/web/src/pages/quick-requests/[requestId].astro:11`, `create.astro:13`, `index.astro:6` (unused `buildLoginPath` flagged by `astro check`)
  - `tfpphotographers/apps/api/src/modules/telemetry/repositories/vitals.repository.ts:21,38` (`console.error` instead of `appLogger`)
  - `tfp-moderation-service/` (105 code files, 26,008 lines — retained historical checkout)
- **Impact:** Minor lint/typecheck noise and unstructured stderr logs in `vitals.repository.ts`.
- **Recommended Remediation:** Remove unused imports, route `vitals.repository.ts` errors through `appLogger`, and archive/remove `tfp-moderation-service` submodule when no longer needed for historical reference.
- **Estimated Effort:** S | **Regression Risk:** None.

---

### FIND-013 — Scattered `as any` type assertions
- **Category:** Code Quality & Type Safety
- **Severity:** P3 — Low | **Confidence:** Confirmed | **Verification Status:** Confirmed
- **Location:**
  - `tfpphotographers/packages/database/src/repositories/base.repository.ts` (3 occurrences)
  - `tfpphotographers/apps/web/src/scripts/telemetry.client.ts` (2), `AdminPanels.astro` (2), `Button.astro` (2)
  - `tfpphotographers/apps/api/src/modules/opportunity/opportunity-read-routes.ts` (2), `external-image-moderation-result.ts` (2), `admin-moderation-queue-routes.ts` (2)
- **Explanation:** `rg -c "as any\b"` identified 21 source files with 1–3 `as any` casts each.
- **Impact:** Local type-safety escape hatches.
- **Recommended Remediation:** Replace with `unknown` + type guards or narrowed generic constraints during routine edits.
- **Estimated Effort:** S | **Regression Risk:** None.
