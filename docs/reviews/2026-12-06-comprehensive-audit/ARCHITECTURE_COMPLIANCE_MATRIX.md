# Architecture Compliance Matrix

## Pattern & Principle Compliance

| Architecture or Pattern | Applicable | Status | Violations | Evidence |
|---|---|---|---|---|
| **Layered Architecture (Route → Service → Repository)** | Yes (`apps/api`) | **Partial** | `FIND-001`, `FIND-009` | `report` and `admin/violation` follow full layering (`SYSTEM_GUIDE.md:59-102`); 8+ command modules use `*-command-store` `prisma` aliases and 3 services query Prisma directly. |
| **Repository Pattern** | Yes (`apps/api`, `apps/mobile`) | **Partial** | `FIND-001`, `FIND-002` | `packages/database`, `report`, `admin/violation`, `media-delivery.repository.ts`, and `mobile/infrastructure/api` implement repositories; `ModerationService`, `TranslationService`, `OpportunityCleanupService` bypass repositories. |
| **Ports & Adapters (Hexagonal)** | Yes (`packages/*`, `tfp-ai-interface`, `tfp-collage-service`) | **Compliant** | None | `packages/storage` (`IStorageService`), `packages/email` (`IEmailService`), `tfp-ai-interface/worker_ports.py`, `tfp-collage-service/ports/*` cleanly isolate external adapters. |
| **Dependency Injection / Composition Roots** | Yes (`apps/api`, `tfp-ai-interface`, `tfp-collage-service`) | **Compliant** | None | `server.ts`, `worker.ts`, `runtime-services.ts`, `api.py:create_app` compose dependencies at roots; Prisma/repositories are kept off Fastify decorators (`server.ts:127-150`). |
| **Transactional Outbox (`event_outbox` + `SKIP LOCKED`)** | Yes (`apps/api`, `tfp-ai-interface`) | **Compliant** | None | Intentional architecture (`RULES.md:63-70`); `contracts/ai-outbox.schema.json` validated 3/3 by contract test. |
| **Separation of Concerns (Web SSR / Mobile)** | Yes (`apps/web`, `apps/mobile`) | **Partial** | `FIND-010`, `FIND-011` | `middleware.ts` & `api-fetch.ts` are cleanly separated, but 4 detail `.astro` pages (749–895 lines) and 4 mobile screens (646–808 lines) mix view-model shaping and presentation. |
| **Automated Boundary Enforcement** | Yes (`tfpphotographers`) | **Partial** | `FIND-001` | `enforce-boundaries.mjs` + `import-graph` + `http-persistence-boundary` pass 47/47, but miss `*-command-store` aliases and injected `this.prisma` in services. |
| **Single Source of Truth (SSOT)** | Yes (Workspace-wide) | **Partial** | `FIND-003`, `FIND-004` | Design tokens, i18n, and AI outbox schema have strong SSOT; `packages/shared/dist` is stale (`FIND-003`) and Mobile E2E coverage matrix lags behind Web (`FIND-004`). |

---

## Architectural Boundary Violations

| ID | Source Layer | Target Layer | Violation | Dependency Path | Evidence |
|---|---|---|---|---|---|
| `FIND-001a` | Command (`apps/api/src/modules/*/commands`) | Persistence (`PrismaClient`) | Commands execute raw Prisma queries & `$transaction` via `*-command-store` aliases | `*.commands.ts` → `repositories/*-command-store.ts` → `database` (`prisma`) | `auth.commands.ts:3,17`, `event.commands.ts:5`, `user.commands.ts:4,26`, `opportunity.commands.ts:11` |
| `FIND-001b` | Service (`apps/api/src/modules/*/Service.ts`) | Persistence (`PrismaClient` / Raw SQL) | Services execute Prisma queries & `$queryRawUnsafe`/`$executeRawUnsafe` directly instead of calling a Repository | `*Service.ts` → `this.prisma.*` (injected `PrismaClient`) | `ModerationService.ts:107,197,272,308`, `TranslationService.ts:142,512`, `OpportunityCleanupService.ts:70,150` |
| `FIND-009` | Route (`apps/api/src/modules/*.routes.ts`) | Domain / Business Logic | Route files embed regexes, DTO projections, orchestration, and inline Zod `superRefine` rules | `quick-request.routes.ts` / `opportunity.routes.ts` | `quick-request.routes.ts:40-120`, `opportunity.routes.ts:72-120` |
