# Antigravity handoff — preserved-data Web human E2E, 7 December 2026

> Copy the instructions in this file into Antigravity, or ask it to read this entire file before acting. This is an execution handoff, not a passing release certificate. Record concise decisions, supporting evidence and RCA; distinguish facts from hypotheses. No instruction can guarantee zero future errors: the acceptance criteria below define the proof required.

## 1. Objective and latest operator decisions

Finish only the remaining failed/pending/actually impacted **local Web** human E2E checks, fix confirmed causes in their shared owners, validate and commit each fix separately. Keep the website available for review. Do not reset a database, seed business data, deploy, purchase anything or activate a provider/route/schedule. Preserve every original failure, journal, profile, private original and retained evidence. Admin, delivered-email and moderation-recovery execution remain deferred; social sign-in is excluded.

The operator now accepts some repeated fixture photos. Do **not** restore strict global uniqueness, `FreshPhotoAllocator`, cross-flow claims, theme reservation, exhaustion quotas or another allocation framework. Prefer appropriate variety within a set, but do not make test execution depend on a never-reused photo pool. Keep registered fixture/checksum integrity and all real moderation expectations.

Use the existing six core actors and already required historical/exceptional owners. The operator is not strict about exactly six total users. Authenticate all ordinary required actors before business execution using the existing preflight; reuse their real persistent browser sessions. An expired session must pass ordinary UI authentication again, never be extended by injected tokens/cookies. Security/signup/session-expiry cases retain their intentional independent sessions.

## 2. Read these sources first; do not restart the investigation

1. Root `AGENTS.md`, product `tfpphotographers/AGENTS.md`, and any more specific applicable agent notes.
2. `web-readiness-checklist.md` and `human-like-flow-pending.md`, newest entries first. Older RUNNING and no-photo-reuse notes are historical.
3. Product `docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md`, especially fixes17–27.
4. Product `docs/operations/CURATED_HUMAN_E2E_2026_12_02.md` for earlier environment/authentication/resource boundaries.
5. `/private/tmp/tfp-e2e-repair-current.json`, which points to the live private status, and `/private/tmp/tfp-human-repair-20261207/antigravity-prepared-31.json`.
6. Product provider/storage/investigation runbooks if a real product defect touches those contracts: `PROVIDER_PORTS_AND_MODERATION_2026_12_02.md`, `STORAGE_PORTABILITY_AND_SSOT.md`, `INVESTIGATION_EVIDENCE.md`, and `PROVIDER_AND_SERVICE_INVENTORY.md` under `docs/operations/`.

Repository boundaries: root orchestrator, `tfpphotographers`, `tfp-ai-interface`, `tfp-collage-service` and `tfp-moderation-service` are separate Git repositories. Do not treat a root gitlink change as a source commit in its child. Preserve unrelated changes and inspect every repository you intend to touch.

## 3. Exact current state

### Completed runtime evidence

Continuation23 ran Chromium ordinary checks on frozen application/harness **`a38ae434a48b0ae78bfaa5bb77de35e089fc6fc2`**:

| Scope | Actual terminal result |
| --- | --- |
| Chromium ordinary | **22 passed /5 failed /0 skipped /0 retries**, 27 tests, **27.1 minutes** |
| Upload recovery within that result | **16/16 passed**: offline and acknowledgement recovery on all eight surfaces |
| Chromium headed follow-up | 2 not run |
| Firefox continuation23 | 72 not run |
| Mobile Chromium continuation23 | 71 not run |

The sixteen upload surfaces are opportunity-create, contest-entry, avatar, cover, portfolio, event-gallery, opportunity-gallery and workspace-file, each with offline and lost-completion-acknowledgement variants. These passes retain normal authentication, checksums, real image moderation, exact persistence/media checks and saved actor sessions. Do not replay these Chromium passes simply because older source failed them.

Other passing Chromium checks include populated25-image portfolio capacity, invitation expansion, and four opportunity owner/participant/role/public-image safety consumers. They are source-specific results, not full final-source certification.

Evidence:

