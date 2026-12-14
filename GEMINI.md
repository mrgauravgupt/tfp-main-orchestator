# TFP Workspace Context

This workspace coordinates the TFP Photographers monorepo, collage service, and moderation service. Read `AGENTS.md`, `RULES.md`, and `MEMORY.md` before non-trivial work; for product work, use [agent-index.json](tfpphotographers/docs/agent-index.json), [AGENT_DUE_DILIGENCE.md](tfpphotographers/docs/operations/AGENT_DUE_DILIGENCE.md), and the nested repository instructions.

## Source Hierarchy and Investigation Method

User requirements and security contracts define intended behavior. Code is evidence of current behavior, so verify whether a discrepancy is a defect or stale documentation rather than assuming either is correct.

1. **Executable code and active configuration** (`apps/*`, `packages/*`, runtime env resolution) outrank documentation, comments, filenames, and prior AI reports.
2. **Checked-in tests** exercising actual codepaths, followed by `AGENTS.md`, `RULES.md`, [agent-index.json](tfpphotographers/docs/agent-index.json), and canonical runbooks ([tests/e2e/README.md](tfpphotographers/tests/e2e/README.md), [HUMAN_E2E_FAILURE_RCA_2026_12_07.md](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md)).
3. Trace claims end-to-end across callers, config precedence, API authorization, transactions/outbox, workers/storage, and visible UI/read-only persistence receipts. Never change a test merely to match a bug, and label unverified assumptions explicitly.

## Repository and Ownership Coordination

Treat each nested Git repository independently. Preserve unrelated working-tree changes. Before E2E or runtime work, check `git status`, active worktrees, running processes, and `tfpphotographers/test-results/human-current-run.json`. Never edit an active frozen candidate, pull/rebase another owner's checkout, or disturb running tests, databases, or saved browser sessions. Use isolated worktrees for non-overlapping fixes and coordinate before merging.

Use repository wrappers and checked-in runbooks rather than global tooling. Never expose credentials, tokens, presigned URLs, raw moderation payloads, or production connection strings. Destructive database, deployment, and release operations require explicit task authorization.

The PostgreSQL `event_outbox` plus `FOR UPDATE SKIP LOCKED` worker model is intentional; verify API, app worker, AI, and image services share the intended database and storage identity together (port separation alone does not isolate queue consumers).

For local mobile testing, use only **one latest simulator/emulator** (`android-35` on Android, `iOS 26.5` on iOS); do not create or retain multiple older OS images or duplicate clones.

## Strict Human E2E Guarantees and Honest Verification

- **Preserve real human flows:** Keep all canonical `@use-case` IDs and positive, negative, permission, privacy, persistence, media-byte, and accessibility assertions. Real UI flows (signup, OTP, MFA, uploads, moderation, forms, deletion) must use visible controls—no direct business seeding, test-session endpoints, injected auth state, mocked approvals, forced clicks, fabricated receipts, automatic retries, weakened limits/timeouts, or blanket diagnostic exclusions.
- **Evidence and parallelism boundaries:** Ordinary human runs default to `E2E_ARTIFACT_MODE=compact` (paired current-viewport screenshots); `E2E_ARTIFACT_MODE=visual` owns three-breakpoint captures. Keep zero-retry and first-failure safeguards; two-lane execution means the bounded two-lane scheduler (one worker per child), never unrestricted shared-actor parallelism.
- **Prevent presentation/auth recurrence:** Before a long run or a shared hero/gallery/profile/auth change, run `bash scripts/pnpm-node20.sh test:e2e:human:regressions` from the product checkout. It exercises real rendered hero selectors, native gallery/profile/report targets and actor/auth contracts; CI uses the same command. Keep byte/lineage/security assertions and ordinary clicks intact. Collect discovery from the exact frozen revision rather than copying older source positions. Preserve intentionally disabled subjects; repeated destructive security journeys need a separately declared normal UI cohort, never reactivation or login bypass.
- **Required browser capabilities:** Read the owning spec's effective Playwright options, not only a runner's headless default. Real OS clipboard checks require visible browsers; preserve actual copy/paste without injected clipboard state or permissions.
- **Honest verification language:** Do not infer runtime or production proof from static checks, startup, discovery, or focused reruns. Distinguish mapped use cases, executable declarations, admitted runtime slots, retained passes, and exclusions by linking to canonical registries and runbooks rather than copying volatile counts or incident history.

Users may speak normally. They do not need to invoke a workflow, skill, or special prompt format: classify every natural-language request and automatically apply the appropriate evidence-first engineering process while preserving the requested task mode.
