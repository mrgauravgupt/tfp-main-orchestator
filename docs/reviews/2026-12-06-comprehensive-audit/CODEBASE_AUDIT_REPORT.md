# Comprehensive Codebase, Architecture & Engineering Quality Audit

**Audit Date:** 6 December 2026<br />
**Workspace Root:** `/Users/hexa/Desktop/tfp-main-orchestator`<br />
**Audit Mode:** Strictly read-only, evidence-based engineering audit (zero source modifications)<br />

---

## A. Executive Summary

### Overall Codebase Condition
The TFP Multi-Service Creative Platform is an actively developed, multi-repository system comprising a TypeScript/Node.js product monorepo (`tfpphotographers`: Astro SSR web, Fastify API + worker, Expo React Native mobile, Cloudflare Worker `edge-media`, and 8 shared packages), a TypeScript image-processing service (`tfp-collage-service`), a Python/FastAPI AI inference and worker service (`tfp-ai-interface`), an in-house Python moderation research service (`tfp-inhouse-moderation`), and a retained historical checkout (`tfp-moderation-service`).

Core engineering foundations are strong in several critical areas:
- **Type safety & linting:** `pnpm -r typecheck` passed with **0 errors** across all 12 workspace projects (`astro check` reported 0 errors, 0 warnings, 29 hints); ESLint (`--max-warnings=0`) passed with **0 warnings/errors**; Ruff (`tfp-ai-interface`) and `tsc --noEmit` (`tfp-collage-service`) passed cleanly; AI outbox contract validation (`scripts/contracts/validate-ai-outbox-contract.test.mjs`) passed **3/3**.
- **Security & resilience:** `ModerationService` raw SQL uses positional `$1..$N` bind parameters (no SQL injection); Fastify separates IP admission (`onRequest`) from user+IP rate limiting (`preHandler`); `assertRuntimeConfig()` and `secret-policy.ts` block published fallback secrets in production; `auth.middleware.ts` distinguishes DB outages (`503`) from invalid tokens (`401`).
- **Design tokens & inline assets:** `design-token-audit.mjs` (417 web, 291 mobile files), `mobile-design-token-audit.mjs` (177 files), and `inline-assets-audit.mjs` all passed.

However, the audit identified **13 confirmed findings** (0 P0, 5 P1, 6 P2, 2 P3) across architecture enforcement, database query scaling, build/export synchronization, cross-surface SSOT governance, failing unit tests in dirty working trees, and large-file maintainability.

### Major Engineering Risks
1. **Architecture Gate Blindspot (`FIND-001`, P1):** `enforce-boundaries.mjs` reports 0 violations with an empty `DIRECT_DATABASE_DEBT` set, yet 8+ command modules import `prisma` indirectly via `*-command-store.ts` (`Pick<PrismaClient, ...>`) and 3 services (`ModerationService`, `TranslationService`, `OpportunityCleanupService`) execute Prisma/raw SQL directly.
2. **N+1 Media Queries on Hot List Endpoints (`FIND-002`, P1):** `MediaDeliveryQuery.publicEntityMedia()` executes 2+ sequential Prisma queries per entity and is invoked inside `Promise.all(items.map(...))` across 6 list endpoints (including `GET /messages/conversations` with `limit` up to 200, yielding up to 400 queries per request).
3. **Stale Package Build & Failing Tests (`FIND-003`–`FIND-008`, P1–P2):** `packages/shared/dist` is missing `isContestResourcePreviewable`, `apps/mobile` E2E guard fails on 7 unclassified Web features, `tfp-ai-interface` fails 6 tests in `test_image_request_budget.py`, `apps/web` fails 2 tests, `tfp-collage-service` fails 1 test, and `packages/storage` fails 3 tests when run standalone without `with-test-env.sh`.

### Severity Summary
| Severity | Count | Finding IDs |
|---|---:|---|
| P0 — Critical | 0 | — |
| P1 — High | 5 | `FIND-001`, `FIND-002`, `FIND-003`, `FIND-004`, `FIND-005` |
| P2 — Medium | 6 | `FIND-006`, `FIND-007`, `FIND-008`, `FIND-009`, `FIND-010`, `FIND-011` |
| P3 — Low | 2 | `FIND-012`, `FIND-013` |
| P4 — Informational | 0 | — |
| **Total** | **13** | |

---

## B. Workspace Statistics (Measured)