- Terminal leaf report: `/private/tmp/tfp-human-repair-20261207/pending23-chromium/ordinary/report/results.json`.
- Actual progress: same directory `progress.jsonl`.
- Playwright HTML: same directory `playwright/index.html`.
- Execution log: `/private/tmp/tfp-human-repair-20261207/pending23-chromium/ordinary/execution.log`.
- Source manifest: same report directory `run-context.json`.
- Separate truthful terminal observation: `/private/tmp/tfp-human-repair-20261207/pending23-derived-terminal-28.json`.
- The original outer `pending-matrix-status-23.json` remains stale/historical, intentionally unmodified. Do not infer activity from it.

The next-browser dispatcher was held while Chromium finished, then terminated **after the child and cleanup completed**. Old controller99892 and its owned caffeinate99897 are gone. No current E2E controller is active at handoff. Review **http://localhost:3158/en-in** remains HTTP200. Keep it running; it is a separate older preview, not the new frozen source certificate.

### Prepared corrected source; not yet executed

- Application/harness: **`e44ba7abc4060083fb2eddbaf41604077d991936`**.
- Frozen source: `/private/tmp/tfp-human-repair-20261207/candidate-antigravity-31`.
- Finite continuation: `/private/tmp/tfp-human-repair-20261207/run-antigravity-pending-31.py`.
- Driver SHA256: `e93d2320009c07df236d32682f12534b531e1f3804627cbc1b04a10e6d0f3983`.
- Canonical selected titles: `/private/tmp/tfp-human-repair-20261207/pending-selection-handoff-28.json`.
- Selection: **150 = Chromium7 + Firefox72 + mobile Chromium71**. Chromium7 comprises the five corrected failures plus two unrun headed checks. Deferred13 remain outside this selection.
- Source/driver admission: `antigravity-prepared-31.json`; listing admission: `antigravity-selection-admission-31.json` if present. Listing is not runtime proof.

Latest code fixes23–27 have focused source proof; their corrected-source human browser closure is still pending. Do not mark those five failed slots passed until actual new leaf results pass. Do not add historical22 passes to150 pending and call it a single current-source full suite.

## 4. The five current failures, RCA and precise fixes

| Failing journey | Confirmed cause | Shared fix and commit | Required runtime closure |
| --- | --- | --- | --- |
| Curated contest/corpus plus retained engagement | Different long action URLs truncated to the same48-character evidence folder; exclusive writes correctly failed `EEXIST` | `human-evidence.ts`: fingerprint full raw action and actor namespace before a bounded readable prefix; retain full action ID in folder. **`ad9eb02a6`** | Resume existing catalog records/actions; exact contest entries/reactions, opportunities/workspaces/galleries and images complete without colliding or overwriting evidence |
| Exact workspace PDF download | New test expected raw proposal, while normal form persists a localized role prefix and trimmed proposal | `human-opportunity.ts` shared `expectedOpportunityApplicationMessage`; workspace and both catalog readers reuse it. **`a6460e6cd`** | Reuse the saved project/delivery/application. Exact prefixed message, role, consent, owner/parent/count and file bytes pass; owner and selected participant download independently; outsider denied |
| Quick Request two-creator/private-chat lifecycle | Real ReportLink opens shared modal; copied test driver waited for standalone fallback `.report-form` | Shared `human-report.ts` MESSAGE/TEXT support, reused from `quick-request-safety.human.spec.ts`; remove copied form driver. **`b7f70aa8b`** | Reuse existing request and201+ messages. Real modal cancel/no mutation, exact target/reason/comment, focus return, duplicate ID fencing, then remaining block/venue/completion/reviews pass |
| Exact13-creator discovery | Profile preparation reused the same literal evidence action for multiple creators; duplicate-phase guard correctly failed | `human-readiness-data.ts`: bind each real profile repair's before/after pair to its existing required public username. **`f2eb03ac3`** | Normal owner profile changes and exact coordinate retrieval,13 results with12+1 pagination, correct sorting/filters, portfolio image lineage and return navigation |
| Standalone/member report matrix | Core actor1 already has a USER/HARASSMENT report for this target; new SPAM expectation correctly cannot overwrite it | `readiness-public-member.human.spec.ts`: use existing saved core actor4 consistently for the independent four-target SPAM matrix. **`e44ba7abc`** | Guest gate, standalone opportunity report and event/contest/profile modal reports save exact SPAM values; cancel/duplicates preserve IDs; original actor1 HARASSMENT remains unchanged |

