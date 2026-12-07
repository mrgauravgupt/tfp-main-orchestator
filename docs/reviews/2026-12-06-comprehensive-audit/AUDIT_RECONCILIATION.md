# Comprehensive audit — verified reconciliation, 6 December 2026

The eight original reports are retained unchanged. Their blanket “13 confirmed
findings / five P1s” conclusion mixes runtime defects, stale build/test state,
documented architecture seams and optional maintenance suggestions. Two subagents
reviewed current source; root independently inspected the fixes and actual
read-only PostgreSQL parity. No reset, seed, provider-policy change or deployment
was performed.

| Finding | Verified disposition and action |
| --- | --- |
| 001 — Command stores / service ORM | Partial architecture debt. Typed injectable command-store capabilities are intentional existing seams; aliases alone do not demonstrate permission bypass. Some services remain ORM-coupled. No SQL injection was demonstrated; raw SQL is parameterized. A broad repository rewrite is excluded from this focused failure repair. |
| 002 — Per-row media reads | Confirmed query growth; fixed through existing query/repository batch ports across list/search/chat/recommendation/submission consumers. Preserve bounded five-revision fallback, public manifests and signed-URL denial. Actual read-only comparison passes for 88 existing entities; equal-width/priority ordering was fixed after an original parity failure. Capacity/latency certification remains separate. |
| 003 — Shared runtime export | Stale output, closed by the normal workspace build. The actual 42-target export check passes. No export shim or duplicate implementation added. |
| 004 — Native feature classification | Fixed: five Web-only corpus/preparation features classified honestly; two native Phase 2 cases remain planned with null flow/runtime evidence. Existing 80 cases remain; 82 registered is not 82 runtime passes. Native guard and seven contract methods pass. |
| 005 — Six AI budget failures | Outdated at current scoped proof: the retained 101-method passing run includes the reported request-budget tests. Actual unchanged inference controls also pass for the harmless skincare image and rejection fixture #1. Separate rejection-03 false negative remains open. |
| 006 — Web test assertions | Two obsolete source-owner assertions fixed. Existing `ListingCardMedia` owns lazy sizing; detail metadata intentionally uses wrapping flex. Thirteen affected methods pass. No UI regression was introduced to satisfy old substrings. |
| 007 — Collage listener fixture | Isolated inherited worker/DB environment in the test, keeping production DB/listener admission unchanged. Compilation and the selected host test pass even with worker-enabled incoming environment. |
| 008 — Storage fixture setup | Explicit scoped synthetic signing configuration supplied/restored in metadata/factory tests. Real SDK transport is warmed before the timed DELETE test; the 150 ms deadline, 600 ms delayed response and exact operation sequence remain. Five affected methods pass standalone. No protection weakened. |
| 009 — Large route modules | Limited maintainability debt. HTTP schema/projection size is not itself a repository bypass. Further extraction should follow concrete consumers and targeted behavior, rather than a blanket rewrite during E2E recovery. |
| 010 — File sizes / admin JS | Maintenance opportunity, not a proven product defect from line counts. Existing module/component ownership remains. No speculative large migration introduced. |
| 011 — Modal/raw-button markup | Existing shared overlay mixins already own geometry/focus/touch sizing. Specialized native buttons are valid. Further markup consolidation is optional; no unverified modal-shell framework added. |
| 012 — Dead code / logging | Structured vitals logging fixed through the existing sanitized logger; a filesystem-failure regression preserves in-memory records. Alleged unused `buildLoginPath` imports are used in actual redirects and retained. `tfp-moderation-service` is the active selected inference service and must not be deleted. |
| 013 — `as any` counts | Type-safety debt, not a demonstrated behavioral failure from counts alone. Narrow types during affected changes; no indiscriminate rewrite or weakening of tests. |

Current executable work and remaining checks are tracked in
[the readiness checklist](../../../web-readiness-checklist.md) and
[the curated runtime record](../../../tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md).
Private source-specific receipts remain under
`/private/tmp/tfp-provider-boundaries-20261205-dkbtrfri` and
`/private/tmp/tfp-beach-e2e-20261206-u59c0dqp`.

Scoped tests/builds do not certify the unfinished browser matrix, moderation
policy holdout, production inputs or host acceptance. Original failures and all
private originals/holds are preserved.