| Repository / Scope | Branch / HEAD | Code Files | Code Lines | Key Breakdown |
|---|---|---:|---:|---|
| `tfpphotographers/` | `main` (`3c7c00780`, dirty) | 2,435 | 364,419 | `.ts`: 1,697, `.mjs`: 195, `.astro`: 178, `.tsx`: 154, `.scss`: 145, `.py`: 18, `.sql`: 16, `.js`: 25, `.cjs`: 5, `.prisma`: 1, `.css`: 1 |
| `tfp-ai-interface/` | `main` (`b7720f6`, dirty) | 55 | 8,220 | `.py`: 54, `.sql`: 1 |
| `tfp-collage-service/` | `main` (`a1e64c6`, dirty) | 36 | 6,809 | `.ts`: 35, `.sql`: 1 |
| `tfp-inhouse-moderation/` | `main` (`47a9e1e`, clean) | 22 | 1,403 | `.py`: 22 |
| `tfp-moderation-service/` | `main` (`d588759`, clean, historical) | 105 | 26,008 | `.py`: 101, `.js`: 3, `.css`: 1 |
| `scripts/` (root) | `main` | 12 | 895 | `.mjs`: 7, `.py`: 5 |
| **Total** | — | **2,665** | **407,754** | Excludes `node_modules`, `dist`, `.git`, `.venv`, `reports`, `artifacts`, `models` |

### Executed Checks & Test Results
| Check / Suite | Result | Details |
|---|---|---|
| `node --test scripts/contracts/validate-ai-outbox-contract.test.mjs` | **PASS** (3/3) | Active consumers match `contracts/ai-outbox.schema.json` |
| `tfpphotographers` `enforce-boundaries.mjs` + `import-graph` + `http-persistence-boundary` | **PASS** (47/47) | Blindspot identified in `FIND-001` |
| `tfpphotographers` ESLint (`--max-warnings=0`) | **PASS** (0 errors/warnings) | TS 5.9.3 version warning from `@typescript-eslint` |
| `tfpphotographers` `pnpm -r typecheck` | **PASS** (12/12 projects) | `astro check`: 0 errors, 0 warnings, 29 hints |
| `tfpphotographers` `design-token-audit`, `mobile-design-token-audit`, `inline-assets-audit` | **PASS** | 417 web + 291 mobile + 177 mobile impl files |
| `tfpphotographers` `verify-shared-runtime-exports.mjs` | **FAIL** | Missing `isContestResourcePreviewable` in `packages/shared/dist` (`FIND-003`) |
| `tfpphotographers` `config` / `i18n` / `email` Vitest | **PASS** | `config`: 128/128, `i18n`: 145/145, `email`: 29/29 |
| `tfpphotographers` `apps/web` Vitest | **FAIL** (1016/1018) | 2 failed: `icon-system-contract.test.ts`, `media-descriptor-rendering.test.ts` (`FIND-006`) |
| `tfpphotographers` `apps/mobile` Vitest | **FAIL** (811/812) | 1 failed: `e2e-guard.contract.test.ts` (`FIND-004`) |
| `tfpphotographers` `packages/storage` Vitest | **FAIL** (60/63) | 3 failed without `with-test-env.sh` (`FIND-008`) |
| `tfp-ai-interface` `ruff check` + `pytest -q` | **FAIL** (183/202) | Ruff passed; 6 failed in `test_image_request_budget.py`, 13 skipped (`FIND-005`) |
| `tfp-collage-service` `tsc --noEmit` + `node --test dist/tests/*.test.js` | **FAIL** (89/94) | `tsc` passed; 1 failed in `server.test.js`, 4 skipped (`FIND-007`) |

---

## C. Deliverable Index

1. [`CODEBASE_AUDIT_REPORT.md`](CODEBASE_AUDIT_REPORT.md) — This executive summary and overview.
2. [`CODEBASE_AUDIT_FINDINGS.md`](CODEBASE_AUDIT_FINDINGS.md) — Complete findings register and detailed evidence per Section 21.
3. [`ARCHITECTURE_COMPLIANCE_MATRIX.md`](ARCHITECTURE_COMPLIANCE_MATRIX.md) — Architecture and design pattern compliance + boundary violations.
4. [`DUPLICATION_AND_REUSABILITY_REPORT.md`](DUPLICATION_AND_REUSABILITY_REPORT.md) — Duplicate code clusters and UI component reusability opportunities.
5. [`DEAD_CODE_AND_TECHNICAL_DEBT_REPORT.md`](DEAD_CODE_AND_TECHNICAL_DEBT_REPORT.md) — Dead/unused code, technical debt, and module-by-module assessment.
6. [`AUDIT_REMEDIATION_ROADMAP.md`](AUDIT_REMEDIATION_ROADMAP.md) — Phased remediation roadmap.
7. [`AUDIT_COVERAGE_REPORT.md`](AUDIT_COVERAGE_REPORT.md) — Audit coverage, tools executed, and explicit limitations.
8. [`AUDIT_FINDINGS.json`](AUDIT_FINDINGS.json) — Machine-readable findings register.