Read-only receipts `report-targets-28b-{chromium,firefox,mobile-chromium}.json` prove actor4 had zero reports across the exact four targets. Original actor1 reports were not changed. This is controlled fixture isolation, not accepting an arbitrary persisted reason.

Other committed prerequisites to preserve:

- `903f79394`: shared committed contest-entry reconciliation requires unchanged identity and actual owner-visible/read-only owner/parent/hash proof.
- `985f70c8f`: standalone first/duplicate report returns require exact entity origin/path and actual result flag.
- `d51499c40`: restore the same13 discovery actors near the canonical city through real profile forms; never weaken expected13 to whichever count exists.
- `f54f118aa`: location-bound Quick Request setup uses same actors, real eligibility/location and actual remaining invitation controls; old incorrectly located request is retained and normally owner-cancelled.
- `498f4ad5b`: prepare upload forms/fixtures before reserving an upload action. Original46 zero-allocation failures retain their journals; explicit `repair21` experiment is stable.
- `a38ae434a`: retained workspace-download scenario, exact delivery readback and existing application reuse; duplicate owner-decision helper removed. Original old failed projects had already been soft-deleted by their historical cleanup, verified read-only; they cannot be revived through normal public UI.

Do not revert these because an older UAT run passed. Older UAT source, fixtures, actor locations, provider request dimensions and assertions differed. Shared actors can legitimately move. New exact persistence assertions exposed test-reader defects that the earlier source did not execute. Headless mode is not established as the cause of these five failures.

## 5. Architecture and SSOT rules

### Application boundaries

Use the existing simple flow: **Web UI → controller/route DTO validation → service method → repository → Prisma → PostgreSQL**. Existing Fastify route functions are valid controllers; do not add empty wrapper classes merely to match a diagram. Keep ORM calls out of FE/controller presentation code and external SDK details out of domain services. Reuse existing DTOs, interfaces, transformation functions, configuration owners and repository methods.

External providers stay hexagonal: application service consumes a port; composition/config chooses an existing adapter; the adapter transforms provider payloads into the app's normalized result. Adding a future provider means implementing/registering an adapter and configuration, not adding provider branches throughout services. This task does not authorize a new adapter, SES implementation, provider/model switch, paid plan or production activation.

Relevant owners:

| Concern | Existing owner to extend |
| --- | --- |
| Saved real actor contexts | `tests/e2e/human/support/actor-browser-sessions.ts`, `catalog-actor.ts`, `human-actor-pages.ts`, `actor-roster.ts` |
| Existing record/action identity | `catalog-resume.ts`, `human-scenario.ts`; never add another journal/session framework |
| Visible ordinary form actions | `human-actions.ts`, `human-opportunity.ts`, `human-profile.ts`, `human-quick-request.ts`, `public-gallery-actions.ts` |
| Exact read-only persisted proof | `human-evidence.ts`, `human-submission-evidence.ts`, `human-media-safety.ts`, `scripts/qa/support/persistence-contract.ts`, `persistence-reader.ts` |
| Report modal/standalone helpers | `human-report.ts`, existing ReportLink/ReportModal and `apps/web/src/scripts/client/report-modal.ts` |
| Registered reusable photo choices | `human-photos.ts`, `human-content.ts`, existing curated JSON and `tests/create-data/ssot/assets.manifest.json`; no business seed executable |
| Readiness actor/entity prerequisites | `human-readiness-data.ts`; create/repair through actual UI, exact fixed page boundaries |
| Storage providers and capabilities | `packages/storage/src/interfaces.ts`, `index.ts`, existing adapters, shared upload/URL owners |
| API ingress/intent completion | existing `apps/api/src/modules/upload/` services, route owners and repositories |
| Image classifier composition | AI `classifier_factory.py`, `ports.py`, `provider_ids.py`, `settings.py`, `moderation_v2.py` |
| UI | existing Button/Icon/modal/form/gallery components, generated canonical design tokens and shared locale catalog |

Paths in the first six rows are under `tfpphotographers/`. AI paths are under `tfp-ai-interface/src/tfp_ai_interface/`.

### Upload, view, moderation and evidence invariants

All upload consumers keep the canonical intent/presign/transfer/completion/checksum flow. Private original storage, owner/permission checks, audit IP/location attribution, outbox processing, normal moderation, publication and retention remain with their existing owners. Approved public renditions may be cached; private/signed/session responses keep no-store and normal authorization. Never expose storage credentials, evidence keys or private originals in public listing data, logs or screenshots.

Local image classification must use **`moderation_v2` → local tfp-moderation-service** on the unchanged v2 policy. Canonical policy file:

`tfp-moderation-service/src/tfp_moderation_service/policies/policy_ai_inference_raw_envelope.yml`

Required SHA256: **`b4da7a375adad277e04c465ce1c77c8b7cb7381231f24bf2fb740f2620ef941f`**.

Do not modify thresholds/policy/expected rejection, force approval, disable workers or substitute a synthetic provider. Text moderation/translation retain their separately configured existing providers; the image requirement does not mean all OpenRouter calls should disappear. Actual classifier false approvals03/07 remain a separate developer gate with preserved originals in `/private/tmp/tfp-moderation-dev-handoff-20261207`; replacement controls passing does not fix that policy issue.

Local storage proof is not a fresh B2 production certificate. Existing older real B2/UAT receipts stay valid at their recorded source/scope; do not duplicate them as an invented missing generic test, nor claim local filesystem runs revalidate deployed B2/Cloudflare.

## 6. Environment and data ownership

Private repair root: `/private/tmp/tfp-human-repair-20261207`. Keep this entire directory and its inputs. Do not print runtime JSON, environment files, OTPs, DSNs, private URLs or credentials in chat/Git.

| Browser | Existing TEST DB | Latest input profiles/journal | Latest input private storage |
| --- | --- | --- | --- |
| Chromium | `tfp_review_test_bbwl19e1_chrome` | `pending23-chromium/private` | `candidate-pending23-chromium/apps/api/tmp/storage` |
| Firefox | `tfp_review_test_bbwl19e1_firefoxexpanded` | `worker10-firefox/private` | `candidate-worker10-firefox/apps/api/tmp/storage` |
| Mobile Chromium | `tfp_review_test_bbwl19e1_mobile` | `worker09-mobile-chromium/private` | `candidate-worker09-mobile-chromium/apps/api/tmp/storage` |

All relative paths in this table are under the repair root. The prepared driver copies preserved profiles, journals and storage; it does not reset those databases. It uses existing secure local bindings rather than inventing credentials.

| Browser | API | Web | AI | AI proxy | Collage | Browser/upload proxy origin |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium |4327|3327|7131|7132|7143|`http://localhost:5086`|
| Firefox |4328|3328|7133|7134|7144|`http://localhost:5086`|
| Mobile Chromium |4329|3329|7135|7136|7145|`http://localhost:5086`|

Keep that origin stable for the saved profiles. Run one ordinary browser stack at a time; do not overlap5086. The existing finite coordinator runs native clipboard/real-location selections serially headed after ordinary work to preserve OS focus. Do not promise speed gains from six parallel browsers on the16GB Mac without proving isolation and memory capacity; shared actors/journals/location changes make arbitrary worker increases unsafe.

Local OTP uses the guarded TEST console email capture with actual UI entry and server validation. Do not use Gmail/Resend delivery for this continuation or bypass verification. Existing core profiles are reused. The legacy invitation-expansion test intentionally created three fresh eligible actors via normal signup in continuation23 (six auth POSTs); this is not repeated login of the core users. If later optimizing that already passing journey, preserve its late-eligibility semantics through real profile preferences and predeclared saved actors, and treat that as a separate impacted change. Do not replay it just to get a prettier OTP count.

## 7. Before starting: safe read-only admission commands

Run from the workspace root. These commands expose paths/status, not secret values:

```bash
cd /Users/hexa/Desktop/tfp-main-orchestator
export TFP_REPAIR=/private/tmp/tfp-human-repair-20261207
git status --short
git -C tfpphotographers status --short
git -C tfpphotographers log -12 --format='%h %s'
cat "$TFP_REPAIR/antigravity-prepared-31.json"
cat "$TFP_REPAIR/pending23-derived-terminal-28.json"
python3 "$TFP_REPAIR/progress.py"
curl -s -o /dev/null -w 'Review3158 HTTP %{http_code}\n' http://localhost:3158/en-in
pmset -g batt
df -h /private/tmp
lsof -nP -iTCP:5086 -sTCP:LISTEN
```

No listener on5086 before start is expected; `lsof` exit1 for no listener is not an app failure. AC power was connected/charging at the last check. Do not restart unrelated processes if the port belongs to another task. Identify positive process ownership before stopping anything.

Verify frozen source/driver/policy:

```bash
git -C "$TFP_REPAIR/candidate-antigravity-31" rev-parse HEAD
git -C "$TFP_REPAIR/candidate-antigravity-31" status --porcelain
shasum -a 256 "$TFP_REPAIR/run-antigravity-pending-31.py"
shasum -a 256 tfp-moderation-service/src/tfp_moderation_service/policies/policy_ai_inference_raw_envelope.yml
```

Require the exact source/hash above and a clean frozen checkout. If source changed, review the diff, commit a confirmed fix, freeze a new source through the existing method and regenerate truthful source attribution. Never relabel an old result with the new commit. Never edit the running frozen checkout.

Inspect the complete150-title canonical selection without creating another registry:

```bash
python3 - <<'PY'
from pathlib import Path
import json
r=Path('/private/tmp/tfp-human-repair-20261207')
data=json.loads((r/'pending-selection-handoff-28.json').read_text())
for browser, config in data.items():
    print('\n'+browser)
    for stage in ('ordinary', 'native'):
        print(stage, len(config[stage]))
        for title in config[stage]: print('  '+title)
PY
```

## 8. How to run the preserved continuation

**Do not run** `scripts/qa/run-human-local-e2e.sh` or `run-human-local-all-browsers.sh`: they explicitly reset TEST databases. Do not call `qa:test:reset`, Prisma reset, seed generators, a full certification wrapper or the deleted `headed-full-application-suite.mjs`. The real canonical Web specs support headed/headless through existing configuration; a new runner is unnecessary.

The prepared finite driver uses the existing source/env admission, actor planning/preauthentication, `E2E_PREPARED=true`, normal service startup, exact Playwright `--grep`/`--list`, immutable context and report generator. It selects150 only. Normal checks are headless; clipboard and genuine location checks are headed. `E2E_UPLOAD_RECOVERY_ATTEMPT=repair21` stays unchanged. No database preparation/reset runner is invoked.

Before dispatch, inspect the live pointer and confirm there is no current controller and no existing `pending-matrix-status-antigravity-31.json`. If that file already exists, this command has already been attempted: inspect actual children/results first. Do not create a new numbered attempt merely to escape a guard.

Foreground execution, recommended while Antigravity owns the task:

```bash
python3 -u /private/tmp/tfp-human-repair-20261207/run-antigravity-pending-31.py
```

For an explicitly supervised background execution, start it once and record the returned PID:

```bash
python3 -u "$TFP_REPAIR/run-antigravity-pending-31.py" > "$TFP_REPAIR/controller-antigravity-31.log" 2>&1 &
echo "Controller PID=$!"
```

Do not run both commands. The private script is a task-specific adaptation of the existing finite coordinator, not an application feature or a new E2E framework. It records terminal state and clears its live controller identity on normal completion. If interrupted, preserve the original status and write a separate terminal observation based on actual child reports/PIDs.

## 9. Monitoring and progress commands

Monitor within this active task. **Do not create cron, an automation, an hourly agent or a recurring monitor**: earlier schedules were removed. Use deterministic status reads; do not repeatedly invoke AI to inspect unchanged logs. While healthy, summarize meaningful case completions/stage changes; while a long block is active, check timestamps and completed action events rather than calling it stuck because no whole test has ended. Stop monitoring once all owned children are terminal and cleanup is verified.

Summary with total/passed/failed/interrupted/skipped/remaining:

```bash
python3 "$TFP_REPAIR/progress.py"
```

Periodic display in a user terminal (stop with Ctrl+C; it only reads status):

```bash
while true; do python3 "$TFP_REPAIR/progress.py"; sleep 60; done
```

Show actual per-browser/stage paths and selected counters:

```bash
python3 - <<'PY'
from pathlib import Path
import json
r=Path('/private/tmp/tfp-human-repair-20261207')
current=json.loads((r/'status.json').read_text())
print('Live state:', current['state'], 'controller:', current.get('controllerPid'))
data=json.loads(Path(current['pendingMatrixStatus']).read_text())
for job in data['jobs']:
    print(job['browser'], job['state'], 'selected', job['selected'])
    for attempt in job.get('attempts', []):
        print(' ', attempt['stage'], attempt['state'])
        print('  log:', attempt['log'])
        print('  report:', attempt['report'])
PY
```

Once started, Chromium's current log will be:

```bash
tail -F "$TFP_REPAIR/antigravity31-chromium/ordinary/execution.log"
```

Use the stage-path command for Firefox/mobile/native rather than guessing. A concise local grep:

```bash
rg -n 'human_action_completed| passed | failed |Error:|TimeoutError' "$TFP_REPAIR/antigravity31-chromium/ordinary/execution.log"
```

Logs may contain private URLs. Inspect locally; sanitize signed query strings, secrets and personal data before quoting anything in chat or committing diagnostics. Do not `cat` secure runtime JSON or email capture.

View the preserved previous HTML report:

```bash
open "$TFP_REPAIR/pending23-chromium/ordinary/report/playwright/index.html"
```

New actual report paths are printed by the stage-path command. Do not open a guessed path or overwrite a prior report folder. A running test with many real moderation jobs/messages can take minutes; compare actual request timestamps, action captures, worker completions and host power before changing a timeout.

## 10. Fixing a newly observed failure

1. Record exact case title/use-case ID, source, browser, actor slot, stage, timestamp, error and original artifact path. Preserve the failed trace/screenshots/context/log.
2. Establish whether it is a product defect, test expectation/selector defect, actor/prerequisite drift, provider failure, host interruption or orchestration admission failure. Confirm by following the real call chain. Do not blame headless mode or quotas without evidence.
3. Trace existing consumers and owners. Fix the shared owner if the defect is shared; do not paste a new helper into every spec. Keep the change minimal and remove a copied driver only when the shared driver fully preserves its assertions.
4. For a possibly committed action, inspect the unchanged journal identity and actual UI/read-only DB state. Use `reconcileHumanAction` only with exact owner/parent/ID/state/checksum proof. A zero visible row does not prove no upload happened. A planned action cannot be cleared, restamped or retried with different inputs.
5. If a test prerequisite moved/changed legitimately, restore it through normal owner forms and verify exact persisted values. Preserve fixed boundary counts. Isolate an independent experiment explicitly where an existing immutable report has a different reason; do not rewrite evidence to fit the new expectation.
6. Implement all confirmed related corrections before the next selected run. Add a focused regression for a real reusable defect; avoid source-string/mirror tests that merely restate the implementation.
7. Run appropriate types/lint/guard/targeted contracts. Commit each confirmed fix with RCA, changed owner, validation and pending runtime in the body. Freeze that new source separately.
8. Let unaffected frozen children finish if safe. Avoid knowingly launching another browser against an already diagnosed bad source. Use orderly process ownership/termination, preserve original outer state and derive terminal observations separately. Do not leave a stopped controller pretending to be live.
9. Generate the next selection from actual failed/not-run leaf results, excluding completed passes unless materially affected. Reuse the newest successful profile/journal/storage from each browser; never copy an older snapshot back over current state.
10. Rerun only those selected cases. No `--repeat-each`, broad retries, `maxFailures=1`, skipped failing assertions or full-suite replay to manufacture a green report.

For raw Playwright construction, keep the existing target-env wrapper, frozen source, secure runtime bindings and source context. Use `--list --reporter=list --grep <escaped exact title selection>` first and compare the discovered count. Actual execution uses `--max-failures=0 --grep <same selection>` so all selected failures are collected. Do not invent a shorter command that omits auth/persistence/source admission or service lifecycle.

## 11. Minimal validation commands after a code change

Run from `tfpphotographers`, with the current reviewed source. These already pass at handoff; rerun them after relevant changes, not as an idle loop:

```bash
cd /Users/hexa/Desktop/tfp-main-orchestator/tfpphotographers
bash scripts/pnpm-node20.sh exec tsc -p tsconfig.playwright.json --noEmit
bash scripts/run-node20.sh scripts/qa/human-e2e-guard.mjs
bash scripts/pnpm-node20.sh exec eslint tests/e2e/human/support/human-evidence.ts tests/e2e/human/support/human-opportunity.ts tests/e2e/human/support/human-report.ts tests/e2e/human/support/human-readiness-data.ts tests/e2e/human/support/human-catalog-engagement.ts tests/e2e/human/opportunity-lifecycle.human.spec.ts tests/e2e/human/quick-request-safety.human.spec.ts tests/e2e/human/readiness-public-member.human.spec.ts
TSX_TSCONFIG_PATH=tsconfig.playwright.json bash scripts/run-node20.sh --import ./apps/api/node_modules/tsx/dist/loader.mjs --test tests/contracts/human-evidence-identity.test.ts tests/contracts/human-opportunity-evidence.test.ts tests/contracts/catalog-resume.test.ts
git diff --check
```

Actual handoff proof: types/lint pass; strict-human guard44specs/127mapped features/249use cases; focused contracts10passed/0failed. Registry counts are source inventory, not runtime passes. API/service/provider changes require their actual affected contract/unit/build checks too; do not infer them from Web types.

## 12. Acceptance criteria — required proof

### A. Safety, source and execution

- [ ] No existing DB reset/seed/migration squash, production/UAT deployment, key/provider/policy change, purchase or recurring schedule.
- [ ] Review3158 remains available; stop/restart only positively owned continuation services when necessary. Preserve DB/storage/volumes/profiles, original failures and private holds.
- [ ] Exact selected count150 admitted on the frozen source, unless an explicitly documented later failed/impacted selection supersedes it. No deleted tests, skips, blanket retries or diluted assertions.
- [ ] Each ordinary actor uses its own real saved profile; guest/other member are independent. No copied auth cookies/tokens, seed-login, direct business API setup or DB writes from test helpers. Intentional auth/security cases are clearly identified.
- [ ] Headless normal checks and headed native/OS checks use the same application/auth/moderation paths. Genuine location/clipboard failure remains failed/blocked if actual device capability is unavailable; do not substitute coordinates or mocked clipboard.
- [ ] Context, API receipt source and harness source agree; wrong-source receipts fail. Never remove or weaken attribution guards.

### B. Exact persistence and media

- [ ] Each positive flow verifies entered/saved text, actor ownership, parent/child relationships, correct status and exact counts through the canonical read-only checker, then reload/revisit/independent visible retrieval.
- [ ] Cancelled/denied actions prove zero unintended records or unchanged exact record IDs/counts. Existing immutable reports/messages/private originals remain unchanged.
- [ ] Uploads verify exact source checksums, original ownership/bytes, normal moderation and actual rendered rendition lineage/pixels. `img.complete`, a nonempty URL or a success toast alone is insufficient.
- [ ] Private resources are checked as owner, allowed participant, unrelated member and guest as appropriate. Public pages cannot expose private originals/notes/evidence; permitted downloads compare actual bytes.
- [ ] Recovery uses the same issued upload identity/bytes through the actual failure/retry flow and produces one intended record/normal processing result. Do not rerun already passing Chromium recovery variants without a material new upload change.
- [ ] Shared10MiB image limits and max5 opportunity images remain unchanged. Other supported file types keep their existing validated policy; image moderation is not malware/document scanning.

### C. Five corrected cases

- [ ] Catalog long-URL/actor evidence captures remain distinct and exclusive; existing listing/entry/action IDs are reused; likes/votes/shares/counts, submissions, normal permissions/moderation and exact image readback pass.
- [ ] Workspace project/delivery/application are reused; localized role-prefixed proposal, role/consent/status/owner/count/bytes pass. Owner and selected member each click their own visible download; outsider sees no file/note. No duplicate delivery or reapplication.
- [ ] Quick Request has two isolated real conversations and exact201+ history/readback, actual modal reporting with cancel/no-write and same duplicate ID, block/stale denial/no new message, unblock receipt, private venue consent, completion and reciprocal reviews. Late lifecycle resume must honor actual terminal states; never force INTERESTED over SELECTED/COMPLETED.
- [ ] Discovery repairs only changed controlled profiles via normal forms, with separate evidence pairs; exact13 results,12+1 pagination, geo/radius/sort/filter preservation, correct owner portfolio/lightbox and exact rendition proof pass. Do not lower expected counts or widen matching policy.
- [ ] Guest report gate and actor4 opportunity/event/contest/profile SPAM matrix pass exact target/surface/reason/comment/IDs; actor1's retained HARASSMENT report remains untouched. Cancellation/focus/duplicate semantics are verified through the shared helper.

### D. Documentation, commits and claim limits

- [ ] Update the existing readiness checklist, journey TODO and canonical RCA with actual source/browser/case counts, duration, failures, fixes, reruns and blockers. No second coverage registry.
- [ ] Preserve original statuses/reports. If an outer status is stale, add an explicit derived terminal observation with actual child result/PID evidence; do not restamp the original as passing.
- [ ] Commit each fix to its owning repository with explanatory title/body; update root gitlink/docs after each. Review the final diff for secrets/unrelated edits. No unrequested push or deployment.
- [ ] Final report distinguishes source/contract passes, actual selected runtime passes and remaining blocked/not-run gates. All original failed slots closed is not a full final-source/host/device/UAT certificate.
- [ ] If any check cannot be honestly completed, give exact blocker, required input/capability and preserved evidence. Never claim100% because types or registry mapping pass.

## 13. Explicit do-not list

- Do not delete evidence/temp directories merely because they are under `/tmp`; these paths contain real actor profiles, private originals and the only resume journals.
- Do not run `git reset --hard`, `git clean -fd`, broad `pkill`, arbitrary schema resets, seed scripts, migrations squash or DB repair writes.
- Do not change v2 moderation policy/thresholds/expected rejection or auto-approve media to pass a test. Do not discard classifier false-negative evidence.
- Do not restore global photo uniqueness or reject a valid run just because another journey used that photograph.
- Do not relax exact saved values/counts/source checks, use conditional pass when data is missing, suppress genuine server/resource errors, force-click obscured UI or skip permissions.
- Do not inject cookies/tokens, mutate browser storage/app DOM to bypass normal behavior, intercept business responses, fabricate geolocation or write business fixtures through API/Prisma/SQL.
- Do not create a duplicate adapter/session/upload/report framework or new runner because a shared helper needs a correction.
- Do not raise production quotas, budgets or timeouts to hide a failure. Diagnose actual provider/host/queue/pool behavior first; keep non-production configuration scoped if a legitimate adjustment is independently justified.
- Do not replay successful suites to inflate confidence. Do not deploy or convert this continuation into a fresh destructive full run.

## 14. Deliver back to the operator

Give a short final result plus links to the maintained files: exact selected totals by browser, passes/failures/blocked/not-run/retries, actual elapsed time, individual fix commits, remaining inputs and site URL. Include one safe progress command if work is still active. Keep admin/email/moderation-recovery, policy false negatives, genuine OS/device, production host/provider commissioning and capacity acceptance separate. Existing twelve production inputs remain owned by the provider inventory; do not invent legal identities or buy infrastructure.

Before declaring completion: verify terminal leaf reports, no orphaned owned controller/browser/services, saved profiles and all original evidence retained, review3158 still HTTP200, final Git state understood, checklist truthful and no production deployment. Finish the work; do not stop at another plan or a source-only green check and call the human journeys complete.
