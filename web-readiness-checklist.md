# ✅ TFP Web — readiness and pending verification checklist

## GlamCollab UAT repair candidate — 2 January 2027

**Not yet a go-live certificate.** The original 42-item audit remains intact;
implementation status, source evidence and marked screenshots are in
[the fix review](qa/uat-review-2027-01-02/fixes/review.html) and
[the issue matrix](qa/uat-review-2027-01-02/fixes/REVIEW.md).

Confirmed code gaps now include safe/nonempty profile inputs, required/reset report
reasons, Settings/Messages navigation, private Follow/Save, entry text edit/withdraw,
workflow-aware status, contextual notices and persisted AI declarations, localized
referrals/time, Hindi UI, consistent counts, delete feedback and actual portfolio
upload progress. The five direct social destinations are operator-confirmed; the
separate Website icon was explicitly declined. Preserve existing attempts,
moderation, legal holds, private sources, OTP/MFA and exact test assertions.

Approved legal operator details will be supplied later. The original unavailable
UAT media card, native GPS/reverse lookup, final deployed SEO/signed-in journeys
and exact TEST-content cleanup still need actual closure. The local QA account
policy acceptance is authorized; browser access became unavailable before completion.
No UAT/production deployment or reset was run. Historical December run states
below must not be read as the current repair's all-pass evidence.

Product candidate: `f419ef0b9`. Apply the additive
`20270102130000_member_library` migration before activating its API/worker.
Web 1,282, shared 333, i18n 342 and focused API 123 checks pass; the account-erasure
subset passes 10 separately (overlapping checks are not added to the API total).
Controlled browser coverage passes 102 portfolio/layout, 24 report/collection/
footer/auth and 2 anonymous-report checks. Build/types/lint, 47 architecture
checks and 91 strict-human guards pass. These results do not certify full human
journeys, deployed UAT media, device GPS or production launch.


## Shared cache ready in source; preserved UAT reruns still active — 15 December 2026

- Configurable90-day gateway cache is merged/pushed: AI09290c3, productaeaf702e3,
  moderation158d40d. Existing [provider guide](tfpphotographers/docs/operations/PROVIDER_PORTS_AND_MODERATION_2026_12_02.md#shared-image-cache--15-december-2026)
  owns configuration,fresh rechecks,cache identity,persistence and coordinated rollout.
- Validation:215AI,147historical-service,9API/manual and4outbox checks pass;
  full workspace/E2E types,lint and strict human guard pass. Each Python suite
  retains one explicit opt-in external/process skip. Human business flows are unchanged.
- No cache activation or runtime disturbance occurred. UAT remains app0516e2b56 /
  AI1608c14; release only after frozen E2E cleanup,with provider bypass and app
  recheck header before enabling the shared gateway cache.
- Original full UAT is terminal159passed/2failed,zero retries/skips/unrun.
  Repair03 uses the same final journal,DB/media/profiles and runs those2 plus1impact.
  Normal UI admin recheck has restored the exact contest; case results remain
  pending at17:09UTC. Actual status is `/private/tmp/tfp-uat-phased-20261215/repair03/status.json`.
  Preserve originals; no recovered pass is inferred from operator recovery or static tests.


## Current two-failure UAT follow-up — 15 December 2026

Original full owner67125/coordinator67708 on frozen444ae9553/app0516e2b56 remains
active with maxFailures0. Preserve every actual leaf, DB/media/profile and journal;
no source swap, reset or overlapping actor stack. DAT004's exact banner request
failed at the external provider (gateway502, retryablefalse), leaving its contest
AI_PENDING; the same stored-image read-only probe now classifies successfully.
MOD003 later fails with PrismaClientInitializationError; historical connection
cause is unproven. Current capacity and connectivity do not establish its cause.

Main/frozen harness86c6572a8 isolates UAT checkpoint DB forwarding on the existing
supervised per-child SSH process and retains bounded Prisma errorCode diagnostics.
319 harness checks,39 runner/checkpoint checks,lint/E2E types and the unchanged
strict-human guard pass. AI main1608c14 adds safe upstream status logs only;67
provider/transport/worker checks and Ruff pass. Neither change alters decisions,
retry classifications, quotas, timeouts or ordinary test assertions. Read the RCA.

Finite waiting owner64787 at `/private/tmp/tfp-uat-phased-20261215/repair03/run.py`
waits for the complete original161 outcomes and owned-process cleanup, then deploys
only validated AI diagnostics, uses the exact normal admin rerun control, and runs
DAT004/MOD003 plus PRO016 as a separate impact. Actual CLI collection verifies3.
It copies the latest final journal only after closure; keeps saved profiles and all
original reports; and fails closed if sources/target/state change. It does not start
actors while waiting. Provider-recovery failure remains BLOCKED while independent
checks run. No new recurring monitor or extra reset. Main watch still follows the
healthy original queue until this finite follow-up starts; then it follows the
focused report. Queued work is not a passing rerun or full-source certificate.

The active moderation path has no90-day decision-cache expiry. Same-image-key
reuse and fresh explicit REPORT_RECHECK are separate; no90-day cache was introduced.

## Current preserved UAT full-run repair — 15 December 2026

Application **0516e2b56** fixes an image-result receipt write that
invalidated the outbox lease, reproduced by a real PostgreSQL completion failure.
Receipt compare-and-set now preserves the claim timestamp; new rechecks, rejection,
holds and transaction rollback remain strict. All103 original image results needed
a five-minute stale reclaim. Existing ignored UAT media settings now use batch10 /
poll1second instead of batch1 / poll10seconds; rendering stays serial and quotas,
leases, retries, source bytes and deadlines are unchanged. See canonical RCA.

The original prerequisite report is terminal0passed/1failed with160 unrun, not
160 failures. Preserve `/private/tmp/tfp-uat-phased-20261215/report` and its original
journal/profiles/media. No second reset or storage deletion. The new canonical
full UAT launcher authenticates the entire selected roster through visible OTP/MFA,
then uses the shared two-lane scheduler with one worker per child. Fresh source-bound
context, exact selection and actual child receipts own status; independent cases
continue with maxFailures0/retries0 while actual readiness dependencies are BLOCKED.
No private success-only prerequisite gate or report/count mismatch is reused.

The first repaired parent authenticated all62 profiles but collected zero cases
because an unset grep became a literal undefined CLI argument. Harness
**444ae9553** defaults unscoped discovery to `.*`; its actual CLI regression now
exercises the no-grep path. App/packages/human-spec bytes are unchanged. Reuse
those62 proven real UI profiles and preserve the zero-case setup failure.

Repair root is `/private/tmp/tfp-uat-phased-20261215/repair02`; use product
`bash scripts/pnpm-node20.sh qa:e2e:watch` and inspect its current actual phase.
All161 console-admitted ordinary cases are requested again on preserved UAT data;
seven real delivered-email cases remain explicitly BLOCKED and never passes.
Preparation/static checks are not passing human journeys. Full lint/workspace/E2E
types,316 harness methods,91 guards,31 focused API/PostgreSQL checks and fresh UAT
CLI positive/negative checks pass. Local/production data and original evidence stay
untouched. No new monitor or automatic reset is authorized. Earlier UAT active
notes below are historical. Runtime completion must be read from actual leaves.

## Preserved 180-pass repair verified complete — 15 December 2026

**183 distinct ordinary Chromium slots pass: 180 retained + 3 recovered**, with
zero retries/skips/interruption. Seven additional distinct impacts pass separately;
PRO016/017 also pass2/2 through the default headless launcher with the owning spec
selecting a visible browser. Actual native GPS/map/save/reload/persistence passes;
manual GPS verification is not required on this local setup. Other devices and
providers still require their own proof. Original180/3 reports remain immutable.

Application **0e0af2ae4** fixes the staging optional-argument shift and records an
exact consumed-image decision receipt in the existing result outbox transaction.
Worker retries resume that decision; new rechecks still require fresh inference,
and rejection/holds remain enforced. The transient PrismaP1001 origin is unproven.
Harness **76f5474a0** owns native visible-browser mode without changing assertions.
Full build/lint/types,316 harness checks,91 guards,31 focused API/PostgreSQL checks,
12 C/F readiness outcomes and the native-mode contracts pass. Read canonical RCA.

Independent closure revalidates every exact selected identity and source-bound
report: `/private/tmp/tfp-local-phased-20261215/repair01/verified-closure.json`.
Canonical watch follows its terminal `verified-status.json`. Controllers28687 and
57547 and owned runtime listeners have exited; no new monitor or queued job remains.
This is preserved continuation across source versions, not a full new-source replay
or UAT/production certificate. Preserve DB/media/profiles/latest journal and all
original evidence/frozen checkouts. No reset/seed, migration, authentication bypass,
weakened assertion/timeout/quota, deployment or UAT/production change occurred.
Older active-status and unresolved local GPS notes below are historical.

## Current phased local Chromium run — 15 December 2026

The new flow is committed/pushed on product main **8d4ca75fc**. Its frozen checkout
is `/Users/hexa/.codex/worktrees/tfp-local-phased-20261215/tfpphotographers`;
full packages/API/Web build, lint/workspace/E2E types, **315 harness checks**,
**91 strict-human guards**, real PostgreSQL 36/36 (extended pipeline/lock suite
20/20), 10 controlled C/F browser outcomes and 11 actor contracts pass.
These are scoped checks, not full business-suite success.

Finite parent **45089** runs **all 183 ordinary Chromium slots**, zero retries,
maxFailures=0 and two bounded lanes. The one authorized local TEST reset passed
at **03:19:47.894 UTC**: **1 admin / 0 business / 0 media / 0 moderation**. No local
DB/storage backup or media deletion. Fresh members/profiles are now created and
authenticated through normal visible signup/onboarding/OTP/MFA; 69 real browser
profiles are planned. Actor count is determined by coverage, not limited to six.

Creation submissions drain before exact owner-bound moderation/media readiness,
original byte/lineage/privacy checks and participant actions. The two admin creation
lanes reuse separately UI-authenticated jars, while pagination retains 21 records
under one owner. Queued work has the unchanged bounded wait; terminal failures
fail, and actual dependent slots become BLOCKED rather than cascading. Independent
cases continue. No business seed, forced approval, injected auth or weakened checks.

Actual run root: `/private/tmp/tfp-local-phased-20261215`. Product
`bash scripts/pnpm-node20.sh qa:e2e:watch` follows setup, then the canonical parallel
child and its actual leaves. Preserve the new DB/media/profiles/journal and every
original failure/report; no second reset or overlapping owner. No new recurring
monitor. UAT/prod stay untouched. UAT repair02 is terminal **2 passed / 3 failed /
1 interrupted / 20 unrun**; older active notes below are historical. Actual native
GPS remains an unresolved manual/device gate, never manufactured coordinates/pass.

## Current preserved UAT repair — 15 December 2026

Original full target run d7370c207 is terminal **149 passed / 19 failed**, zero retries/
skips/unrun. Main `897abf192` fixes shared collage refresh/byte readiness, hidden
notification title lookup, contest publication baseline and admin pageshow input
reset. Explicit console UAT excludes only seven real-delivery journey titles and
reports them BLOCKED; 249 mapped cases remain intact. Real delivery is a separate
manual production gate, never console evidence. 314 harness checks, 91 guards,
1,094 Web tests, full lint/workspace/E2E types and focused C/F regressions pass.

UAT release `20261215T020313Z-897abf19` is deployed and standard stack verification
passes. No reset/seed or R2/B2 deletion; same profiles/journal/data retained.
Finite parent **71162** owns 26 failed/direct-impact checks on frozen `897abf192`. Original
repair01 had a malformed private selection regex and executed zero cases; it is
preserved. Repair02 validates regex before launching. Actual status:
`/private/tmp/tfp-uat-fresh-20261214/repair02/status.json`.
Use product `bash scripts/pnpm-node20.sh qa:e2e:watch`; actual leaves own counts.
maxFailures=0, retries=0 and one worker; no new recurring monitor or overlapping owner.

The operator approved the test-browser OS location permission; Computer verified
Google Chrome for Testing Location Services ON. The unchanged actual GPS rerun
still fails 1/1 with Select manually. This remains unresolved device/provider proof,
never a manufactured pass. The user permits manual verification if automation
cannot obtain real coordinates. The remaining queue continues. Preserve original
149 passes/source-specific reports; they are not a full newer-app certificate.
See the canonical RCA/runbook for evidence and runtime boundaries.

## Current fresh UAT execution — 14 December 2026

The operator explicitly authorizes one new UAT-only admin reset and full Chromium
human execution with **no stop on case failure**. Frozen/deployed source `d7370c207`
is active; the reset receipt proves 1 admin and 0 business/media/outbox/moderation rows.
Existing R2/B2 objects and all original reports are preserved; local/production
remain untouched. Parent **48452** adopts that completed reset and authenticates fresh
actors normally. Never restart the reset controller or edit active frozen source.
Actual CLI selection is **168 blocks / 220 mapped** use cases, not the older 150. Canonical
target launcher uses maxFailures=0, retries=0 and one worker; the two-lane scheduler's
first-failure dependency policy is unchanged. Setup is not a business pass.
Status: `/private/tmp/tfp-uat-fresh-20261214/uat/status-execution.json`;
product `bash scripts/pnpm-node20.sh qa:e2e:watch` follows actual leaves.
See [UAT runbook](tfpphotographers/docs/operations/UAT_CURATED_HUMAN_RUN_2026_12_02.md) for recovery, startup-race evidence and admission limits. No new monitor.
The earlier local GPS permission blocker remains unresolved; do not fake location
or grant sensitive OS access without the pending explicit confirmation.

## Current native clipboard repair — 14 December 2026

Original actor continuation is terminal **34 passed / 1 failed / 148 unrun**,
zero retries/skips. CON031's true keyboard paste ran headless despite its native
clipboard requirement. Frozen harness **68f916957** declares the visible-browser
requirement in the owning spec through standard Playwright `test.use`; both primary
and saved actor contexts consume it. The scheduler preserves caller mode. Assertions,
media, source IDs, permissions, quotas and timeouts stay unchanged.

The unchanged failed case now passes **1/1**, zero retries/skips. **35 distinct
ordinary slots pass; 148 remain.** Finite parent **17442** verified both additional
headed-mode boundary impacts **2/2 passing** and now owns canonical continuation of
the148 with all35 exact ordinary passes retained once. Additional impacts stay separate from the183-slot
ledger. Keep source68f916957 frozen and preserve all DB/media/profiles/journals,
original failures and reports. No reset, seed, deployment or new recurring monitor.
Actual status: `/private/tmp/tfp-local-two-lanes-20261214/clipboard-recovery04/status.json`;
product `qa:e2e:watch` follows it or the active canonical child.
Full lint/workspace/E2E types, unchanged91 guards and310 harness checks pass,
including real socket/native clipboard checks in primary and saved actor contexts.
Startup/static proof is not full-suite success; inspect actual leaves.

Gemini's rootGEMINI.md changes were reviewed and preserved, with the prerequisite
self-reference corrected and intended user/security behavior distinguished from
observed code. Git inspection works with a command-local fsmonitor override; no
Git reset, rebase, global configuration change or data cleanup was needed.
See the canonical [RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md)
for evidence and the shared browser-mode contract. UAT/production stay untouched.

## Current local continuation admission repair — 14 December 2026

The setup blocker is repaired on frozen harness **24bcd7c7f**. The complete
25-author real UI/upload/lineage/pagination impact passes **1/1**, zero retries/
skips. **34 distinct Chromium slots pass; 149 remain.** Source-bound prior
admission and the reusable creator cohort are shared SSOT owners. Full lint/
workspace/E2E types, 309 harness checks, 91 guards and 9 actor contracts pass.
Read the canonical [RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md)
for exact evidence, original zero-case setup failure and security-state nuance.

Finite parent **87097** owns the preserved full continuation under
`/private/tmp/tfp-local-two-lanes-20261214/actor-recovery03`.
Use product `bash scripts/pnpm-node20.sh qa:e2e:watch` for actual leaves. Preserve
all TEST data/media/profiles/journals, original failures and frozen sources;
no seed/auth shortcut, reset, weakened assertion/timeout/quota, new monitor,
production change or overlapping controller. UAT remains separately closed150/150.

The requested comprehensive [Gemini prompt](tfpphotographers/prompts/gemini-e2e-documentation-reconciliation.prompt.md)
requires code-first verification, confirmed fixes, stale-doc reconciliation,
rootGEMINI.md updates and justified comments without disturbing active ownership.
Product main **c50f0ae40** contains the code24bcd7c7f and subsequent handoff/docs;
active application source stays205d62ddd. Static checks/startup are not full-suite success.

## Preserved local contest closure and tooling repair — 14 December 2026

Original worker-isolation continuation is terminal **31 passed / 1 failed /
151 unrun** of 183 Chromium blocks, zero retries/skips. The earlier rendition
prerequisite passes. The new failure is a stale closed-voting UI expectation:
actual stale vote HTTP409, exact unchanged counts and no winner already passed;
closed pages omit reaction forms and show shared localized copy. Frozen harness
**051dd6ede** shares that exact closed-state assertion with the winner lifecycle.
The failed natural-completion case now passes **1/1**, zero retries/skips, with
actual paired evidence visually reviewed. Thus **32 distinct passes** are verified.

Finite parent **67994** owns direct winner-lifecycle impact, then conditional
continuation of the remaining 150 slots with all 33 exact passes retained if the
impact passes. No concurrent actor stack or replay of unaffected passes. Later
browser profiles remain conditional on Chromium closure. Preserve the same TEST
DB/media/profiles/journal and every original failure; no new Chromium reset or
weakening of quotas/authentication/MFA/timeouts/first-failure policy.
Current private root: `/private/tmp/tfp-local-two-lanes-20261214/contest-recovery02`.
Use product `bash scripts/pnpm-node20.sh qa:e2e:watch` for actual leaf outcomes.

All eight reported tooling failures are fixed against existing canonical owners:
54 session checks, 37 process/aggregate checks, 308 harness checks, 91 strict-human
guards, 7 shared pending-auth tests, full lint/workspace/E2E types pass. No native
app behavior or test flow changed. The supplied Gemini recommendations are
reconciled in the canonical RCA: no direct business seed, test-session shortcut,
automatic retry, blanket diagnostics exclusion, arbitrary 4–8 shared workers or
lost paired evidence. All real human flows and coverage IDs remain. The registry
has 249 mapped cases: 242 local-capable, 7 actual-delivery target-only; 29 cases
omit target capability. These are not executed all-pass certificates. UAT150
closure remains separate; its data and production remain untouched. No new monitor.
Product main **7d95ddf4e** includes code051dd6ede plus accurate authentication and
artifact documentation; frozen execution remains051dd6ede on unchanged app205d62ddd.

## Preserved local worker-isolation repair — 14 December 2026

Original local two-lane Chromium is terminal **4 passed / 1 failed / 178 unrun**
in 183 selected blocks, zero retries/skips. Same-database workers on different
ports read different source storage directories; exact original bytes exist.
Read the canonical RCA. Product main **06c29f84e** now checks all known service
consumers by database before cleanup/reset, shares absolute configurable storage
across API/AI/image roles, binds child storage identity, and scopes AI cleanup to
the selected DB. Full lint/workspace/E2E types and **307 harness checks** pass.
Seven focused policy/isolation checks pass. The broader session-env scan has eight
unrelated failures reproduced unchanged on pre-fix main; they are not hidden.

Only verified stale TEST groups were stopped. Existing operator tooling recovered
one exact rendition job (1 processed / 0 failed), then normal owner UI resubmission
proved APPROVED/PUBLISHED with unchanged title, description and image key. This
operator recovery is separate from business E2E success. Local data/media/profiles
and original failures are preserved; no new Chromium reset, quota/policy/timeout
change or weakened assertion. UAT/production and the separate review DB stay intact.

Finite parent **5807**, frozen harness **06c29f84e**, resumes the unchanged failed
prerequisite before unfinished cases through the shared two-lane runner. Four exact
guest passes are retained once. Later browser profiles remain conditional on the
first browser succeeding and keep their normal isolated fresh-baseline behavior.
App source is unchanged from **205d62ddd**; no app/packages code changed. Current
run root: `/private/tmp/tfp-local-two-lanes-20261214/recovery01`.
Monitor `bash scripts/pnpm-node20.sh qa:e2e:watch` from the product folder, or
`tail -f /private/tmp/tfp-local-two-lanes-20261214/recovery01/execution.log`.
Startup/session checks are not passing business cases. No new recurring monitor.

## Fresh shared two-lane local matrix — 14 December 2026

The operator stopped the one-worker local attempt and authorizes another admin-only
local TEST reset for a performance check. Frozen **205d62ddd**, controller **96989**,
now runs Chromium, Firefox, mobile Chromium and WebKit sequentially with at most
two safe business lanes per browser. One shared scheduler owns local/UAT ordering,
journal isolation, dependency holds and concurrency. No pilot subset is substituted.

The fresh baseline passes 1 admin / 0 business/media/moderation. All 69 real UI
profiles are authenticated. Actual Chromium discovery retains
**183 cases**; coordinator **930** proves maximum concurrency **2**. The four guest
cases pass concurrently with prerequisite creation; full runtime closure is pending.
Full lint/workspace/E2E
types, shell syntax and 302 harness checks pass. A setup-only relative-path failure
executed zero business cases and remains preserved; actual nested config collection
now passes. Stop-on-first-matrix-failure is enabled to hold later resets on failure.

Run: `/private/tmp/tfp-local-two-lanes-20261214/attempt02`.
Monitor `tail -f /private/tmp/tfp-local-two-lanes-20261214/attempt02/execution.log`
or `bash scripts/pnpm-node20.sh qa:e2e:watch` from the product folder. The watch
shows actual active/max lanes once scheduling starts. Lane timing/max-concurrency
fields support performance review; the interrupted baseline cannot prove a full
speedup percentage. UAT/production remain untouched and no recurring job is added.

## UAT Chromium ordinary complete — 14 December 2026

**150/150 distinct ordinary cases passed**, with **0 failures, retries, skips,
interruptions or remaining cases**. Finished **09:02:24 IST (03:32:24 UTC)**.
Final read-only verification revalidates all 17 source-bound report contexts and
all 9 recent failed/impacted reports against actual canonical discovery, preserving
every original failure. Latest harness `cbfa4ef11` passes the complete 25-author
contest case and both impacts, then 46/46 remaining cases. Accounting is exact:
102 retained + 48 new ordinary passes; additional impacted reruns do not inflate 150.

App stays `ad79561a8`; all UAT DB/R2/B2/profiles/sessions/journals remain intact.
No reset, seed, deployment, quota/policy/timeout change or weakened assertion.
This is a preserved same-app continuation across verified harness sources;
newer app versions and separate privileged/device/email/production gates retain
their own verification requirements. See the canonical [RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md).

Final private evidence: `/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/contest-mfa-recovery-01/closure.json`.
Controllers and owned browsers are closed. The completed hourly job was deleted.
`bash scripts/pnpm-node20.sh qa:e2e:watch` now shows terminal COMPLETED; no replay
or replacement monitor is queued. Earlier active snapshots below are historical.

## Expired administrator MFA recovery — 14 December 2026

The prior continuation is terminal **102 passed / 1 failed / 47 unrun**, zero
retries/skips. Contest creation correctly denied MFA 61572seconds old against the
unchanged 12-hour gate. Frozen harness **`cbfa4ef11`** now visits the guarded admin
workspace, completes its visible authenticator challenge when needed, and then
fills the direct/hub contest form. No token injection, expiry relaxation or retry.
Full lint/workspace/E2E types and **298 harness checks** pass, including actual
browser controls for expired/fresh MFA and non-administrator denial.

Finite controller **70842** reruns the failed full 25-author contest pagination/
image-lineage case, then both direct impacts and the remaining ordinary selection.
The 102 prior passing slots and all original failures remain preserved. The admin/QA
impact advances one of the 47 pending slots; the unsafe reference rerun is separate
evidence. After those pass, 46 ordinary slots remain. Full runtime closure is pending.
Stable status: `/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/contest-mfa-recovery-01/status.json`.
Monitor from the product folder: `bash scripts/pnpm-node20.sh qa:e2e:watch`.
App `ad79561a8`, UAT DB/R2/B2/profiles/journals and all permissions stay unchanged.
The hourly same-chat job stays active with current-status instructions; no new job.

## Recovered signed R2 image and preserved continuation — 14 December 2026

The prior continuation reached **97 passed / 1 failed / 52 unrun**, zero retries/
skips. The activity-tabs case completed its business assertions, then failed
secondary-page diagnostics on an R2 image transport error. Trace proves the exact
signed URL subsequently returned 200 with 372001 JPEG bytes. The primary recovery
classifier recognized only B2, and secondary pages did not share it.

Frozen harness **`74c8657c3`**, merged into main, shares one stricter tracker across
both page types: HTTPS B2/R2 image GET, later exact complete URL, finished transfer
and fully decoded body. Unrecovered errors, 304s, changed signatures, failed/corrupt
bodies and HTTP failures cannot pass. Full lint/workspace/E2E types and all 297
harness checks pass, including actual Chromium socket-drop recovery and three
negative browser outcomes. No application deployment or assertion relaxation.

The failed activity-tabs case and both private-media impacts pass **1/1 each**,
zero retries/skips. Finite parent **34190** owns continuation **36760**, running the
remaining **52** with **98 distinct ordinary passes** retained. Original 97 passes
count once; impacted reruns are additional evidence. UAT DB/media/profiles/journals and original failures remain.
Stable status: `/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/signed-image-recovery-01/status.json`.
Monitor from the product folder: `bash scripts/pnpm-node20.sh qa:e2e:watch`.
The existing hourly same-chat repair/check job remains active. Full closure awaits
actual failed/impacted and pending leaf results; production remains untouched.

## Private-file guest 404 repair — 14 December 2026

Original UAT continuation stopped **89 passed / 1 failed / 60 unrun**, zero
retries/skips. Its first-failure safeguard deliberately held the remaining cases;
there was no automatic repair job. The failed private-image case opened its parent
as a guest before publication completed (guest 404 at 15:48:51.476 UTC; parent approval
event at 15:48:52.989 UTC). Owner visibility during review was mistaken for readiness.
See the canonical [RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md).

Frozen harness **`ae1e7f5ea`** now requires the exact parent to be APPROVED/PUBLISHED
through the existing read-only checker before the private upload, then asserts
rejection leaves that parent unchanged. All original checks, waits and permissions
remain. Full lint/workspace/E2E types and 295 harness checks pass. Application
`ad79561a8`, all UAT data/media/profiles/journals and original 89 passes stay intact.

The failed case and both neighboring checks pass **1/1 each**, zero retries/skips,
including all original assertions and the stronger parent-state checks. Finite
parent **6910** owns controller **9996**, now running the remaining **59** with
**91 exact passing slots** retained across 150 distinct admitted slots.
The already-passing download rerun is additional evidence, never a duplicate slot.
Pending runtime closure remains explicit. Monitor from the product folder:
`bash scripts/pnpm-node20.sh qa:e2e:watch`.
Stable status: `/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/private-file-approval-01/status.json`.

The explicitly requested hourly same-chat job is ACTIVE, ID
`3b1caa85-1a24-4ec1-8add-1684bf3c6f55`. It avoids overlapping active work, repairs
confirmed causes without weakening checks or resetting data, and pauses after all
150 distinct admitted slots plus impacted reruns actually pass. No production change.

## UAT OTP receipt failure and preserved repair — 13 December 2026

- Original parallel attempt: **6 passed / 1 failed / 143 unrun**, zero retries.
  `WEB-E2E-SEC-007` passed the real expired-auth rejection but could not obtain the
  fresh sign-in receipt. The API spool contains both emitted codes; the laptop's
  alive idle SSH tail stopped forwarding after the first sign-in. Exact network
  idle-drop cause is unproven; stale transport and missing local bytes are proven.
- Frozen harness **`ae60dd049`** uses bounded authenticated snapshots of genuine
  UAT receipts, with exact append-only bytes, no output of codes and fail-closed
  rewrite/conflict/transport guards. Actual remote/local byte parity, full
  lint/types and **295 harness checks** pass. No product auth policy changes.
- The six passing source-bound leaves remain retained. Multiple original context/
  report admission verifies all **150 slots = 6 prior passes + 144 failed/pending**
  without repeat or omission. The original failure is immutable.
- The unchanged failed case passes **1/1**, zero retries/skips, in **629.4 seconds**
  on the same UAT data/sessions, app `ad79561a8` and frozen harness `ae60dd049`.
  The ten-minute wait, expired-auth rejection, fresh OTP and actual QA-account
  deletion all pass. A setup-only missing mirror host binding executed zero cases;
  its receipt remains retained before the corrected run, without another reset.
- Controller **97133** now runs the other **143**, retaining seven exact passes.
  Discovery proves **150 distinct slots**, without duplicate or omitted cases.
  Parent **86082** owns the healthy bounded receipt mirror. Original 6/1/143 stays
  immutable; the repaired aggregate is separate from a single-source certificate.
- Pending: all unfinished ordinary journeys and their actual terminal outcomes.

At **11:35 UTC** the resumed aggregate is **12 passed / 0 failed / 138 remaining**,
zero retries/skips. The original six passes and repaired expiry case are retained;
five more existing journeys have passed. This is a continuing source-bound run,
not a full-suite completion certificate.

Monitor: `bash scripts/pnpm-node20.sh qa:e2e:watch` from the product folder.
Stable status: `/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/receipt-recovery-01/status.json`.
UAT DB/media/profiles and original reports remain preserved. No reset, new seed,
weakened check, lowered wait, provider/quota change or application deployment.

## Safe two-lane UAT continuation — 13 December 2026

- [x] Preserve the original 0-pass/1-failure/149-unrun attempt and all created data.
  Trace identifies a private-hop 502/ECONNRESET; API/Web stayed healthy with zero
  restarts. The failed boundary signal interrupted JSON reporter completion;
  original progress, trace and error context remain available.
- [x] Reproduce stale socket reuse with actual TCP/HTTPS and fix only the private
  hop. Genuine upstream errors and reset failures still fail; POST runs once.
- [x] Add a two-child UAT scheduler using existing canonical one-worker runners,
  separate journals and existing UI-authenticated administrator profiles. Its
  discovery gate retains all 150 ordinary slots without duplication or omission;
  source mismatches, conflicts and a third worker are rejected.
- [x] Full lint, workspace/E2E types, **293 harness checks**, updated target
  contracts and an actual Chromium two-profile isolation control pass.
- [x] Start source-pinned harness `169c89585` on the same UAT data, profiles and
  deployed app `ad79561a8`, from test 1. The prerequisite passed **1/1**, zero
  retries/skips. Its normal runner closed before controller **57478** started
  the other 149 on frozen harness `626e7f8e3`; old owned processes are closed.
- [x] Actual read-only UAT discovery verifies all 150 and every planned child.
  JSON reporter files keep structured collection separate from the resolver's
  stdout banner; the regression CLI includes that real banner boundary.
- [x] One existing real UAT guest journey passes concurrently with the active
  prerequisite, zero retries/skips. This focused concurrency diagnostic remains
  separate from the full 150-case results; it does not certify the whole suite.
- [x] Actual full-selection progress at **10:51 UTC**: **6 passed / 0 failed /
  144 remaining**, zero retries/skips. The four guest cases all pass while the
  shared prefix runs; the exact retained prerequisite counts once. Guest journal
  bytes/structure remain unchanged. The real recent-auth expiry wait remains.
- [ ] Full 150-case closure remains a runtime gate. Focused concurrency and static
  checks do not certify the complete suite or establish a whole-run speedup.

The scheduler overlaps four independent guest documents with the shared prefix,
then opportunity/event catalogue creation after creator setup. Other shared-state
work keeps its original order. It permits at most two concurrent children; each
child's Playwright log still says one worker. No database/media reset, repeated actor
bootstrap, quota/provider change or application deployment occurs in this repair.

Current monitor: `bash scripts/pnpm-node20.sh qa:e2e:watch` from the product folder.
Stable explicit status:
`/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/parallel-continuation/status.json`.
It forwards to the active two-lane coordinator. Original
failure receipts and distinct application/harness revisions remain authoritative.

## Fresh hybrid UAT run active — 13 December 2026

The operator explicitly authorizes clearing UAT R2/B2 test data, an admin-only DB
reset and all 150 admitted ordinary Chromium blocks. Computer's direct Chrome
access verifies Backblaze caps: 15 KB downloaded today / 1 GB daily, and 3 GB / 10 GB
storage at observation. No cap is exhausted and no account-wide setting is changed.
The generic `STORAGE_PROVIDER=backblaze` names the compatible adapter: actual private
endpoint/bucket is R2 `tfp-app-uat-private-temp`, public renditions use B2
`tfp-app-uat-public`. The earlier private storage doctor exercised R2, not B2.

The three scoped UAT buckets are verified empty, including B2 historical versions,
delete markers and unfinished multipart uploads. Production/backup buckets remain.
The operator declined the new DB backup; its dump was removed. Old test reports
remain for RCA. Setup receipts stay private under the current run root.

The single reset completed at **09:15:34 UTC**, baseline **1 admin / 0 business,
media, outbox and moderation rows**, with worker grants restored. Actual source is
deployed/clean frozen `ad79561a8`, en_US master, R2 private/B2 public, unchanged finite
8/month / 4 active allowances, and enabled 3000 global / 240 auth / 600 upload limits.
The healthy service graph precedes fresh real UI OTP/MFA and 61 saved profiles.
All 150 ordinary blocks are selected; 17 local-only blocks remain excluded.
One worker, zero retries, stop at the first failure, no new recurring monitor.

Canonical status/watch:
`/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/status.json` via
`bash scripts/pnpm-node20.sh qa:e2e:watch`. Authentication/startup is not a case pass.

Setup-only stops remain preserved: the audit-retention worker wrote new R2 archives
between the initial inventory and shutdown, so deletion now inventories after
quiescing writers. The general target wrapper required deliberately stopped AI
services; offline maintenance instead uses existing DB-only admission helpers.
A preserved working receipt collision stopped before reset; an early health probe
also stopped after reset but before execution. The execution-only continuation
adopts the verified baseline without another reset. Strict emptiness, target,
permission, OTP, source, image and persistence checks remain unchanged.

## Architecture fixes and requested fresh UAT run — 13 December 2026

Main `ad79561a8` resolves all three architecture-lint violations through existing
Web URL/route-policy helpers and composition-root injection of SES feedback
persistence. Both oversized-file caps are tightened; no lint exemption or response
contract change. Full lint/types, 1,085 Web tests, three SES persistence methods,
271 harness methods and four affected real-browser journeys pass. Actual HTTP
probes verify canonical redirects and unauthenticated-feedback rejection. Original
shared-build race failures and the corrected notification fixture remain recorded
in the [canonical RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#architecture-closure-and-ordinary-continuation--13-december-2026).

The preceding ordinary continuation is terminal **54/54 passed**, zero failures,
retries or skips. Original 112/1, the passing repair and this continuation stay
separate; every original slot has passing evidence, not one final-source full run.

Latest operator instruction authorizes a fresh UAT admin-only reset, normal UI
authentication and all UAT-admitted Chromium ordinary cases. Local and production
data are excluded. The current UAT release/configuration is checked live; a new
48,986,156-byte recovery dump passes archive inspection and SHA-256 verification.
All six B2 storage doctor operations pass, and the stale en_IN master override is
prepared as en_US. Application-only deployment preserves old releases and B2 data.

Release `20261213T081916Z-ad79561a` is now deployed. All eight units and six
loopback health endpoints pass; authenticated OpenRouter readiness and matching
application/AI/collage DB identities pass. Actual API/worker bindings show en_US,
B2, opted-in console OTP, seed-login disabled and enabled rate limiting. Existing
8/month / 4 active limits and 3000 global / 240 auth / 600 upload ceilings remain.
Real Playwright collection verifies 150 target ordinary blocks and 17 local-only
exclusions. No new test has executed and no new reset has occurred.

The reset/full run is still gated on current Backblaze billing/download-cap
information: historical unpaid 1 GB/day capacity blocked the earlier full run and
console access is unavailable in this chat. Operator information is requested.
Private readiness status:
`/private/tmp/tfp-architecture-uat-20261213-f5d2/uat/status.json`.
The canonical `qa:e2e:status` / `qa:e2e:watch` pointer now shows this explicit
BLOCKED state with 0 executed / 150 remaining. It starts no reset or test itself.

## Contest-directory repair and pending-only continuation — 13 December 2026

The `1c68578cc` ordinary run is terminal **112 passed / 1 failed / 54 not run**,
zero retries/skips. The 25-author contest pagination case selected a declared
member that ordinary authentication preflight omitted. Main `52058d198` shares
the deterministic author selector between preflight and the existing journey;
normal UI authentication and every guard/assertion remain enforced.

The exact failed journey now passes **1/1 in 3.1 minutes**, zero retries/skips,
on the same DB/storage/profiles. All 25 original author identities remain unchanged;
pagination, actual image bytes, history/reload and winner checks pass. Nine focused
contracts, 271 harness methods, guard 91, workspace/E2E types, full build and
changed-file lint pass. Three architecture-lint violations reproduce on unchanged
baseline main; see the [canonical RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#contest-directory-actor-admission-mismatch--13-december-2026).

Only the 54 original unexecuted ordinary blocks continue on a separate clean
checkout of committed main `52058d198`. Same DB/storage/profiles, no reset or
replay of the 112 passes. Status:
`/private/tmp/tfp-chromium-rca-restart-20261213-u5b7hli1/pending54/status.json`.
Use `qa:e2e:status` / `qa:e2e:watch` for actual changing counts. The original
112/1 report and the focused dirty-candidate repair remain separate evidence;
there is no full final-source certificate. User catalog edits stay preserved.

## Authoring-region RCA and full Chromium restart — 13 December 2026

The isolated `2a17a657e` run stopped at 36 passed / 1 failed / 130 not run. It
resolved the source-drift cascade and exposed a separate product defect: English
content authored in India inherited US geography from the en-US master, so its
regional translation job was never created. Main `1c68578cc` preserves actual
authoring country independently of master locale and omits redundant same-language
translation targets. No schema, provider, quota, assertion or timeout change.

Focused real-UI publishing rerun passes 1/1 in 55.7 seconds, including real Hindi
translation. Stored metadata is en_US / IN, with a completed primary hi_IN job;
Computer Use verified the rendered Hindi heading/image. API 1,692 + isolated
outbox 5, Web 1,075, native 821, shared 330, i18n 145, harness 212 and guard 91 pass.
The [canonical RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#master-locale-geography-and-missing-translation-jobs--13-december-2026)
owns details and original evidence. The focused candidate is diagnostic, not a
spliced full-suite pass.

Full controller 6894 rebuilt clean main `1c68578cc`; provider/capacity admission
passes. The single 04:49:03 UTC reset baseline is verified: 1 admin and zero
business/media/moderation. Actual API settings confirm en_US master / IN default
market, enabled finite rate limits, retained global 100,000 and 8/month / 4/active
allowances. Fresh UI authentication precedes the same 167 ordinary blocks.
Current status: `/private/tmp/tfp-chromium-rca-restart-20261213-u5b7hli1/attempt03/status.json`.
Use canonical status/watch for changing outcomes; startup is not a business pass.

Read-only pipeline verification at 05:25 UTC confirms the in-house M2M100 path:
78 completed translation requests and 78 applied results, with 156 completed
Hindi/Arabic cache fields and no pending, retrying or failed translation events
at that observation. All sampled approved opportunities (23), events (6) and
contests (22) have persisted Hindi titles/descriptions. The public Hindi heading
also renders correctly. This verifies the configured pipeline, not linguistic
quality for every supported UI language. Private proof is
`/private/tmp/tfp-chromium-rca-restart-20261213-u5b7hli1/attempt03/translation-pipeline-proof.json`.

At 05:30 UTC Chromium remains running: 22/167 passed, zero failures/retries/skips.
The operator takes over monitoring with `qa:e2e:watch`; leave the healthy run
active. It stops at the first failure. No recurring monitor or automatic reset.
The user's separate catalog corrections pass validation, types and 145 i18n
tests; they remain preserved outside this frozen source.

## Source-drift RCA and isolated Chromium restart — 13 December 2026

The preceding run stopped at 0 passed / 40 failed / 127 not completed. All six
runtime ports are clear. The common cause is mid-run source drift: 91 translation
catalogs changed after context creation. An in-memory replay of their committed
bytes, without changing the user's files, exactly reproduces the original SHA-256
input fingerprint. The integrity guard is correct and remains enforced.

Main `2a17a657e` makes the persistence subprocess preserve that exact safe diagnostic.
25 subprocess/contract checks, 212 harness checks, guard 91, E2E types and lint pass.
See the [canonical RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#local-chromium-source-drift-and-requested-restart--13-december-2026).
The restarted 167-block Chromium selection uses a separate clean checkout of main,
retained local media, configurable 8/4 quotas and a fresh admin-only TEST reset.
Stop at the first failure for diagnosis; never count remaining tests as passes.
UAT/production and the unrelated translation edits remain untouched.

The isolated full build passes. Attempt01 preflight found the local v2 service
absent on 7001 and stopped before reset/tests. HTTP-only service 74650 restores
authenticated readiness with the unchanged YAML hash; no historical DB worker.
Controller 74765/attempt02 has verified the fresh 03:34:26 UTC baseline: 1 admin,
zero business/media/moderation. Fresh UI authentication is active. Actual status:
`/private/tmp/tfp-chromium-rca-restart-20261213-u5b7hli1/attempt02/status.json`.
Use `qa:e2e:status` / `qa:e2e:watch` for changing outcomes. Startup is not a pass.

## Configurable quotas and fresh Chromium execution — 13 December 2026

Product main `adbeed8c9` preserves configurable allowances, adds shared quota and
UTC renewal copy, bounds policy caches at month rollover and updates the existing
quota journeys. Local/UAT FREE limits are 8/month and 4/active; local global rate
capacity retains 100,000. Production policy is unchanged. C/F/WebKit 12/12,
212 harness checks, 9 corrected API quota/cache/telemetry checks and isolated
outbox 5 pass. See [launch review section 14](LAUNCH_READINESS_REVIEW_2026_12_12.md#14-configurable-quotas-and-requested-fresh-chromium-run--13-december-2026).

The operator authorizes discarding the two setup-only local attempts, recompiling
latest main, one reset of `tfp_photographers_test` to admin only, fresh UI actor
authentication and 167 ordinary Chromium blocks. No UAT/production reset, storage
deletion, automatic backup, bypass or recurring monitor.

Latest-main full build and provider/database-capacity preflight pass. The single
reset baseline at 03:03:18 UTC is verified: 1 admin and zero business/media/moderation
records. Controller 50651 starts fresh UI authentication on frozen `adbeed8c9`.
Actual API process values confirm 8/4 allowances, rate limiting enabled, global
100,000, auth 240 and telemetry/upload 600. Exact selection is 167 blocks / 221
business contracts / 39 specs. Canonical status:
`/private/tmp/tfp-local-chromium-main-fresh-20261213-7j7eh36b/status.json`.
The status/watch command owns changing totals; setup is not a passing business suite.


## Four-commit review closure — 13 December 2026

Product `c83fe8aa7` fixes public legal/onboarding policy navigation, shared visible
E2E acceptance, the eight-slot certification/WebKit UAT transport and transient
SNS certificate-stream classification. Focused C/F/WebKit is 12/12; Web 1,075,
native 821, email 43, focused API 13 and audit 0 pass. See section 13 of the
[launch review](LAUNCH_READINESS_REVIEW_2026_12_12.md#13-four-commit-verification-and-e2e-follow-up--13-december-2026).
No full ordinary/UAT replay, reset or deployment occurred. Real SES delivery,
legal approval and target readiness remain separate.

## Launch implementation candidate — 12 December 2026

Authorized nine-workstream implementation is on product branch `codex/launch-readiness-20261212`.
Commits: `cd4d44568` and acceptance-wording follow-up `59bc15053`.
See [the launch review and implementation record](LAUNCH_READINESS_REVIEW_2026_12_12.md#12-implemented-launch-candidate--12-december-2026).
Dependency audit is clean. API 1,687 + independently isolated outbox 5, Web 1,069,
native 816, i18n 145, shared 322 and email 41 checks pass. Focused C/F/WebKit browser
integration is 9/9; original failed attempts are preserved. Three additive migrations
are required before rollout. Provider identity guards and uncertain-send review apply.
The seven delivered-email definitions are implemented in the live-provider target lane,
but actual SES/inbox runs and legal approval remain pending. This is not a full final-source
ordinary/target/device/host certificate. Existing saved ordinary/UAT data/profiles/evidence
remain preserved. No reset, production deploy, provider purchase or recurring monitor occurred.


## Dedicated roster-member compatibility verified — 9 December 2026

Maina71eed1f1 adds shared MEMBER_CHECK_ACTORS for create-hub access and event form
validation. Existing planner/preflight creates and authenticates their ordinary
members via UI; both read-only checks reuse saved profiles and preserve quotas,
role denial and exact validation assertions. Other intentionally fresh-identity
journeys remain guarded and require their existing fresh-identity execution mode.
Target rosters must be refreshed with the existing planner before initial auth.
No new cases,actor cycling,reset,seed,bypass or application-source change.

Frozen a71eed1f1cf9 passes exactly2impacted Chromium cases with explicit bootstrap
and fixed-roster guard assertions enabled,zero retries/skips,and0authPOSTs during
business execution. Existing6actor-admission and210architecture methods,types/lint
and strict-human source guard pass. Original163/4 and five-slot repair receipts
remain immutable; this is not a new full-suite certificate. Actual status/results:
`/private/tmp/tfp-corrected-chromium-restart-20261209-c0ivfd58/attempt06/status.json`.
Controller27754 and child are absent; review3158 restoredHTTP200. Same DB/storage/
profiles retained. No active test,full replay,monitor,provider change or deploy.

## Corrected preserved-state verification — 9 December 2026

User stopped old Chromium and requests all fixes before a full Chromium restart.
Old mobile is terminal 158 passed / 9 failed; Chromium 37 passed / 1 failed /
1 interrupted / 128 not completed. These receipts remain immutable. Main fixes
isolate mutable profile recovery owners, ordinary quota-sensitive creators and
empty-state journeys, and reconcile exact completed moderation phases. Existing
quotas, evidence holds, permissions and byte/link assertions remain unchanged.
Frozen `b6cb1016e4ea` selects 11 mobile failed/impacted, then 4 Chromium
failed/impacted; full 167 Chromium starts only after both selected stages pass.
Controller 78768 status: `/private/tmp/tfp-corrected-chromium-restart-20261209-c0ivfd58/attempt02/status.json`.
The first corrected launcher attempt executed zero tests because its transport
control basename violated the existing safety contract; attempt02 corrects only
that private binding. Original failure is preserved, not counted as a test pass.
Use canonical qa:e2e:status/watch. Preserve each browser's DB/storage/profiles,
serialize shared origin5086, keep candidates frozen, and inspect actual results.
No reset, seed, bypass, new E2E cases, new monitor or deployment. Earlier active
controller notes below are historical; startup/static checks are not closure.


## Six mobile failures; main fixes prepared — 9 December 2026

Main`e37e232f6`,`f67fbdbe2`,`ad5dda422` fix preserved-state setup/resume assumptions:
three ordinary-member event quotas,held portfolio deletion,completed contest
rejection phase and an old DM in a supposed empty feed. Read top canonical RCA.
Types/lint,unchanged guard91 and architecture119 pass; browser closure is pending.
Keep controller84761 and both frozen full selections untouched. After the full
queue and child cleanup,rerun failed/direct impacts only on corrected source and
the same data/profiles. No reset,guard/policy change,bypass,new cases or monitor.

## Full mobile and Chromium ordinary suites active — 9 December 2026

Controller84761 on frozen`07605a421e26` selects334 executions: mobile167,then
Chromium167. Both are newly requested full ordinary runs; prior affected closures
are not substituted for these results. Sequential execution preserves existing
absolute localhost5086 links without crossing DBs or rewriting actor journals.
Mobile uses`tfp_full_test_20261208_x6xi99fd_mobile`,its original storage and
`private/mobile-chromium` profiles/journal under the compact run root. Chromium
uses`tfp_web_human_test_20261203_8lfxes97`,its original storage,and latest403-repair
Chromium profiles/journal. Exact bindings and actual changing status are under
`/private/tmp/tfp-chromium-mobile-ordinary-20261209-v7ppm50y`.
Source builds,read-only DB identity/counts and capacity pass. No reset,seed,bypass,
new case or runtime-policy change. Authentication gate reuses real profiles or
normal UI recovery/signup,then enforces saved-session business execution. Collect
all cases despite failures; only failed/directly impacted repairs afterward.
Startup is not success. No new recurring monitor; completed old automation remains
deleted. The finite controller owns the preview transition/restoration for3158.

## Firefox affected closure complete — 9 December 2026

All7 originalFirefox failures and2direct gallery impacts have passing source-bound
reruns:8passes on`6eb8b5016c15`,then final report-only1/1 on`f8a380e1bf00`.
Original160/7 and intermediate8/1 remain immutable; no full final-source certificate.
See top canonical RCA and private`firefox-affected-closure.json` under the current
Firefox run root. Controllers/children exited,owned ports clear; review3158HTTP200
remains on older separate Chromium source/data. Preserve all DB/storage/profiles/
evidence. Completed45-minute automation deleted; no active run or new monitor.
No reset,seed,replay,new cases,bypass,deployment or mobile/UAT run is pending here.

## Seven Firefox failures; affected-only repair active — 9 December 2026

FullFirefox`c3c416a6c` is terminal160passed/7failed,zero retries/skips. All7 map
to the three prepared fixes below. Controller59381 runs7failed+2direct gallery
impacts on frozen`6eb8b5016c15`; current status is under the prior run root at
`repairs/attempt01/status-attempt02.json`. Read top canonical RCA and status command.
Reuse the sameFirefox DB/storage/profiles; preserve original160/7 and source.
No reset,seed,full replay,new cases,bypass or overlapping runtime. Review3158 stays.

## Shared cached-tile repair prepared — 9 December 2026

Product`6c0d449ea` pins exact cached map-image identity through decode/readback,
replacing indexed scans that raced profile navigation. Four existing controlled
browser methods,guard91,architecture119,types/lint pass; bare304,changed-source
and permanent failures still fail. See top canonical RCA. FullFirefox`c3c416a6c`
is untouched; await terminal collection before failed/impacted-only reruns on its
preserved DB/storage/profiles. No reset,seed,new E2E cases or bypass.

## Prepared Firefox fixes; active runtime unchanged — 9 December 2026

Product`f9f4648e7` fixes foreground-modal evidence readiness;`4a129ec97` serves the
same pinned Leaflet1.9.4 assets first-party after actual unpkg marker-shadow503.
Read the top canonical RCA for validation. Guard91,controlled browser checks,
types/lint,33methods and Web build pass; human affected reruns remain pending.
Let fullFirefox`c3c416a6c` finish untouched,then rerun only failed/impacted existing
slots with preservedFirefox DB/storage/profiles. No reset,seed or new E2E cases.

## Current Firefox image-readiness RCA — 9 December 2026

The standalone-report case passed actual report persistence/admin review,then
failed after-action evidence waiting for all layout-visible images. Private
retained-screen/native-browser reproduction identifies the offscreen lazy footer
logo`.footer-logo-image` (`/images/brand/tfp-logo-modern-icon.webp`). The open
report modal locks document scrolling; Firefox leaves it pending while the helper
counts its layout rect as visible. Offline Firefox reproduces15029ms timeout;
unlocking/scrolling the offline copy loads512px image; Chromium predicate passes
in25ms. BaseCSS304s were restored from frozen source for this controlled replay;
all resources stayed offline. Read top canonical RCA and private
`/private/tmp/tfp-firefox-ordinary-20261209-zf9lmr70/image-readiness-rca/offline-probe.json`.
No active test,app source,threshold,DB/profile or runtime change. Fix belongs in
foreground-aware shared evidence readiness after full-run collection; retain exact
image/error checks and original failure. Do not treat offline proof as an E2E pass.

## Affected Chromium closure; full Firefox active — 9 December 2026

All five original Chromium failed slots have actual passing affected reruns:
4/4on`6a0db50ee` (workshop corpus,event gallery,opportunity pagination,controlled
error pages),then1/1complete creator publishing/discovery on`c3c416a6c`.
Zero retries/skips in those passing slots. Original full Chromium162/5 and all
intermediate failures remain unchanged; no spliced full single-run certificate.
Exact source-bound closure matrix:
`/private/tmp/tfp-firefox-ordinary-20261209-zf9lmr70/chromium-affected-closure.json`.

FullFirefox ordinary167cases is active on frozen`c3c416a6ce5a86f86dcef65d65434a4850156239`,
controller83491 / Playwright child83799.
Actual status:`/private/tmp/tfp-firefox-ordinary-20261209-zf9lmr70/status-attempt02.json`.
Original startup status remains blocked with zero cases/services: private primary
review descriptor lacked its database field; corrected before browser execution.
The earlier pending dispatcher was held before launching Firefox against Chromium
storage; active Chromium was left unchanged. Firefox now has its own retained DB,
profiles,journal and storage,as recorded in`storage-binding.json`. Primary review
3158/4162 stays on its own Chromium DB/storage. No reset,seed,file copy/deletion,
provider/policy switch,unaffected Chromium replay or new E2E case occurred.

RCA and fixes: list Back/Forward proofs precede permalink history for all3types;
single-item gallery controls are asserted disabled plus exact unchanged keyboard
image proof; native close waits for actual URL cleanup; array-valued expected500
fixture uses explicit tuple. Geo provider503 at4000ms was retained; exact recovery
and full workshop rerun pass without changing deadline. Shared photographer's
2/2active quota was legitimate after failed attempts: publishing now creates its
own ordinary photographer through existing visible signup/onboarding,under the
same quotas/permissions. Evidence pairs stay within each actor namespace.
Types/lint,91guards,14existing browser methods and source builds pass. No bypass.

The same-chat automation stays ACTIVE every45minutes,now monitoring this Firefox
run and repairing only failed/affected cases on preserved data. Let healthy work
run;do not restart old controllers or overlap profiles/proxy ports. Do not follow
older reset/full-Chromium instructions below. Delete the job after Firefox terminal
execution and any required affected closure. Mobile/UAT/B2/OpenRouter activation,
external delivered-email/OS/host proof and listing-image changes remain separate.

## Five-failure preserved-data repair and conditional Firefox — 9 December 2026

**Actual preserved-data dispatch:** controller71462,frozen`6a0db50ee1ff225a85affcc83a7a9b4ff83698ea`,
5failed Chromium ordinary cases active;167Firefox ordinary queued only after
Chromium closure. Source build,read-only DB capacity,existing saved profile/journal
admission and exact5/167-case discovery pass. Only the six positively owned prior
review service groups stopped. No reset or seed occurred. Canonical status:
`/private/tmp/tfp-five-affected-20261209-kl66mex3/status.json`.
Startup/authentication is not a pass. Original162/5 remains unchanged.

Latest operator scope supersedes the reset/full-Chromium loop: fix the five
confirmed failures,rerun ONLY failed/directly impacted Chromium cases on preserved
DB/storage/profiles,then run full Firefox ordinary after affected Chromium passes.
No reset,business seed,unaffected Chromium replay,new case,UAT/provider activation
or listing-image change. Same-chat automation remains ACTIVE every45minutes and
has been updated to these instructions. Do not follow older reset-loop text below.

Full original Chromium`ea309cde6` is terminal162passed/5failed/0retry/skip/unrun.
Product`6a0db50ee` fixes four stale test behaviors: listing Back/Forward before
permalink helper navigation,single-image disabled button/keyboard assertions,
settled close/URL cleanup,and explicit Playwright array-valued fixture tuple.
The fifth is real provider503 at4000ms for San Francisco; exact read-only probe
now returns200/six suggestions in3866ms. Keep the deadline and original failure;
no fake fallback/ignored503 or arbitrary timeout patch. Read top canonical RCA.
Types/lint,91guards and14existing browser methods pass. Human rerun is pending.

Prepared frozen source/controller (not yet a runtime pass):
`/private/tmp/tfp-five-affected-20261209-kl66mex3`.
Its queue is5Chromium ordinary failed cases,then167Firefox ordinary conditional on
Chromium success. Latest saved Chromium profiles/journal belong to the prior403
repair root; Firefox uses its own compact-run profiles/journal and existing DB.
Never mix those browser DB/session identities. Preserve all original failures,
old sources and retained storage. Only stop positively identified owned review
services when the replacement is ready; no concurrent proxy/actor stack.

## Three-error RCA and active corrected restart — 9 December 2026

**Replacement actually started:** controller99684 / Playwright child99788,
frozen product`ea309cde6c3ff34356ec0a27a274f784ea13c254`. A single primary reset completed;
exact baseline1admin/0business/media/moderation passes,other browser DB counts
unchanged. Full fresh build,preflight,guard and167-case discovery pass.
Canonical status:`/private/tmp/tfp-chromium-403-repair-20261209-xnoxb67g/status.json`.
Only Chromium ordinary is active,initial service/authentication stage; no passing
business result is inferred. Fresh private profiles/journal and same retained
storage/ports/policy are bound. Do not restart the stopped prior source.

The operator explicitly stopped Chromium controller60370/child60476 after the
three shared403-copy failures. Exact processes stopped with graceful browser/
service cleanup; original result remains18passed/3failed/1interrupted/145unrun.
Canonical stopped observation:
`/private/tmp/tfp-chromium-merged-20261208-cv5hxubb/interrupted-status.json`.
Do not restart that driver or reuse its sessions after the next authorized reset.

Product`ea309cde6` fixes the stale human error expectation in existing owners.
`068ae06fe` had replaced generic edit-error copy with status-aware ErrorCard while
retaining correct403 ownership enforcement. All three CRUD cases failed in one
shared assertion; four similar generic deletion assertions now require exact404
and localized shared-card copy too. HTTP/form/security checks remain. Existing
4browser methods/32status states,91guard methods,types/lint and two63-method
contract batches pass; no new human case, provider/policy or app behavior change.
Read the top canonical RCA section before modifying these checks.

Fresh corrected source/build/preflight and later actual baseline/start evidence:
`/private/tmp/tfp-chromium-403-repair-20261209-xnoxb67g`.
The newly requested restart authorizes only the same primary Chromium TEST DB,
admin-only provisioning,fresh real UI auth/profiles and the full167ordinary cases.
No automatic backup,other DB reset,storage deletion,bypass or UAT/production action.
Source preparation is not a reset or passing business test. Original evidence is
retained and listing-image changes remain deferred.

The existing same-chat automation is ACTIVE every30minutes. On an actual failed
case it must safely stop only the owned active run,fix and validate confirmed
causes/similar consumers,then reset the verified primary DB and rerun the whole
ordinary selection. Without failures leave the run untouched. Never overlap jobs
or repeatedly reset/retry an unresolved external blocker; pause after one complete
all-pass run. This latest explicit authorization supersedes earlier no-monitor/
no-further-reset/wait-for-terminal instructions only within this local scope.

## Current Chromium-only restart — verified reset and active source

The newly authorized single reset of `tfp_web_human_test_20261203_8lfxes97`
completed. Exact baseline passes:1admin,0business/media/moderation rows.
Firefox/mobile DB counts are unchanged; old storage/profiles/results retained,
no DB/storage backup created. Six positively owned old review service groups
stopped cleanly before reset. PostgreSQL/moderation-v2 service stay untouched.

Controller60370 / actual Playwright child60476 now runs only167existing Chromium
ordinary cases on frozen product`b1974488a575eea1a0893444e067963abdb3c398`,
same ports4162/3158/7131/7132/7143/5086 and retained storage. New private auth
profiles/journal replace invalid pre-reset sessions; real UI authentication then
within-run session reuse. Canonical status:
`/private/tmp/tfp-chromium-merged-20261208-cv5hxubb/status.json`.
Use `qa:e2e:status` / `qa:e2e:watch`; startup is not a passing journey.

Final prelaunch double-check verifies exact source bytes,167-case discovery,
1,056Web tests,22existing contracts,types/lint and clean frozen source. A real
pre-reset discovery failure exposed the earlier`import.meta.url` catalog cleanup;
`b1974488a` restores the supported module-relative`__dirname` pattern. The
unchanged assertions/catalog contents are retained; original failure is private.
Keep compact current-viewport JPEG evidence/one worker; measured mobile cost and
safety rationale are in the implementation record. Do not shorten genuine
cooldowns/expiry or weaken proof to claim speed.

No further reset, no old dispatcher/waiter restart, no concurrent browser stack,
new human case, policy/provider switch, deployment or recurring monitor. Other
browsers wait for Chromium ordinary closure. Listing-image remains deferred.
All old run pointers/counts below are historical. Preserve every actual failure.

## Latest operator authorization — Chromium first, after fixes

The user now authorizes one full reset of only the existing local Chromium TEST
DB `tfp_web_human_test_20261203_8lfxes97`, after confirmed fixes and validation.
Provision admin only; recreate members/content through the existing167ordinary
real UI cases with fresh profiles/journal, then reuse sessions within that run.
No automatic DB/storage backup. Preserve old reports/profiles/storage; do not
reset Firefox/mobile, UAT or production. Run Chromium ordinary only; other
browsers await its successful closure. Same existing runtime ports, unchanged
moderation-v2 policy, no bypass/new human case/listing-image change/deployment.
Preparation is not a reset or runtime pass. Canonical status owns actual progress.

## Operator stop, SSOT merge and preserved-runtime repair — 8 December 2026

- [x] Honor the new stop request: hold dispatcher99820 and Firefox waiter76553, gracefully stop actual Playwright child48361, then terminate only the held controller/waiter and owned wake helpers. Their processes and mobile ports are absent. Existing review3158 is retained.
- [x] Preserve actual mobile ordinary **166passed /1failed /0remaining**. Mobile headed has0passes /1interrupted /2unrun at operator stop. Firefox147ordinary remain pending. No original result is restamped; separate stop receipts and the canonical pointer live under `/private/tmp/tfp-ssot-merge-main-20261208`.
- [x] Fast-forward all authorized worktree branches into their local main branches: productSSOT/QA changes through`ad75e0e5f`, AI`55b26ee`, image`4158280`. No conflict, deployment, reset, seed or provider/policy switch.
- [x] Trace the failed portfolio readback to profile-aware sampling: exact uploaded source bytes match the registered fixture; its actual delivered rendition compares7.45 before /1.67 after early sRGB normalization, with the original6 threshold unchanged. Existing positive/negative/exclusion checks pass. No new human E2E case is added.
- [x] Commit`652ea0bf3`: a pending portfolio-control action first proves the exact existing visible image, unique identity, retained original checksum, approval/live linkage and independent guest readback before journal adoption. It never blindly reuploads a committed control. Harness types/lint/strict-human guard pass; actual human rerun remains pending.
- [x] Combined main build,153Web unit files /1,056tests and47architecture methods/boundaries pass. These are scoped checks, not a human-suite certificate.
- [ ] Replace only positively owned runtime services with frozen merged source using the same existing DB/storage/ports/profiles. Run the failed portfolio case, pending Firefox ordinary and affected existing journeys; retain all original evidence, normal UI authentication and moderation-v2 policy2.
- [ ] Complete remaining non-deferred source/manual UI/recovery checks without adding new E2E use cases. Listing-image, genuine OS/device, delivered-email, broad privileged/recovery and production/host gates retain their explicit scopes.

**Current stop receipt:** `/private/tmp/tfp-ssot-merge-main-20261208/stopped-run-status.json`.
**Frozen-source preparation:** `/private/tmp/tfp-ssot-merge-main-20261208/source`.
Preparation and passing unit/build checks are not runtime closure. Do not restart
the old queue or alter any existing DB/storage snapshot, actor profile or original
failure. No automatic backup, deployment or recurring monitor is requested.

## Mobile and Firefox queue check — 08 December 2026, 22:17 IST

- [x] Verify the actual controller and queued waiter process identities. Mobile ordinary is still active: **75 passed / 0 failed / 92 remaining**, zero retries; its3headed checks are queued. This is not a completion result.
- [x] Confirm Firefox recovery has not started and its existing waiter76553 remains alive. Frozen `a5147f17f` selects exactly147 pending ordinary checks and retains original DB/storage/profile bindings. Driver syntax and unique run ID are valid; no reset/seed command is present. Do not create another waiter or run against the active shared proxy.
- [x] Review the remaining Chromium location trace: the real browser returned the manual-selection fallback before any reverse-geocoding request. The exact device-location proof remains failed; no coordinates/provider/permission were fabricated and no assertion was removed. There is no confirmed mobile application failure to patch in this observation.
- [x] Existing saved-profile/status fixes remain committed as `a5147f17f`; no additional source change or repeated browser run is justified by this check. The separate untracked UI/service-recovery TODO belongs to other work and remains untouched.
- [ ] Let mobile finish normally, then collect actual Firefox restored-preflight/business results. Fix newly confirmed failures and rerun only their affected selection. Preserve data/evidence/sessions; no reset or deployment.

Canonical watch: `bash scripts/pnpm-node20.sh qa:e2e:watch` from `tfpphotographers/`.
The active status is still `/private/tmp/tfp-map-cache-20261208-b9knnmwd/status.json`.
It switches to the existing dependent recovery only when that job actually starts.
Read-only audit receipt: `mobile-and-firefox-queue-audit.json` in the active run root.


## Saved-session follow-up and actual partial closure — 8 December 2026

- [x] Corrected-source Chromium affected ordinary closes **5/5 passed**, zero retries. Firefox headed closes **3/3 passed**. Genuine Chromium device location still fails and remains an external gate.
- [x] Diagnose Firefox ordinary startup:46 main profiles passed, then an isolated stale-delete jar correctly exposed its previous intentional switch to another core identity. No business tests executed in that attempt; all147 selected checks remain pending.
- [x] Commit `a5147f17f`: restore only mismatched isolated stale-delete jars through existing visible recipient-bound OTP; main saved profiles are untouched, and explicitly saved-only mode still fails closed. No injected auth, seed or DB write. Types/lint/human guard and seven status regression methods pass; actual restored Firefox gate is pending.
- [x] Repair read-only status display: a proven failed global setup shows zero executed/all selected pending, with its failed exit retained. Wrong-count/corrupt/unproven zero-selection records still fail validation. This does not turn the run into a pass.
- [x] Keep active mobile batch on frozen99212977e untouched. Prepare a finite dependent Firefox-only147-check continuation on a5147f17f; it waits for the current coordinator and all shared proxy/Firefox ports to close. No completed Firefox native or unaffected ordinary pass is replayed.
- [ ] Collect actual mobile closure and Firefox restored-preflight/business outcomes. Fix only confirmed new failures and rerun their affected selection; no reset, deployment or blanket current-source certificate.

Current active status remains `/private/tmp/tfp-map-cache-20261208-b9knnmwd/status.json`.
Dependent Firefox preparation/waiter and later actual run live under
`/private/tmp/tfp-firefox-session-recovery-20261208-pfta6kxz`.
`qa:e2e:watch` keeps showing active mobile, then switches when Firefox actually starts.
Existing data, files, profiles, original failures and source contexts remain intact.


## Cached-map repair and preserved-data continuation — 8 December 2026

- [x] Stop the owned coordinator and active Firefox child on request. Original Chromium ordinary167/167, headed2passed/1failed (real location), Firefox20passed/7failed/1interrupted remain historical. Do not restart the old dispatcher.
- [x] Confirm all seven Firefox terminal failures came from shared map diagnostics misclassifying304; transient persistence polls were not terminal DB failures.
- [x] Commit shared cached-image verification (`ed43354d0`) and browser/edge cache-policy fixes (`99212977e`). Valid304 requires an actual exact-URL image with positive dimensions and successful decode; no blanket error waiver, cache disabling, DOM/auth injection or moderation-policy change.
- [x] Pass actual cache/revalidation and unusable304/404 controls in Chromium, Firefox and mobile Chromium;91 guard methods,5 Web header methods and15 local workerd methods pass. Harness/Worker types, affected lint and strict-human guard pass. Early controlled-fixture/build-order failures remain separate logs.
- [x] Prepare clean frozen `99212977eb788110b1318e456a0d11a71da79b6c` sources, rebuild their shared dependencies and retain the original DB/storage/profile bindings. No reset, seed, deployment or new DB/storage backup.
- [x] Start finite controller99820:326 selected executions —5 representative affected Chromium ordinary checks,1 previously failed real-location headed check,147 Firefox failed/interrupted/pending ordinary +3 unrun headed, and170 unrun mobile checks. The20 completed Firefox ordinary passes and unaffected Chromium passes are not replayed. Native OS proof remains subject to actual permission/provider results.
- [ ] Collect actual human outcomes, fix newly confirmed failures and select only failed/impacted follow-ups. Never turn source/controlled-fixture passes into whole-app certification or retry unchanged failures to manufacture a pass.

Current private source/status/report root:
`/private/tmp/tfp-map-cache-20261208-b9knnmwd`.
The canonical `qa:e2e:status`/`qa:e2e:watch` commands now follow this continuation.
Saved real sessions are checked in the initial gate and retained for business
workers. Intentional security/expiry challenges remain genuine UI flows. Existing
admin/email/moderation-recovery/OS/host boundaries remain explicit.

Read [the shared cache policy and actual verification](tfpphotographers/docs/operations/CLOUDFLARE_UPLOAD_AND_CACHE.md#browser-cache-and-conditional-image-verification--8-december-2026).
Static fingerprinted assets retain one-year immutable framework caching;
managed renditions retain300s browser/86400s edge limits for revocation. HTML
and private/session responses remain no-store. Conditional edge responses never
replace cached image bytes with an empty304. Development revalidation is intentional.


## Current compact restart — 8 December 2026

- [x] Stop the prior queue after Chromium ordinary **166 passed /1 failed**. Keep its real outcome and failed diagnostics; Firefox/mobile remained unrun.
- [x] Fix catalog photo identity across dependent journeys and real stale-collage reuse/late completion in shared owners. API `78dc215ce`, catalog `eae0190ac`, compact artifacts `a3f373b55` are committed to product main.
- [x] Complete the second source/consumer review; pass 12 real PostgreSQL regressions, 15 media methods, 15 photo/evidence/resume contracts, 214 architecture/report/launcher methods, artifact-policy and actual browser failure-artifact contracts. API build, harness types, scoped lint and human guard pass. This is scoped validation, not full human certification.
- [x] Retain raw results/source/DB receipts, one last passing before/after pair and all 45 failed file attachments. Delete 4,897 redundant passing media copies (2,876.2 MiB). The old visual report is explicitly diagnostic-only after trimming; its outcome JSON is unchanged. No new DB/storage backup.
- [x] Prepare a fresh source freeze `a3f373b554c43ed39c1c7293169965edd3667097` and finite local controller configuration with compact artifacts and unchanged policy/normal permissions. No six-worker shared-actor execution.
- [x] Apply the operator's **new** local hard-reset authorization once to each of the same three verified TEST DBs. All three exact baselines pass: 1 admin, 0 business records, 0 media records. No backup, UAT or production reset.
- [x] Start the complete non-deferred matrix from the beginning: **510 executions** (167 ordinary + 3 headed per browser), controller **11368**. Frozen source is `a3f373b554c4`; the six core profiles are authenticated, and the initial 52-profile authentication gate is progressing. Business runtime outcomes remain pending. Preserve intentional security/expiry journeys and all actual failures.
- [ ] Collect actual terminal per-browser results and leave the resulting primary local site running for review. No reset after execution, automatic deployment or all-pass claim.

New private run root: `/private/tmp/tfp-web-compact-20261208-ik9taske`.
Source preparation/reset/start are not test passes. The canonical status pointer
now follows this run's `status.json`; historical pointers below must
not be restarted. Admin/moderation-recovery, real delivered email, genuine OS/device,
classifier03/07 and production host/capacity gates remain separate.

The [current RCA and artifact policy](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#current-collage-repair-compact-artifacts-and-requested-fresh-run--8-december-2026)
owns implementation and evidence boundaries. Same specs support configured local,
UAT and production targets; only local TEST reset/run is currently authorized.

```bash
cd /Users/hexa/Desktop/tfp-main-orchestator/tfpphotographers
bash scripts/pnpm-node20.sh qa:e2e:watch
bash scripts/pnpm-node20.sh qa:e2e:status --json
```


## Fresh full restart after cooldown regression — 8 December 2026

- [x] Stop the corrected continuation at the user's request: 3 passed / 1 failed / 1 interrupted; remaining selections did not run. Preserve original receipts and the explicit operator-stopped status.
- [x] Confirm the regression introduced in `9886dd147`: the generic cooldown helper demanded429 although the real login form correctly returned303, `CODE_RESEND_COOLDOWN` and `Retry-After: 4`. Fix in `f595844b8`: shared timing is transport-independent; authentication validates303/429 and its visible error, while legal retains its own429 boundary.
- [x] Pass six focused methods, including real HTTP form interactions in Chromium/Firefox/mobile Chromium for303/429, real waits, missing/invalid timing, unexpected status, exhausted retry bounds and the legal caller. Three existing SSR Retry-After methods, harness types, affected lint and strict-human guard pass. These are scoped regressions, not full-suite passes.
- [x] User explicitly authorizes resetting the three scoped local TEST DBs to admin-only and recreating members/content through human UI. All three readonly baselines verify one admin and zero business/media/moderation rows. Fresh run-owned journals/profiles/storage; no prior business-data restoration or session reuse across reset.
- [x] Start the full finite510-execution queue on frozen `f595844b872f`, controller77793. Scope is167 ordinary +3 headed checks per browser, with39 privileged/recovery slots explicitly excluded. Real UI authentication precedes execution; reuse each newly authenticated actor's session throughout that browser's run.
- [ ] Collect actual final Chromium/Firefox/mobile Chromium outcomes; keep current-source local FE/API and created data available for review. No reset after execution starts, forced approval, moderation-policy change or deployment.

**Current run:** `/private/tmp/tfp-web-restart-20261208-rtyemou0/status.json`.
The canonical `qa:e2e:status` / `qa:e2e:watch` pointer now follows this run.
Startup/authentication is not a case pass. The initial preparation attempt failed
on a missing Python import **before any reset or browser case**; its original
status/log is preserved. Corrected preparation reset each target exactly once.
Original160/7 and corrected3/1/interrupted receipts remain separate historical
results, not part of this new run's passing count. UAT/production are untouched.

**Future local resets:** no automatic DB/storage backups unless the user explicitly
requests one. Disposable local business data should be recreated through normal UI.
Keep normal test reports/failure diagnostics; do not add unnecessary data backups.
This preference supersedes historical local-backup requirements below.

```bash
cd /Users/hexa/Desktop/tfp-main-orchestator/tfpphotographers
bash scripts/pnpm-node20.sh qa:e2e:watch
bash scripts/pnpm-node20.sh qa:e2e:status --json
```

## Current fresh-run failure repair — 8 December 2026

**Current:** original Chromium ordinary closed **160 passed / 7 failed**.
All seven confirmed implementations are committed and scoped checks pass before
the next execution. Corrected continuation **PID68431**, frozen **`a6a695210`**,
is now running; its actual outcome remains pending. It selects **355 executions**:
Chromium 12 failed/affected ordinary + 3 unrun headed; Firefox/mobile Chromium
167 ordinary + 3 headed each, all previously unrun. The canonical status pointer
now follows `status-fixes.json`; do not restart the held original dispatcher.

- [x] Fix the later message-page DOM readiness race through one exact ordered readback helper; three actual delayed-DOM browser methods reject incorrect sequences and pass.
- [x] Preserve legitimate nearby-request notifications and use a predeclared, normally authenticated remote member for the complete pristine feed. Four actor-admission contracts pass; exact zero DB/UI checks remain mandatory.
- [x] Align Quick Request creator/request geography through shared visible profile setup; prove the exact invitation and stale control before cancellation, then verify denied POST and zero unintended changes. Retain the original cancelled request. Existing resume contract/types/lint/guard pass.
- [x] Complete/review/commit all seven fixes before starting the corrected execution. All three clean browser sources are pinned to `a6a695210`; original160 passes/seven failures remain preserved.
- [ ] Collect actual corrected human results; no claim of full success follows from source/contract/discovery checks. No further reset, seed, bypass or deployment.

The [seven-case RCA and actual continuation record](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#seven-fresh-run-failures-implementation-complete--8-december-2026)
supersedes the initial four-failure snapshot below.

- [x] Confirm four RCAs from actual traces/logs: reflected search text mistaken for a hidden creator; repeated security-jar OTP requests; transient OSM tile transport failures; and a dependent catalog prerequisite not yet created.
- [x] Fix shared owners and affected consumers; retain exact identity, normal quotas/authentication, visible creation, strict media/DB evidence and moderation v2. Commit fixes separately (`de403f657`, `9886dd147`, `8f836947c`, `6162f27d5`, `7159fea28`).
- [x] Validate 18 real Chromium/Firefox map methods, nine identity/cooldown/roster contracts, eight temporary-schema PostgreSQL reservation methods and 209 safe architecture/report/launcher methods. API build, Astro (zero errors/warnings), harness types, affected lint and strict-human guard pass. Preserve the initial controlled-test failures/skipped invocation separately.
- [x] Freeze corrected source `7159fea28`; discover 549 definitions and verify the exact 170 allowed/13 excluded selection per browser with the actual CLI. Discovery is not runtime certification.
- [x] Original Chromium closed naturally at160passed/7failed. Preserve every failure, profiles/journals/private bytes and terminal leaf result; only the held dispatcher was stopped afterward.
- [ ] Run corrected-source Chromium failures/materially affected consumers plus pending headed checks; complete previously unrun Firefox/mobile Chromium checks. Reuse existing saved sessions and exact retained records. No further reset, seed, bypass, policy change or deployment.
- [ ] Record actual corrected runtime results and leave the primary local site/data running for review. Full current-source/host readiness remains unproven until the relevant actual gates pass.

Latest observed original run at **10:00 IST**: **72 passed / 4 failed / 434 pending
of 510**; counts change while Chromium continues. Original source is `c1057d75ea26`.
The [four-case RCA and continuation contract](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#four-failures-in-the-fresh-local-run--8-december-2026)
owns causes, fixes, validation and exact private paths. The finite corrected
continuation waits for the original child; it does not run concurrent contexts
against its saved profiles or replay completed unaffected Chromium journeys.

Read-only commands from `tfpphotographers/`:

```bash
bash scripts/pnpm-node20.sh qa:e2e:watch
bash scripts/pnpm-node20.sh qa:e2e:status --json

# Failed/time-out case names from the original run (preserved after repair):
jq -r 'select(.type=="test-end" and (.status=="failed" or .status=="timedOut")) | "\(.project) | \(.file) | \(.titlePath[-1])"' \
  /private/tmp/tfp-web-full-20261208-x6xi99fd/attempt02/chromium/ordinary/report/progress.jsonl
```

The earlier `PAUSED` observation applied to the original held dispatcher while its
Chromium child ran. That child is now terminal; the held dispatcher alone is
closed. The canonical pointer follows the corrected `status-fixes.json`.
Neither original failures nor scoped checks are relabelled as full passes.

## Fresh local human suite — authorized 8 December 2026

- [x] Reconcile the previous 12/12 affected closures; no additional member-flow defect is demonstrated by the historical unchecked snapshots below.
- [x] Add a read-only status/watch command using the existing progress reporter: real PID/start identity, current journey, exact totals, retries, exit codes and report/log paths. Remove password output from the admin-only provisioning CLI.
- [x] Keep the existing admin-only baseline, real UI sign-up/onboarding, saved actor/session owner, moderation v2 and exact read-only persistence/media verification.
- [x] Preserve two verified local dump inventories/hashes (including a final quiesced dump), original storage/profiles/reports and the exact old process identities. Stop only 31 preview processes inheriting that exact local DB target. Reset the primary review DB and two new isolated browser DBs once each; all three read-only baselines verify exactly one admin and zero business/media/moderation records. UAT/production, prior repair DBs and unrelated local3000/4000 remain untouched.
- [ ] Run the complete non-deferred matrix on frozen source, with isolated browser DBs and one initial authentication gate per browser. Ordinary checks run headless; actual clipboard/location checks use headed browsers. Zero test retries; continue after failures and preserve them.
- [ ] Leave current-source local FE/API and the resulting primary browser data running for review. Do not reset again after execution.
- [ ] Record actual final per-browser results after the job finishes. A started run is not a passing result.

Progress from `tfpphotographers/`:

```bash
bash scripts/pnpm-node20.sh qa:e2e:status
bash scripts/pnpm-node20.sh qa:e2e:watch
bash scripts/pnpm-node20.sh qa:e2e:status --json
```

**Started:** frozen product `c1057d75ea26`, finite controller `89860`, **510 selected
executions (167 ordinary + 3 headed per browser)**, with 39 privileged/recovery
executions explicitly excluded. Actual live status:
`/private/tmp/tfp-web-full-20261208-x6xi99fd/status-attempt02.json`.
The prior launch admitted no browser cases: its grep omitted grouped ancestors,
and the strict proxy rejected a noncanonical control filename. Both launch inputs
are corrected using exact discovered test IDs/full titles and the existing proxy
contract. Original startup failures remain; the corrected attempt adopts all
three verified admin-only baselines with **no second reset**. The normal UI roster
authentication gate and saved sessions remain mandatory. Preparation passes 216
safe architecture/status methods, Playwright types, affected lint and human guard.

Current-source review is `http://localhost:3158/en-in` as the Chromium stack starts;
the finite coordinator restarts that same data/runtime for ongoing manual review
after Chromium closes, while the other browser DBs remain isolated. Startup and
planned continuation are not final runtime passes. Keep power connected.
Actual startup observation: Web3158 HTTP200, API/AI/worker readiness completed,
six core profiles authenticated and required scenario-profile authentication is
progressing (46 selected actors / 48 independent profiles in this browser).
Root inspected the real protected profile-edit screenshot. The zero completed
test count during this gate is expected; use the authentication log below.

```bash
tail -f /private/tmp/tfp-web-full-20261208-x6xi99fd/attempt02/chromium/ordinary/execution.log | grep --line-buffered -E 'Authenticated|human_action_completed|Running [0-9]+ tests|passed|failed|Error:'
```

`test-results/human-current-run.json` points to the live private coordinator;
the watcher is read-only and `Ctrl+C` stops only its display. Old reports and
source-bound failures remain preserved. This finite local run does not certify
deferred admin/delivered-email/moderation recovery, four existing OS/device gates,
original classifier false approvals 03/07, Safari/screen-reader/language approval,
deferred credential/CI access or production host/capacity acceptance.

## Independent Antigravity closure review and affected follow-up — 7 December 2026

**Closed 8 December 2026 (IST): 12/12 affected existing human E2E slots passed.**

- [x] Review all sixteen post-handoff Antigravity code commits and reconcile real terminal 33–36 reports; correct native denominator to 4/8 (4 passed/4 OS-blocked).
- [x] Fix active-avatar original-byte/ownership proof while preserving historical and immutable-upload checks.
- [x] Fix partial workspace selection, durable event date intent, complete gallery counts/per-image IDs, exact contest entry targeting and Quick Request phases/null foreign-key checks using existing SSOT owners.
- [x] Add one bounded real location-readiness recovery probe; keep normal application timeouts, provider selection, moderation and permissions.
- [x] Close **Chromium 4/4, Firefox 4/4 and mobile Chromium 4/4**, zero case retries/skips/remaining failures in this selection. No completed full suite replayed.
- [x] Verify 674 read-only persistence/byte checkpoints, 1,062 retained screenshots, source contexts and actual per-case reports. Preserve all original failed attempts and provider admission failures.
- [x] Pass 214 final architecture/launcher methods, focused shared-consumer/gallery/CLI regressions, Playwright types, affected lint and strict-human guard.
- [x] Retain latest C40/F39/M39 profiles, DBs/private storage and evidence; finish the finite queue and close only owned test services. Review3158 stays HTTP 200. No reset, seed, deployment or policy edit.
- [ ] Keep external/deferred gates separate: 4 OS checks, 13 admin/moderation-recovery slots, 7 delivered-email definitions, classifier 03/07 and host/capacity acceptance. These scoped passes are not whole-app/host certification.

The [canonical final matrix/RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#final-scoped-closure--8-december-2026-ist)
and private `codex-review-scoped-closure.json` own exact source/report/input paths.
All earlier active/prepared snapshots below are historical; do not restart them.

## Current Antigravity commit review — 7 December 2026,18:49 IST snapshot

- [x] Review all post-handoff main commits across the five repositories: product `a32af7784` and `d826bfbfa` only. Both are accepted; their workspace download/reporting cases pass in Chromium and Firefox on `d826bfbfa`. No rollback or replay of those closures is requested.
- [x] Reconcile actual continuation31/32/33 evidence:31 C3passed/2failed;32 configuration admission blocked before business execution;33 active. Root's older150/prepared-only observations below are historical.
- [x] Update the [handoff](ANTIGRAVITY_E2E_HANDOFF_2026_12_07.md) with status-first commands, latest33 input ownership, gated post-terminal resume, ignored-env admission, monitoring/exit-code rules and extended AC.
- [x] Record [the full commit review, ready-to-send Antigravity prompt and every outstanding/deferred flow](ANTIGRAVITY_E2E_COMMIT_REVIEW_2026_12_07.md). The derived snapshot has147selected,75passed/5failed/67not-completed,72outstanding; mobile is running. Refresh the live pointer before reporting current totals.
- [x] Antigravity: finished frozen `antigravity33` (`d826bfbfa1ac`: `136/147` passed, `11` failed), recorded derived lineage correction for `33`'s self-referencing predecessor field in `/private/tmp/tfp-human-repair-20261207/antigravity33-derived-terminal.json`, implemented and separately committed all confirmed fixes (`5f1947761`..`ec9cb12cd` covering Items A–F, env-shadowing prevention and trace-proven `expectPublicImage` observer reuse), and completed finite gated continuations `34` (`dccd8d218`: `1/7`), `35` (`6d2c1538e`: `4/6`, closing Mobile ordinary `3/3`) and `36` (`ec9cb12cd`: `2/2`, closing Firefox `curated-corpus` `2/2`).
- [x] Preserve strict assertions/normal moderation; obtained actual corrected-source closures (`143/147` cumulative passed: `139/139` ordinary across Chromium `2/2`, Firefox `69/69`, Mobile Chromium `68/68`; `4/8` native (4 passed, 4 OS-blocked)). Remaining explicit non-ordinary gates remain open and documented: `4` external OS/device native blockers (`3` OS GPS in `profile-boundaries:47`, `1` headed Mobile macOS WebShare sheet in `contest-boundaries:69`), `13` deferred admin/moderation-recovery cases, `7` blocked delivered-email ledger definitions, classifier false negatives `03/07`, and UAT/production deployment/host acceptance. No DB reset, seed, bypass, deployment or duplicate monitor; `review3158` and all prior evidence/sessions preserved.

## Current incremental E2E fixes — 7 December 2026

- [x] Prepare the comprehensive [Antigravity execution handoff](ANTIGRAVITY_E2E_HANDOFF_2026_12_07.md): RCA/fix commits, architecture/SSOT, private process/data ownership, exact safe commands, monitoring, failure recovery, do/don't rules and acceptance criteria. Frozen code `e44ba7abc`; finite driver31 prepared, exact150-title discovery passes (C7/F72/mobile71), zero new browser execution. Antigravity must obtain actual runtime closure; no controller is active.
- [x] User requests a comprehensive Antigravity handoff after committed confirmed fixes. Current controller is closed after Chromium ordinary completed22passed/5failed/0retries/0skips in27.1minutes; all16 upload-recovery variants pass. No next browser or headed stage ran. Preserve the original outer status and `pending23-derived-terminal-28.json`.
- [ ] Corrected-source closure remains150 selected (C7/F72/mobile71), including five fixed Chromium failures and two unrun headed checks. Do not replay22 successful Chromium ordinary cases. Final types/lint/guard and10 focused methods pass; these are not browser closure.
- [x] Freeze committed application/harness `a38ae434a48b0ae78bfaa5bb77de35e089fc6fc2` and start the finite preserved-data continuation:172 selected (Chromium29 /Firefox72 /mobile71). Only failed/pending and actual shared-helper/UI consumers are selected; the12 previous Chromium passes stay excluded unless affected. Startup is not a passing result.
- [x] Fix17: reconcile an already committed contest entry only through unchanged action identity and exact owner-visible/read-only DB/media proof. Six contracts, types and affected lint pass; no duplicate submission or journal clearing.
- [x] Fix18: standalone report first/duplicate navigation uses the exact entity return path;3 controlled HTTP/browser methods and lint pass. Human closure remains pending.
- [x] Fix19: re-establish the same13 discovery actors near the canonical fixture city through ordinary profile forms; retain exact count/page assertions. Types/lint/guard pass, human rerun pending.
- [x] Fix20: correct the location-bound Quick Request scenario using ordinary owner cancellation/creation, same actors, verified eligibility and actual remaining batch controls. Old request/journal retained; no policy or matching bypass. Types/lint/guard/Web check pass; human closure pending.
- [x] Fix21: prepare the real upload form before reserving its action. Read-only proof confirms zero intents for46 original fixture-preparation failures; retain their journals and use the explicit existing `repair21` experiment. Types/lint/guard and six resume contracts pass; browser closure remains pending.
- [x] Fix22: retain the journaled workspace-download project/delivery; reconcile exact committed bytes/ownership and reuse the participant application. Remove the duplicate owner-decision driver. Original legacy soft-deleted projects/evidence remain; types/lint/guard pass, browser closure pending.
- [x] Fix23: fingerprint complete action identities before portable evidence-path truncation. Three identity/overwrite regressions and lint pass; original catalog `EEXIST` failure remains, corrected-source human closure pending.
- [x] Fix24: exact application assertions share the rendered catalog's localized role-prefix expectation. Focused regression/types/lint/guard pass; saved workspace project/delivery/application remain for corrected-source readback. The current Chromium child continues; next browsers wait for the corrected source.
- [x] Fix25: replace the copied Quick Request message-report driver with the existing shared modal helper, including cancel/exact persistence/focus/duplicates; types/lint/guard pass. Corrected-source runtime pending.
- [x] Fix26: give each existing discovery creator's profile repair its own evidence action using the public username. Duplicate-phase guard and exact13 count remain; lint/three identity contracts pass, runtime pending.
- [x] Fix27: preserve core actor1's existing HARASSMENT report and use saved core actor4 for the independent SPAM matrix. Exact four-target absence verified read-only in all three browsers. No report rewrite, deletion or relaxed expectation; browser closure pending.
- [ ] Rerun only failed/pending/impacted flows across Chromium, Firefox and mobile Chromium, using saved real profiles. Prior completed passes remain excluded; source fixes are not human runtime passes.
- [ ] Record actual closures and commit each fix separately with validation and remaining limits.

[Canonical fix/RCA record](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md). Pending15 original evidence remains12passed/22failed/139unrun; the new actual leaf results are under `pending-matrix-status-23.json`, linked by `/private/tmp/tfp-e2e-repair-current.json`. Review3158 and all data/evidence remain. No reset/seed/deploy. Some duplicate photos are explicitly acceptable; do not restore strict uniqueness/exhaustion bookkeeping.


## Current review/commit checkpoint — 7 December 2026

- [x] Review production/provider/configuration and active human-flow changes; preserve current SSOT/ports, normal permissions/moderation and private evidence.
- [x] Correct contest submission identity admission, consolidate actor-bound exact workspace downloads, strengthen populated portfolio modal layout and remove the obsolete headed-runner documentation reference.
- [x] Finish the targeted code/type/contract checks and commit **all** current project files in their owning repositories, with the root handoff/gitlinks recorded in this checkpoint. Product `26847e19b`, AI `b8ee142`, collage `ca95a60`; moderation has no working-tree source changes. Actual E2E closure remains open. Modern private bindings/data/evidence and generated Python caches stay outside Git.
- [ ] Resume only failed/unfinished/impacted browser checks after the reviewed checkpoint. Pending15 is stopped: **12 passed /22 failed /139 unrun of173**,0 retries. Sixteen failures share an uncertain old upload-action guard; do not manufacture successful reconciliation.

[The canonical review/RCA record](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#current-priority-review-and-commit-all-project-changes--7-december-2026) owns details. The original outer run status is preserved and stale; `/private/tmp/tfp-e2e-repair-current.json` now records review/commit priority and links its derived terminal observation. Review3158 stays running; saved sessions/data/private originals remain. No reset, seed or deployment.


## ▶ Current continuation: simpler reusable photos — 7 December 2026

- [x] Remove strict photo allocation/uniqueness bookkeeping following the latest operator instruction. Photo reuse is allowed; real authentication, moderation, permissions, exact DB/image checks and all test cases remain.
- [x] Consolidate seven confirmed failures in shared existing owners; fix checkout-path-dependent contest resume without duplicating an existing entry or changing prior journal evidence.
- [x] Validate11 focused resume/photo methods, Playwright types, affected lint and strict-human guard (44 specs /249 use cases). Keep earlier persistence/content/browser-helper receipts scoped separately.
- [x] Preserve interrupted pending11: **27 passed /7 failed /1 interrupted /161 unrun** of196; its stale outer status and original evidence are retained.
- [ ] Finish source **`bebfb64dcccd0330f220c424f1363ee807b24757`** continuation: **173 selected (C36/F69/mobile68)**, only failed/unfinished/impacted checks, existing DBs/private storage and saved actor sessions. It has started; actual results remain pending.
- [ ] Keep classifier false approvals03/07, admin/moderation-recovery13 and real device/email/host/capacity gates explicit; no reset, seed or deployment.

The [current RCA/implementation record](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#current-reusable-photos-and-consolidated-failed-only-continuation--7-december-2026) owns details and source-bound evidence. `/private/tmp/tfp-e2e-repair-current.json` owns live status; use `python3 /private/tmp/tfp-human-repair-20261207/progress.py` for actual counters. Review3158 stays running. **Earlier “keep allocator/no reuse” decisions and running pending11 observations below are historical and superseded.**


## 🛠️ Exact contest-media identity and gallery refresh — 7 December 2026

- [x] Reproduce the contest failure against the existing UI-created entry with a read-only DB checkpoint. The old reader rejects it; the corrected shared reader passes the same owner, parent, original hashes and exactly-one linked-record check, with **zero writes**. No reset is needed.
- [x] Correct the canonical owned-media resolver for `CONTEST_SUBMISSION`. After submission, its media points to the entry ID, not the parent contest ID. Resolve the contest and its unique owned entry, then follow its exact file key. Explicit entry IDs also require the supplied parent contest; a missing/wrong link fails closed rather than falling back to broad checksum matching. Existing avatar/cover/portfolio, event/opportunity gallery and resource consumers retain their owners.
- [x] Expand the parameterized persistence regression to contest/event/opportunity submissions and add contest-without-explicit-entry coverage. Missing parent/owned entry and changed retained bytes fail: **18/18 focused methods pass**.
- [x] Fix event gallery pagination to reuse `waitForGalleryPhotos` after each upload. Polling IDs on the already rendered SSR document never saw moderation publication. The shared reader revisits the normal gallery URL and still verifies exact counts, distinct IDs, loaded non-placeholder images and pagination. A real HTTP/browser contract passes in **Chromium, Firefox and mobile Chromium (3/3)**. This controlled helper proof is separate from application human E2E.
- [x] Compare recorded UAT source `6fb0970a`: it did not contain this owned-media reader branch or the engagement `verifyOwnedImage` call. The new exact assertion exposed a harness defect; the older UAT pass is not proof of this added check. This source comparison is not a fresh UAT deployment check.
- [x] Freeze incremental source `b57b8d332319d61246c4a019daee8f31d7011057` (`candidate-submission-proof-13`), including the prior upload-proxy diagnostic correction. Playwright types, affected lint and strict-human guard pass. The initial standalone Vitest import failed before any browser test because the human helper needs the canonical tsconfig aliases; the corrected opt-in Node/TSX browser contract uses that existing configuration, without a second helper implementation.
- [ ] Close application-level reruns on the consolidated fixed source after the active frozen batch. Select only failed/impacted slots, reuse then-latest profiles/journals/storage and retain all original failures. Code/helper proof does not mark these two human failures passed.

Live observation at **12:00 IST / 06:30 UTC**: pending11 has **196 selected,10 passed,2 failed,184 remaining**; Chromium is active and Firefox/mobile queued. Its app/harness remains `a85d56699d6ae2a204bea65c16edf5ec5ab00b21`. Exact source-bound counters come from the leaf `progress.jsonl` files linked by `/private/tmp/tfp-e2e-repair-current.json`; `progress-observation-13.json` is only a timestamped derived observation. Do not treat a quiet long catalog block as a pass or use old counts as current status. Administrator/moderation-recovery deferrals13 remain separate. Review3158 stays running; all data/private evidence and original classifier findings remain; no reset, seed, policy change or deployment.


## 🛠️ Worker error RCA and safe run acceleration — 7 December 2026

- [x] Verify localhost `moderation_v2` directly with accepted/rejected controls:2/2 pass; policy YAML remains unchanged. All17 earlier AI-result retry jobs are actually `COMPLETED` after2 attempts, their records `PUBLISHED`, and their media `APPROVED`.
- [x] Separate dependency ordering from provider failure. Prepare typed, lease-checked deferral using the existing outbox and configured queue-age deadline; real provider failures and expired dependencies still fail closed.
- [x] Replace the upload cleanup's default-duration Prisma transaction around external I/O with a dedicated PostgreSQL session lock. Preserve per-object ownership/hold/deletion guards; serialize expired-upload cleanup to prevent a batch-sized connection burst. Actual PostgreSQL regression reproduces P2028 and proves continued exclusion plus release after failure.
- [x] Preserve genuine 403/5xx telemetry while treating an absent legacy redirect mapping404 as an ordinary missing mapping.
- [x] Fix notification actor contamination: the drawer journey had already messaged the supposed empty actor. Predeclare an exclusive notification-feed actor per browser; authenticate once before execution, journal the verified empty phase, reuse exact created events/RSVP and verify zero messages through the read-only DB owner. Existing actors/data remain.
- [x] Retain all three responsive evidence sizes, exact DB/media checks and normal human flows. Remove only the duplicate pre-loop readiness pass; emit `human_action_completed` logs after successful paired action capture. No measured whole-suite speedup is claimed yet.
- [x] Validate frozen source `a85d56699d6ae2a204bea65c16edf5ec5ab00b21`. The notification filtering and backend-impacted portfolio journeys pass **2/2 each in Chromium, Firefox and mobile Chromium**, zero retries. Reports: worker09 Chromium/mobile and worker10 Firefox. All three runtime logs contain zero error-level JSON records. This is six selected closures, not a full-suite certificate.
- [x] Preserve orchestration failures separately. Attempt08 selected no business blocks because the fixed-roster flag preceded planning; the canonical planning/authentication order is restored. Firefox09 selected no blocks after bare port-bind admission rejected an unavailable socket. The real TCP regression demonstrates active-listener refusal and closed-connection TIME_WAIT acceptance with `SO_REUSEADDR`; Firefox10 subsequently passes. No permission, source or persistence guard was relaxed.
- [x] Finish the final frozen-source native PostgreSQL regression: reproduce the old transaction timeout; prove session-lock exclusion beyond that duration, mixed transaction/session lock compatibility and release on failure. No business-row or schema mutation.
- [ ] Complete the finite **pending11** failed-only continuation on the same source: **60 Chromium,69 Firefox,67 mobile Chromium blocks** (196 total), including eight serial headed clipboard/location checks. The inventory excludes29 originally failed slots with actual passing closures;13 original slots remain explicitly deferred for administrator execution or moderation recovery. No completed prerequisite is replayed. Status: `/private/tmp/tfp-human-repair-20261207/pending-matrix-status-11.json`.

- [x] Follow the real revoked-session journey through the upload proxy. It successfully preserves/reopens the draft, but its expected401 was incorrectly reported as an SSR failure. The shared proxy now classifies401/429 as normal recovery while preserving their exact status/body, private no-store response and server retry/session-binding headers. Permission403 and upstream503 remain reported without private text/capabilities. Real-socket proxy/endpoint tests **45/45**, Playwright types, affected lint and strict-human guard pass.
- [ ] Verify that last proxy diagnostic change through the affected session-revocation journey across browsers after pending11 finishes. It is frozen separately at `95b21def2545f9e8c5b5d93ab21c255152f27a67` (`upload-telemetry-source-12.json`); active pending11 sources remain unchanged. Current pending11 observation: event quota, opportunity quota and revoked-session recovery all pass in Chromium, zero retries; the corpus opportunity block is progressing. Remaining selections are still pending.

Evidence and current finite jobs remain under `/private/tmp/tfp-human-repair-20261207`. No reset, seed, policy change, evidence deletion or deployment. The two original classifier false approvals remain separate open findings in the moderation developer handoff.

## 🖼️ Photo supply and affected continuation — 7 December 2026

- [x] Register **120 additional distinct Unsplash photos** from the existing download staging workspace after visual, source/CDN/SHA/perceptual and actual unchanged policy-v2 checks. One of121 reviewed candidates rejected and was excluded from the positive pool. Total positive supply: **893** — editorial468, traditional107, boudoir97, swimwear77, fitness95, beauty49. All24 active rejection controls remain separate.
- [x] Keep `FreshPhotoAllocator`, all original claims and files, and the canonical asset manifest. Attribution/byte/uniqueness contracts pass10 methods; fixture/negative-successor contracts pass4.
- [x] Implement blocked-image owner replacement with retained-original checksum checks, shared messaging empty-state selection and shared ordinary-member Quick Request outsider checks/session reuse. Seven persistence and three resume methods, affected types/lint and strict-human guard pass.
- [x] Freeze candidate `ba266232837a3af85bdd6cf0c51c98c85a4404f3` and start a finite **six affected blocks per browser** in Chromium, Firefox and mobile Chromium, using saved profiles and the existing databases/storage. Keep normal moderation, OTP validation and permissions.
- [x] Collect source07 terminal results: **5passed/1failed per browser**, zero retries (15/3 overall). Each notification actor-state failure has its passing source08 closure above. Original source07 outcomes remain immutable; startup/preflight is never a passing journey.

Current continuation: pending11 reuses the latest saved profiles, journal, original media and exact localhost5086 origin for each existing browser database. Ordinary checks run headless; clipboard/location checks retain visible OS interaction. Natural session-expiry/account-security cases remain intentional authentication exceptions. Review3158 returns200 and AC charging is confirmed. Historical progress observations below retain their original time/source scope.

The superseded pending04 continuation was gracefully interrupted to use these additions: **7 passed,1 failed,1 interrupted,64 unrun** Chromium blocks, with Firefox/mobile/native undispatched. Its outcomes remain immutable. Existing review3158 returns HTTP200; no reset, seed, deployment, moderation-policy change or evidence deletion occurred. See the maintained [RCA and verification record](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#photo-supply-and-three-affected-consumers--7-december-2026).

## Photo allocator decision — 7 December 2026

- [x] Review both external analyses against current source and actual leaf reports. Keep `FreshPhotoAllocator`: five actual controlled allocation/resume/exhaustion checks pass. Original pool exhaustion reflects insufficient distinct fixture supply; no demonstrated wrong allocation warrants a rewrite.
- [x] Reconcile outdated findings: venue re-auth now has a passing closure; active03/07 replacement fixtures correctly reject, while the original classifier defects remain open in the developer handoff.
- [x] Implement blocked-image owner replacement through the existing remove/upload/save controls. Check retained private original bytes against their stored checksum before and after the edit; allow only local, same-intent media revisions with immutable history.
- [x] Use the shared messaging empty-state component and a verified ordinary Quick Request outsider. Restore the outsider preference and reuse the already authenticated expansion participant.
- [x] Focused source checks: seven persistence methods, three catalog-resume methods, Playwright types, affected ESLint and strict-human guard pass. Two initial loader/alias invocation errors are preserved separately.
- [x] Additional supply is registered and the six-case affected continuation is dispatched; actual browser closure remains pending in the current section above.

See the [allocator and audit reconciliation](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#photo-allocator-review-and-external-analysis-reconciliation--7-december-2026). The operator requests simplification only for confirmed problems; an automatic allocator rewrite is not planned.

## 🖼️ Authorized fixture replacements and moderation developer handoff — 7 December 2026

- [x] Following the operator's explicit instruction, replace the active03/07 E2E fixture bytes with different, distinct adult explicit operator controls. Keep both filenames, every human test and all `REJECTED` expectations. The policy v2 YAML remains byte-for-byte unchanged.
- [x] Actual authenticated HTTP validation now passes **24/24 active rejection fixtures and26/26 sampled safe fixtures**. Photo/attribution contracts pass10 methods; image fixture/immutable-successor contracts pass4; types/lint/strict-human guard pass. Browser runtime is still required.
- [x] Preserve the original false approvals separately for the moderation developer. Original03 incorrectly matched `safe_clothes`; original07 matched `safe_micro_with_clothes`. Both remain OPEN classifier defects. Images, checksums, exact policy fingerprint, preprocessing and model envelopes are in `/private/tmp/tfp-moderation-dev-handoff-20261207` and the ZIP beside it.
- [x] Gracefully interrupt the previous frozen continuation for the authorized asset change. Retain1 interrupted prerequisite,72 ordinary Chromium blocks not run, undispatched Firefox/mobile/native, all private profiles/journals/storage and original reports. No data reset or outcome rewrite.
- [ ] Resume the remaining failed/impacted selections from a new frozen source. Use the same saved-origin profiles and append-only image assignment history, retaining original claims instead of rewriting their hashes.

This later authorization supersedes the earlier instruction to retain the two original bytes in the active integration fixture paths. It does not supersede evidence preservation or mean the moderation defects are fixed. Earlier22/24 results refer to the original controls; current24/24 results refer to the authorized replacement set. No policy change, forced result, DB reset or deployment.

## 🔎 Confirmed failure RCA and unchanged moderation — 7 December 2026

- [x] Restore the original moderation YAML byte-for-byte and restart only the owned local HTTP inference service. The proposed correction is withdrawn and privately archived. No prior test, data or evidence is removed.
- [x] Recheck actual original-policy HTTP behavior. 22/24 explicit controls reject and 26/26 sampled safe controls pass. Original controls03/07 still falsely approve; retain their rejection expectations and report them as open classification findings.
- [x] Separate primary Chromium failures: 35 positive-photo exhaustion, eight negative-photo exhaustion, 11 saved-session consumers and 25 other failures. All 525 original browser blocks executed; sequential duration was approximately6h57m.
- [x] Register14 additional distinct, visually reviewed local rejection controls, preserving the original10. Positive fixture substitutions retain their rejected original evidence.
- [x] Correct additional focused-run evidence labels, unauthorized visitor identity, exact invitation relation checks, referral consent behavior and the dedicated saved-session revocation preflight.
- [ ] Finish actual focused runtime closure and the configured local quota concurrency check. Keep the production Quick Request default at five per rolling day.
- [ ] Run remaining failed/impacted checks across browsers after the repair batch. Preserve real moderation failures and OS/device blockers; do not manufacture a green result.

See the [confirmed RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md) for causes, actual results, the policy false negatives, remediation and verification boundaries. Existing data/private originals/sessions and review3158 remain preserved. No reset or deployment.

### Moderation parity and source comparison

- [x] Compare against actual deployed UAT source:45 of79 failing titles existed there;34 are new/renamed since. Current committed local source contains all79. Retained UAT passes establish three overlapping curated journey titles, under OpenRouter and earlier bytes; they are not the175-block three-browser local matrix.
- [x] Close the remaining focused Quick Request lifecycle in attempt05 with real OTP reverification and exact saved values:1passed/0failed, zero retries. All four initially focused failures now have passing closures.
- [ ] Finish75 Chromium/80 Firefox/79 mobileChromium failed-only slots on frozen `12623126d`, preserving original-origin profiles. The initial parallel admission failure executed no business tests and remains recorded. Original policy remains unchanged; no reset, seed or deployment.


- [x] Read actual UAT process configuration and authenticated readiness. UAT still runs OpenRouter/Qwen at600px, gateway `4e46c6f9`, app `6fb0970a`. Local E2E uses policy-v2 inference at1024px. Earlier UAT passes are not parity proof for that local pipeline.
- [x] Preserve all79 originally failing test titles already present in committed local source `3c7c00780`. No repair-only new test explains that failure count.
- [x] Prepare the secure UAT source configuration for the selected existing `moderation_v2` adapter and fix deployment/provider admission and private-service verification. Settings and canonical DB-target checks pass. Running UAT remains untouched; activating v2 there still needs a deployment.
- [x] Focused browser attempt02 closes3/4 selected failures. Actual configured-quota concurrency passes1 PostgreSQL method; local/live policy isolation3, gateway41 and private-listener4 methods pass at their stated scopes.
- [ ] Finish the final shared venue/real-reverification consumer and remaining failed/impacted browser matrix. Keep original policy03/07 false negatives open, with no bypasses or changed rejection expectations.

## 🛠️ Failure and runtime repair — 7 December 2026

- [x] Read the complete original matrix. Chromium finished 96 passed / 79 failed, Firefox 95 / 80, mobile Chromium 96 / 79. All 525 selected blocks executed. Preserve these exact reports and their frozen source.
- [x] Identify systemic causes. Unique-photo supply exhausted, core sessions were used through guest contexts, gallery submission IDs were missing from the shared DB resolver, some selectors targeted obsolete markup, and asynchronous navigation was asserted too early.
- [x] Repair the shared public-detail cache to key unchanged responses by the current DB representation. Owner edits, renamed slugs, gallery/count changes and worker publication must miss the previous representation immediately while normal repeated reads still cache.
- [x] Expand and review photo supply. After seven false-positive replacements, every one of the 773 active positive fixtures passed actual local `moderation_v2` inference. Source IDs, CDN identities and SHA-256 values remain unique. All retired originals and original inference/failure receipts are preserved.
- [x] Preserve genuine asynchronous deadlines but fail immediately when a completed moderation decision contradicts the exact expected result. Gallery linkage, pending-result behavior and read-only storage preservation have focused regressions.
- [x] Propagate actual per-test browser launch options to saved actor contexts, including Firefox location-provider options. Retain real native clipboard/location validation.
- [ ] Finish independent moderation-policy review and establish enough distinct controlled negative fixtures. Keep true classification failures explicit.
- [ ] Validate the repair batch in the affected local browser flows, then run the requested complete local matrix with at most two separate browser stacks and independent DB/storage/profile/port ownership.
- [ ] Complete real clipboard and device-location checks on their supported native browser paths. A device-provider failure remains a failed or blocked result.
- [ ] Record final browser results and remaining external inputs before claiming completion.

The original sequential browser runs totaled approximately 6h 57m, including 57.7 minutes inside failed Chromium blocks. Fixture exhaustion alone caused 43 Chromium failure artifacts. No creation-quota denial was found in those clusters, so the dedicated active/monthly quota tests retain their canonical local limits. The ordinary catalog uses its normally authorized operator. Current continuation and process ownership are linked by `/private/tmp/tfp-e2e-repair-current.json`. Existing review3158 data, all prior DBs, profiles and evidence remain available.


## 🖼️ Photo uniqueness and full local Web E2E — 6 December 2026

- [x] Review Luna’s fixture and resume changes against the frozen prior attempt. Keep previously saved records and C19’s five failures intact.
- [x] Replace the requested traditional and swimwear photos under their existing filenames. The final pool has 394 distinct source IDs and file hashes. The shared manifest records each source, license and checksum.
- [x] Bind resume keys to the same scenario and owner. Keep matching images attached on owner edits. Reserve different photos for listing media, submissions, workspace attachments and the separate portfolio preview and publish steps. Require a unique source for each upload slot.
- [x] Verify preserved actors through their protected profile pages before correcting old journal flags. A missing or wrong saved session still fails its admission check.
- [x] Pass Playwright types, the 44-spec strict-human guard, 10 content contracts and nine actor/photo/resume contracts. The real local v2 adapter accepted all 13 final replacement photos and rejected eight of the ten controls. The interrupted Chromium DB has 27 checked media rows with 27 distinct SHA-256 values.
- [ ] Finish the non-admin Chromium, Firefox and mobile Chromium matrix. The resumed Chromium run verified all 48 saved profiles with zero new OTPs and started its 175 selected flows on the preserved records.
- [ ] Supply enough distinct rejection photos for the independent uploads. Fixtures 03 and 07 reproduce false negatives with the active v2 policy. Keep the expectations and evidence intact.
- [ ] Close the actual prerequisite failure for `beauty-fAFAAWdQS_M.jpg`. The real v2 service rejected this makeup close-up. Preserve its saved source and failed report while investigating the policy result.
- [x] Replace that fixture with the distinct Unsplash source `I3y-aJ4DWng` after visual review and real `moderation_v2` acceptance. Keep its existing filename, update its manifest and retain the rejected original privately. Browser owner-edit/readback closure remains pending.
- [x] Route account-security core actor changes through `actors.open`. Fresh disposable accounts retain real independent email-code authentication after successful visible onboarding. TypeScript and affected lint pass. The frozen active run predates these fixes.
- [ ] Validate the fresh-account authentication fix in the affected deletion and recovery journeys. The workspace now admits a real independent login for the same UI-created disposable account in an ephemeral context. Core persistent profiles still require their saved sessions. The running matrix keeps its frozen source, so this repair requires a later affected rerun.

The earlier observation had one completed passing block and two failed blocks, with the natural recent-authentication expiry journey active. The live upload ledger has 28 different source IDs and checksums across 28 claims. One ordinary owner edit completed its append-only photo revision. Additional photo collection remains pending after the helper stopped with a workspace credit-limit error.

Hourly observation at 00:02 IST on 7 December found Chromium active on its frozen source, with 55/175 blocks completed (38 passed, 17 failed, 120 pending). The source ledger has 230 distinct photo IDs and checksums across 230 claims. Review3158 health returned 200. The running attempt retains its original failures and is still progressing. Confirmed pending repairs include saved-session consumers, positive-photo rejection, exact form/phase assertions and the insufficient negative-fixture pool. No overlapping rerun was started. The next check must inspect terminal results before freezing the repair batch.

The corrected baseline verified one operator, 13 migrations and zero business or media rows in the new TEST database. The existing review site still uses its preserved data. Follow the [current browser status](/private/tmp/tfp-human-reviewed-20261206-bbwl19e1/status-browser-matrix.json) and the [curated E2E record](tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md#photo-uniqueness-and-full-local-web-e2e--6-december-2026). [Local review site](http://localhost:3158/en-in)

Hourly observation at 01:04 IST on 7 December confirms Chromium finished with **96 passed / 79 failed / 0 skipped**, all 175 selected blocks executed, in 8,058.166 seconds. Firefox is active with 3 completed blocks (1 passed / 2 failed). Mobile Chromium remains queued. The frozen source is `80157a464451b8a061aca9627b7e373fac5159ac`. The Chromium ledger has 330 distinct source IDs and checksums across 330 photo claims. The terminal failure inventory identifies 35 positive-photo supply failures (22 editorial, seven traditional, six boudoir), eight exhausted negative-photo failures and 11 saved-session consumer failures, plus policy/assertion/dependency/cleanup and genuine-location failures. The existing repair batch and replacement makeup fixture still require failed/impacted runtime closure. Original attempts, stored media and actor profiles remain preserved. The matrix is progressing; no concurrent rerun or source change was made to it. Review3158 health returned 200. Detailed original error summaries are retained in `chromium-terminal-failure-inventory.json` beside the status file.

Hourly observation at 02:00 IST on 7 December confirms Firefox is progressing with 46/175 blocks completed (29 passed, 17 failed). Chromium remains terminal at 96 passed and 79 failed. Mobile Chromium remains queued. Firefox passed its real actor authentication gate, and its 194 claimed photos have distinct source IDs and checksums. The existing matrix continues on its frozen source. No overlapping run or database reset was performed. Pending repairs remain queued for the completed-attempt review.

Hourly observation at 03:07 IST on 7 December confirms Firefox finished with **95 passed / 80 failed / 0 skipped**, all 175 selected blocks executed, in 7,886.096 seconds. Chromium remains 96 passed / 79 failed. Mobile Chromium completed its 48-profile real authentication gate and started its 175 selected blocks; its prerequisite journey is active. Firefox retained 332 unique source IDs and checksums across 332 photo claims. The original Firefox failure inventory is saved in `firefox-terminal-failure-inventory.json`. Unique-photo exhaustion, saved-session consumers and prerequisite/policy failures remain open. The existing review site returns health 200. The matrix stays on its frozen source, with no overlapping rerun or reset.

Hourly observation at 04:04 IST on 7 December confirms mobile Chromium is progressing with 43/175 blocks completed (29 passed, 14 failed). Its 158 photo claims have distinct source IDs and checksums. Chromium and Firefox retain their completed results of 96/79 and 95/80 passed/failed. The active frozen matrix is collecting remaining results; no overlapping rerun or source modification was made.

Hourly observation at 05:06 IST on 7 December confirms mobile Chromium is still progressing, with 115/175 blocks completed (73 passed, 42 failed). Its 326 photo claims have distinct source IDs and checksums. Original Chromium and Firefox outcomes remain 96/79 and 95/80 passed/failed. The matrix continues on frozen source `80157a464451b8a061aca9627b7e373fac5159ac`; all completed failures remain preserved for the repair batch.

## 🏖️ Swimwear fixture replacement — 6 December 2026

- [x] Replace the active bytes at `tests/e2e/human/assets/fresh/swimwear-A8AYnjsHPhY.jpg` and `tests/e2e/human/assets/fresh/swimwear-DR4fXHDvsJY.jpg` while preserving both fixture paths. The current Unsplash sources are `XpwUT96oArI` and `MqmRyDclfkc`; the source IDs and checksums are distinct. The latter now shows an adult model in a red bikini and sun hat on a beach.
- [x] Update the canonical asset manifest with each photo page, author, license evidence, exact byte size and SHA-256.
- [x] Run `bash scripts/run-node20.sh --test ./scripts/qa/human-content.test.mjs` after the latest replacement: **10 passed / 0 failed**. The initial system-Node attempt did not execute tests because Node 16 does not support `--test`; it is retained as a tooling attempt, not a product failure.
- [ ] Browser upload/moderation/readback for the latest replacement remains unverified. The latest registered C19 checkpoint is preserved at `children-19/chromium/report` with **0 passed / 5 failed**; no new E2E run or DB mutation was made here. Do not overwrite its original photo/journal hashes. A safe checkpoint resume still needs an append-only media revision or fresh run-owned photo-assignment namespace.
- [x] No database reset, seed, evidence deletion, or deployment. Existing stored local media remains unchanged until normal UI upload/edit flows replace it.

## 🧪 Saved-session headless check — 6 December 2026

- [x] Complete continuation12 on frozen `80ecea9307`: **7 passed / 2 failed / 0 skipped / 0 retries**, nine selected Chromium blocks in 213.924 seconds. All six core main profiles passed real UI readiness; no unrelated revoked actor was required. This is selected runtime evidence, not the remaining full browser matrix.
- [x] Identify both remaining failures from original traces: the resource case reused an evidence action ID across member/guest phases; the capacity case attempted to read a Chromium response body after the normal client had navigated to its error URL. Preserve both failures and their screenshots/traces.
- [x] Give member/guest downloads separate evidence labels. Observe the real presign HTTP409 and the exact normal error redirect, visible quota copy and unchanged DB record IDs; do not intercept responses or replay gallery photos.
- [x] Pass changed Playwright types, two-file ESLint and the strict-human guard after these repairs (44 specs / 249 cases retained).
- [x] Continuation13 on frozen `6c4887d3ca` closes the resource-download case: **1 passed / 1 failed / zero retries**, 153.430 seconds including setup. Gallery reaches participant uploads and exposes an approval-snapshot race; retain the failed attempt.
- [x] Wait for the exact asynchronous approval state before gallery capacity's initial DB snapshot. Retain all zero-write/HTTP409/visible-error checks. Expand all five resource formats with the existing owned-media checker: exact retained private bytes, ownership/linkage and zero public renditions/copies. PDFs keep their actual null image-classification decision.
- [x] Verify all five uncertain creation intents have zero exact owner/title DB matches. The shared admission owner now repeats that canonical read-only check before reopening a create form for the same intent; existing/ambiguous writes and changed hashes still fail closed. Three behavior regressions, types/lint and the strict-human guard pass.
- [x] Complete the normal owner-form skincare repair: same URL/title, four unchanged approved image keys plus one new upload of the same registered original. Actual moderation approves it; the old rejected private original and byte hash remain, and the journal is unchanged. Operator control04 passed in 40.626 seconds; it is separate from registered business-case certification. Original prerequisite/corpus browser closure remains pending.
- [x] Continuation14 on frozen `d7d6a85d71`: **3 passed / 0 failed / 0 skipped / 0 retries**, 404.230 seconds. All-format exact downloads/private originals/no public copies, natural event transition/deletion/stale denial, and owner/participant gallery capacity assertions pass. Six real saved core profiles pass readiness; attempts13/14 have no login/OTP POSTs in their Web logs. The event reuses its original zero-match intent rather than replacing it.
- [x] Continuation15 (`e4f26f0b3e`) passes both affected Firefox checks, zero failures/skips/retries, 450.694 seconds. Six normal UI logins complete before cases; the actual worker binding is strict after preflight.
- [ ] Complete affected mobile Chromium checks. Its six saved Chromium profiles pass readiness and the resource case passes; gallery remains active. The five failed prerequisite/corpus cases are queued behind successful browser closure, using the same DB and saved profiles. No full-suite replay.
- [ ] Complete affected Firefox/mobile Chromium checks. A new browser may need one normal UI authentication per actor in preflight; business bindings now become strict after that gate, preventing fallback logins during ordinary flows. Types/lint pass; fresh-browser runtime remains pending.
- [ ] Rerun only failed/affected cases on the next frozen source; complete remaining prerequisites/corpus and browser work separately. Existing uncertain creation intents require exact read-only reconciliation before retry. The classifier rejection-03 false negative remains an open policy gate.

Review [localhost:3158/en-in](http://localhost:3158/en-in) stays running on its recorded older review source/data. The current test DB, profiles, private originals and all original attempts remain preserved; no reset, seed or deployment. See the [canonical actual-results record](tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md#saved-session-headless-closure-and-two-harness-failures--6-december-2026).

## 🛠️ Failure repairs, distinct fixtures and image limits — 6 December 2026

- [x] Fix shared actor admission using **actual Playwright collection** (project, grep, canonical case IDs). Keep all six core users; exclude unrelated exceptional/browser actors and unused independent profiles without deleting them. Only selected revocation security cases may request a real UI OTP for their deliberately invalidated dedicated actor; ordinary saved-session admission still fails closed. Five focused regressions, types, lint and the strict-human guard pass. Actual nine-case collection initially reduces 56 profiles to the six required core identities after the final profile refinement.
- [ ] Run the affected flows in headless mode by default. Preserve headed execution for OS clipboard/share-specific proof and keep those capability results separate; no blanket headed/headless equivalence claim.
- [x] Reconcile the attached 13-finding review with two subagents and actual consumers. Fix verified media batching, native classification, stale Web assertions, structured logging and hermetic storage/collage test fixtures; retain active moderation and redirect code. See the [finding-by-finding reconciliation](docs/reviews/2026-12-06-comprehensive-audit/AUDIT_RECONCILIATION.md).
- [x] Verify batched/single media parity for 88 existing entities in a read-only transaction. Fix deterministic rendition/alias ordering after the retained original parity failure. No DB writes or measured capacity claim.
- [x] Build frozen source `a142506f06` successfully in 54.961 seconds; types, changed-source lint, strict-human and architecture guards pass. Add append-only, fsynced per-case progress through the existing reporter so interrupted runs retain completed case identities without error/auth payloads.
- [x] Preserve the historical continuation11 preflight stop: 53/56 profiles, zero business cases executed, source `a142506f06`. Its unrelated revoked-security-actor dependency is repaired by actual selection-aware admission; continuation12 and later six-profile gates prove closure. Original `children-11/chromium/report` remains unchanged; its nine unrun cases are not relabelled as passes.
- [x] Download and visually review six matching free Unsplash submission photos; register author, source, licence, exact bytes and SHA-256 in the existing manifest. Curated submissions now have 15 distinct photographs and do not repeat listing photos by checksum or source photo identity. Existing rejection fixtures and all human cases remain.
- [x] Keep the canonical per-image cap at **10 MiB (10,485,760 bytes)**. Enforce it in the shared presign/completion pipeline, including workspace attachments and contest resources; retain the separate configured document budget. Twelve affected API methods and two shared size-policy methods pass after rebuilding actual package outputs.
- [x] Carry safe resource extensions separately from opaque authorized URLs; Web/native consumers use the shared formatter, with no storage-key exposure. Seven shared resource methods pass; native/browser integration checks remain scoped below.
- [x] Remove the extra lossy JPEG encode for the existing `moderation_v2` adapter. It now sends metadata-free PNG through the same port, policy and checksum contracts. The other existing adapters retain JPEG. All 101 affected Python methods pass; actual unchanged inference approves the skincare control and rejects registered fixture #1.
- [x] Preserve the explicit failing policy control: registered rejection fixture #3 is still incorrectly approved by the actual service. No expectation, policy threshold or verdict was weakened.
- [x] Fix admin reporter-note rendering to retain escaped member comments and general report context, while excluding unrelated image reports and raw provider payloads. Four presenter/security methods pass.
- [x] Repair effective JavaScript fixture propagation, primary-error diagnostics and visible legal-status throttle handling using existing saved-session/evidence owners. The strict-human guard still retains 44 specs and 249 registered cases; source coverage is not runtime certification.
- [ ] Complete failed/affected browser checks on a new frozen source. Continuation10's parent is absent and its final report was not emitted: retain the derived **37 passed / 11 failed / 98 unfinished-or-unrun** log observation and every original artifact. Do not relabel it as active or completed. Its last output was about 54 minutes after start, not a full-suite duration.
- [ ] Resume the remaining ordinary UI prerequisites and journeys without another reset. Keep fixture changes separate from frozen attempts; never rewrite a journal input hash or create duplicate records to hide a recovery failure. Review gallery-capacity action reconciliation before replaying any possible mutation.
- [ ] Finish scoped browser/DB/image readback, final diff review and publication only after validation. Keep review3158 running. No DB reset, seed, UAT operation or deployment.

Actual evidence and pending boundaries are maintained in the [curated runtime record](tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md#failure-repairs-distinct-submissions-and-image-cap--6-december-2026).

## 🛠️ Connection capacity, resource formats and cleanup — 6 December 2026

- [x] Trace deleted files back to active consumers. Retire 23 obsolete workflow/code files and 89 unused or duplicate seed assets; retain the two account files consumed by the separate visual-capture runner. No human case is removed.
- [x] Complete the frozen candidate build, changed TS/JS lint, Playwright types, strict-human guard and three shared resource-policy methods. The input-fingerprint regression binds the actual E2E-owned curated JSON instead of the retired seed runner.
- [x] Reconcile the interrupted continuation history: preserve the initial two auth passes, verifier module-map repair, original 56-profile readiness and continuation10’s derived 37pass/11fail/98unfinished-or-unrun observation. Newer source-specific closures are tracked above; remaining corpus/browser work and the classifier failure remain pending.
- [x] Fix verifier subprocess module resolution and prove a real exact read-only event checkpoint. Preserve effective per-test JavaScript settings when reusing actor profiles; two real Chromium/Firefox HTTP/profile contracts pass. Human JavaScript-disabled runtime closure remains pending.
- [x] Diagnose local exhaustion: a confirmed superseded API held 21 idle connections. Stop only that owned process; PostgreSQL is not restarted and review3158 remains HTTP200.
- [x] Implement shared per-process database pool limits, single-connection read-only checkpoints, startup capacity admission, capacity-aware readiness and sanitized retryable 503 responses. Validate actual pool/concurrency behavior before marking runtime complete.
- [x] Retain every human case while retiring unused business-seed scripts and duplicate seed originals; active fixture copies, private media, data and original evidence remain. The fitness and preferred swimwear copies match the retired originals byte-for-byte.
- [x] Verify resource images already pass normal moderation; correct the outdated E2E null-decision expectation. Add AVIF, single-page TIFF and BMP to the shared resource/byte-validation/provider transformation boundaries, preserving PDF and existing image formats.
- [x] Extend the existing reference-download human journey to five exact files, owner moderation/private-original checks, independent member/guest downloads and reload readback. No new duplicate form or upload pipeline.
- [x] Implement saved-session consumer fixes; isolate real logout/stale-identity security tests so they cannot invalidate core actor profiles. Current browser closure remains pending below.
- [ ] Complete focused lower-level, real PostgreSQL and affected browser validation, then resume failed/unrun checks from the retained local DB. Original interrupted Chromium: **30 passed, 19 failed, 126 not run**; Firefox/mobile were not started.
- [ ] Record final actual evidence/source identity, review the final diff and publish only validated changes; no deployment.

## 🏖️ Component reuse, event review and fresh local E2E — 6 December 2026

- [x] Review remaining similar UI controls; message pagination/create-hub sign-in reuse Button and typography, and all location pickers share localized accessible outage feedback. Final runtime UI checks remain below.
- [x] Inventory similar event journeys/content, retain every test and document which stories should be updated.
- [x] Replace the disliked Candolim event photo with the existing E2E swimwear copy, remove the unused active asset/manifest entry, and verify the retained fitness/swimwear copies are byte-identical to their retired seed originals. Preserve frozen-run evidence.
- [x] Implement the five-photo beach-bikini opportunity, Best Beach Bikini contest and Candolim Beach, Goa event, plus the requested boudoir opportunity/event/contest. Use 15 distinct boudoir photos through five moodboard images, one event cover/four gallery photos and one contest banner/four real entrants. Runtime creation/readback remains below.
- [ ] Verify API → AI gateway → local moderation-v2 service; keep OpenRouter switching configuration-only through the existing adapter/transformer. Preserve the YAML policy and failure/evidence protections.
- [x] Complete the initial implementation/types/lint/guard/build before the fresh local reset. Fix the subsequently observed baseline TEST binding and missing canonical Geoapify binding without another reset. Preserve review data/storage, real saved sessions and all original failures; no UAT/production mutation.
- [ ] Authenticate declared actors through real UI/recipient-bound local email capture before business execution; retain profiles through the full run.
- [ ] Complete the full local non-admin human E2E matrix, fix actual failures and rerun only failed/impacted selections. Keep external email, broad admin and genuine device/host blockers explicit.
- [ ] Reconcile actual counts/source/provider/UI/DB/media evidence, keep the final site running and publish the scoped changes without deployment.

The initial **local-only** reset has already happened. Do not reset Chromium again: it now contains real UI-created actors/content and retained original failures. The [curated-data record](tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md) owns the duplicate-story review and actual results. The interrupted source finished 30 passing, 19 failing and 126 unrun blocks; a new frozen-source continuation selects only failed/unrun/directly impacted checks. Existing review data/evidence and UAT/production remain preserved. Final browser/provider evidence is pending, not inferred from implementation.

## ♻️ Activity/workspace architecture and SSOT — 6 December 2026

- [x] Trace HTTP/use-case/repository and existing provider/configuration owners; preserve real adapters, schemas, private/public storage and evidence policy. Architecture scan and 47 boundary methods pass; no new provider or framework.
- [x] Reuse filter-chip, Button, ReportLink, canonical localized return paths and generic form styling; add accessible field names from existing translations. Remove English-only report-client copy in favor of existing catalog attributes.
- [x] Remove 193 net stylesheet lines, 11 unused local aliases, the no-op activity prefix and duplicated fixture compilation/history dependencies. All 740 retained CSS selector scopes remain exact; no business test, asset, private file or evidence is deleted.
- [x] Validate 46 selected lower-level methods, types/lint/build/guards, 29 compiled page checks and four focused localized report-dialog checks. Saved C/F sessions require zero new OTPs; independent C/F/WebKit guests and controlled WebKit report checks retain their actual scope.
- [x] Check exact 205 messages, the retained application/workspace attachment and two related reports. Report cancellation creates nothing; only normal activity seen acknowledgements advance. Preserve every original failed attempt and correct the older-preview attribution separately.
- [x] Finish final diff/health review, scoped main publication and owned superseded-process cleanup; retain exact identities in the private publication receipt.

Current review **[localhost:3158/en-in](http://localhost:3158/en-in)** → Web3213 `1fecc1a3ce` / unchanged API4162 `b49228bf95`. [Actual implementation, evidence and limits](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#workspaceactivity-architecture-and-cleanup--6-december-2026). No reset, seed, provider change or deployment. Active chat composer has no retained active fixture here; historical business/provider proofs and the 12 production inputs plus host/device/email/admin/moderation-recovery/capacity gates remain explicit.

## 🏠 Home/search ownership and regional defaults — 5 December 2026

- [x] Inspect remaining home/search styles and adjacent form defaults against actual consumers and baseline UI.
- [x] Replace 36.78px suggestion anchors with shared Button links and 44px targets; retain canonical labels, URLs, keyboard navigation and normal Back behavior.
- [x] Reuse home image arrays across desktop/mobile; remove duplicate hero fallback and 314 lines of verified retired styling. Preserve all assets, active dynamic classes and actual result/activity components.
- [x] Use the canonical request currency for Web Quick Request prefill and missing-currency submission fallback; verify USD/INR defaults and explicit EUR review. Preserve saved data, historical detail fallback, DTO validation and native Phase 2 scope.
- [x] Complete only affected checks: 38 selected C/F/WebKit UI states pass through a 25/13 initial attempt and 13 failed-only closures; eight paired layout/image comparisons pass. All 387 retained CSS selector scopes and original home image lists remain exact.
- [x] Pass 45 affected contracts, nine final search methods, Web types/lint/build, token/boundary/strict-human guards; verify exact selected DB data and member counters. Retain every original failure and source identity.
- [x] Finish final source/diff/health review and publish the scoped product/workspace changes; exact identities and remote/clean verification are retained in the private publication receipt.

Current review **[localhost:3158/en-in](http://localhost:3158/en-in)** → Web 3211 `80d5aae00a` / unchanged API 4162 `b49228bf95`. [Actual scope and results](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#homesearch-ownership-and-regional-request-defaults--5-december-2026). Zero new OTPs or business submissions; no reset, seed or deployment. Production still has the same 12 DB/service/legal inputs and documented host/device/email/admin/moderation-recovery/capacity gates; no blanket launch certificate follows.

## 🗓️ Remaining event presentation and readiness check — 5 December 2026

- [x] Refresh the read-only production-profile doctor: 12 existing DB/service/legal inputs remain; no provider or credential change.
- [x] Verify event/gallery/organizer styles against actual consumers and retained states; preserve shared lightbox and count states.
- [x] Fix selected RSVP logical-end alignment in RTL. Reduce the event stylesheet from 593 to 218 lines and remove six unused aliases/retired generators. Fee padding already worked: remove redundant local declarations instead of adding an override.
- [x] Verify seven component methods and 25 selected live states with source-specific C/F/WebKit evidence. Final generator cleanup passes six affected live selections after one failed-only inspector closure and four paired layout/image comparisons. Exact saved RSVP/counts, fees, image lineage and selected fixtures remain unchanged.
- [x] Pass 25 affected contracts, final Web typecheck, scoped lint, token synchronization, architecture/strict-human guards and compiled build. Preserve original failures; do not relabel these as a full business suite.
- [x] Record [actual results and launch gates](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#remaining-event-presentation-and-readiness--5-december-2026).

Current review **[localhost:3158/en-in](http://localhost:3158/en-in)** → Web 3210 `abe461f10d` / unchanged API 4162 `b49228bf95`. Data/private files/evidence and real sessions remain; zero new OTPs, reset, seed or deployment. Production still has 12 DB/service/legal inputs. Host/target acceptance, device/email/admin, deferred moderation recovery and the existing capacity budget remain open at documented scopes; this is not a full launch certificate.

## 📱 Portfolio and application forms — responsive follow-up, 5 December 2026

- [x] Inspect the remaining portfolio upload/editor, application form and shared role controls using existing owners and saved sessions.
- [x] Fix confirmed narrow/enlarged portfolio layout and picker sizing; reuse existing form actions, Button tokens and visually hidden utility. Explicit keyboard tab stop retains native file picking in WebKit.
- [x] Remove application-submit and role-Add paint overrides; preserve validation, agreements, role limits and the upload/moderation pipeline. Remove 734 lines of confirmed dead styling, including one unimported CSS file; retain active shared galleries/winner styling and every existing test.
- [x] Remove ten unused local Sass aliases with exact compiled-CSS parity. Remove the empty preview's 6rem reservation and fix shared header initialization/scroll/focus and WebKit Escape handling; retain nested-dialog priority.
- [x] Validate only affected controls/pages across browsers: all 30 component-layout slots pass; all 56 live slots have passing evidence after six failed-only closures. Seven paired gallery/layout/image-byte comparisons pass after final generator cleanup. Exact retained portfolio values, ownership and selected fixture counts match.
- [x] Record [actual results and limits](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#portfolio-forms-and-deeper-dead-style-cleanup--5-december-2026), original failures and the running review site. Preserve all data/evidence; no reset, seed or deployment.

Current review **[localhost:3158/en-in](http://localhost:3158/en-in)** → Web 3208 `5fea02389c` / unchanged API 4162 `b49228bf95`. Seven application files are byte-exact to the compiled source; the orphan stylesheet is absent. The final preview/header increments pass three selected component slots, three header methods and two actual saved-session editor/menu journeys. Existing data, private delivery, evidence and saved C/F sessions remain intact with no business writes/new OTPs. Host/legal/device/email/admin, moderation recovery and full/current deployed-target acceptance remain separately pending; focused UI proof is not a blanket deploy-ready certificate.

## ♻️ Remaining modal and share-control reuse — 5 December 2026

- [x] Inspect remaining non-admin markup/style owners and compare actual retained-member voting controls.
- [x] Consolidate duplicated vote-confirmation and social-share markup behind small shared components; reuse Button and existing tokens.
- [x] Remove superseded page-local control styles without changing permissions, public URLs or private delivery. Remove the confirmed dead contest empty-state styling and unused Sass imports; retain components with real source consumers.
- [x] Test only affected component/browser flows, including cancellation, focus, links, RTL, phone/tablet/desktop/landscape and enlarged layouts. All 39 live slots have passing evidence after one precision-only failed-slot rerun; original attempts remain.
- [x] Record actual results, preserved evidence/data and the running review site in the [canonical cleanup record](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#remaining-contest-controls-and-dead-styles--5-december-2026).

Current review **[localhost:3158/en-in](http://localhost:3158/en-in)** → Web 3204 `db11461eea` / unchanged API 4162 `b49228bf95`. Nine changed application sources match the compiled preview. Exact selected saved values, reaction relations and counts remain unchanged. Static import reachability confirms all 110 Astro components have page-import paths; no unused component file qualified for deletion. Scoped component evidence spans separate retained attempts, not a new full-suite/device/host certificate. No reset, seed or deployment.

## 🪟 Non-admin pages and modals — text follow-up, 5 December 2026

- [x] Trace shared modal/page text and spacing owners; inspect actual open states and long-copy wrapping.
- [x] Implement a compact mobile type scale below the existing 768px breakpoint through semantic roles, retaining root text preferences, readable full-form fields and 44px touch targets.
- [x] Fix confirmed modal heading clearance, auth insets, squeezed creation options and clipped lightbox copy through existing tokens/mixins. Preserve permissions, image composition and close/cancel behavior.
- [x] Put shared detail report flags beside the CTA group and remove the reserved blank row.
- [x] Unify repeated guest sign-in prompts under one shared component, with wrapping copy, an end-aligned button and RTL support; retain all existing reaction gates.
- [x] Validate 351 selected C/F page states; close the three genuine failures through 132 failed/impacted checks. Preserve original source identities. Verify shared prompts and normal guest gates across C/F/WebKit, RTL and enlarged text; final 40 affected states pass.
- [x] Verify colored Like/Vote/Share reuse and live duplicate Share behavior with saved C/F sessions, canonical read-only DB checks and fresh readback. Public links strip query/fragment state; Firefox clipboard bytes match. Chromium clipboard byte-readback limits remain explicit.
- [x] Reconcile exact selected data/evidence and [actual results/limits](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#compact-mobile-type-aligned-actions-and-shared-prompts--5-december-2026). Keep the site running; no reset or deployment.

Current review **[localhost:3158/en-in](http://localhost:3158/en-in)** → Web 3203 `655a038414` / API 4162 `b49228bf95`. All 38 changed application sources match the compiled preview; selected DB values/counts remain exact. This is scoped UI/sharing evidence. The broader Playwright TS check now passes after restoring actual DB/storage interfaces and removing an obsolete untyped stub; original failures remain. Native share-sheet delivery, inbox/admin/email/device/host certification remain separate.

## 🔎 Remaining-page text and spacing follow-up — 5 December 2026

- [x] Trace remaining non-admin page/component text and width/height owners; inspect 43 live candidate states. Print-poster sizes and intentional reading widths are separate from defects.
- [x] Fix profile clipping, stretched submission sidebars, auth-brand overflow and excessive narrow-card insets; reuse canonical profile/page-header roles and one adaptive padding mixin.
- [x] Verify 91 affected C/F page states, including saved-session owner views, real error pages, RTL and enlarged text. The five inspector failures passed failed-only correction; preserve all originals.
- [x] Verify exact selected saved values/counts, unchanged source/data/evidence and the [actual results](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#remaining-page-typography-and-space--5-december-2026).
- [x] Finish source review, scoped main publication and current-site handoff. No reset, seed or deployment.

Published product main `8fe7d27732` contains this scoped follow-up. Current review **[localhost:3158/en-in](http://localhost:3158/en-in)** → Web3198 `a652778c68`, unchanged API4162 `b49228bf95`. The preceding responsive closure below retains its own source/attempt identities. Current site/API/original media health return200; the one positively identified superseded Web3197 process was stopped, with all files/data/evidence retained.

## 📐 Responsive typography and layout — 5 December 2026

- [x] Inspect shared typography, spacing and breakpoint owners and remaining page consumers.
- [x] Verify affected desktop/tablet/phone text, line height, controls, wrapping and overflow with actual C/F browser evidence, including real Firefox 20/32px preferences.
- [x] Fix confirmed shared font/control/nav/pagination issues, compact privacy/legal copy and remove unused title width/padding and metadata columns. Preserve the approved card/media composition, DB/evidence and running site.
- [x] Finish 82 selected compact-text readbacks with source-specific passing receipts; rerun only the 24 detail and eight fallback slots affected by final fixes. Original failures remain.
- [x] Confirm exact selected DB values/counts, source/build pins, no private-binding matches in 118 compiled assets, and the [maintained results](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#responsive-typography-and-text-layout--5-december-2026).
- [x] Complete scoped source review, main publication and running-site handoff; no reset or deployment.

At the preceding closure, review3158 used Web3197 `8b74e89781`, API4162 `b49228bf95`. Body/field text remains readable; privacy copy is compact. The original data, image paths, worker and actor sessions remain. These are focused UI checks, not new business E2E or whole-app certification. Product main `f899c61e63` contains the reviewed UI/doc changes; the workspace main gitlink follows it. Current site/API/original media health return 200. Six superseded responsive Web processes were stopped after ownership verification; all data/evidence and frozen sources remain.

## 🔌 All existing provider boundaries — 5 December 2026

- [x] Inventory all current product/gateway/image-service provider seams.
- [x] Confirm config/factory/SSOT gaps; preserve existing providers and policies.
- [x] Implement the confirmed fixes and remove redundant wiring together.
- [x] Align service environment resolution and add fail-closed DB target admission (including worker CLIs); preserve worker roles/data.
- [x] Validate affected owner selections and 20 public browser slots across Chromium/Firefox desktop/phone widths; preserve original failed attempts.
- [x] Reconcile the [canonical provider record](tfpphotographers/docs/operations/PROVIDER_PORTS_AND_MODERATION_2026_12_02.md#all-provider-configuration-follow-up--5-december-2026), results and source publication.

No new adapters, provider/model switch, credentials, reset/seed or deployment.
Only non-secret UAT target/reference metadata was added; existing credentials
and DB contents remain unchanged. Exact read-only selected rows/counts match.
At provider closure, review3158 used frozen
Web3189/API4162 `b49228bf95`. Original4158/media/worker and older previews remain.
The canonical record holds actual owner counts, commands, original failures and
separate host/model/provider/admin/email/device evidence limits.

## 🧩 Current cards and media/email SSOT — 5 December 2026

- [x] Keep existing cards, 1–5 image layout and collage generator; adopt no alternative card design.
- [x] Fix all five findings: shared ready-public candidate selection; OG/sitemap fallback; list/search query projection; event/contest media frame; redundant/dead fit/hover styles.
- [x] Fix observed global OG asset routing, SSRF-safe configured public-media loading, profile renderer declarations and WebP-to-PNG output. Verify actual photo pixels and screenshots; file signatures alone were insufficient.
- [x] Audit email use cases/port/adapters. Share implemented provider IDs, exhaustive factory and EMAIL_CONFIG bindings; retain existing Resend/console only. No SES implementation or provider/key change.
- [x] Pass 63 unique scoped methods including the cache withdrawal follow-up: media/query/route, real cross-browser CSS/UI, email/config/runtime/SDK HTTP and renderer/network/pixel contracts. Retain unselected methods and all original failures.
- [x] Verify 16 compiled C/F desktop/phone listing/search slots with exact titles/attributes/counts and image SHA256, plus 6 generated opportunity/contest/profile share-image slots. READY collages appear in the sitemap; no signed capabilities.
- [x] Read-only selected DB values/relations/counts match exactly: 38 actors, 25 opportunities, 15 events, 15 contests, 8 Quick Requests. Zero new OTPs/business writes; data/storage, private files, original evidence and saved profiles retained.
- [x] Finish final no-store cache-policy readback, source review and running-site handoff. Product source is committed; publication is recorded below.

At the earlier card closure, review3158 used
Web 3188 frozen `a19c869019`; API 4160 is `e64e1b1f9`. Original4158/media/worker and
prior3182 remain preserved. Final 6 C/F share-image checks plus actual 404/400 cache
controls pass. Source pins, selected DB values/counts and 115 compiled public assets
are reviewed; zero secret matches. This is 22 unique scoped compiled selections
across retained sources, not a whole-suite/current-source release certificate.

The [canonical cleanup record](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#current-cards-retained-five-media-ssot-fixes--5-december-2026)
owns exact owners, source-specific results, original failures, runtime identities
and the future provider-extension contract. Real delivered email, broad admin,
moderation recovery, genuine device-location and host acceptance remain separate.
No reset, seed, migration, provider operation, full-suite replay or deployment.

Published product source: `9ae811f3576e3ad9388778458925bdceb3684757` on
`main`, with `[skip ci]` to avoid an unrequested full-suite run. Source publication
is separate from deployment; the frozen local build identities above remain exact.

## 🎨 Remaining localized UI states — 5 December 2026

- [x] Review remaining pages/states; preserve source-bound observations and failures.
- [x] Fix confirmed shared RTL dialog overlap, duplicate native date icons, legal case credential presentation and unused report styles without adding parallel UI/token owners.
- [x] Run only affected local contracts and compiled Chromium/Firefox views, with independent WebKit layout coverage.
- [x] Reconcile results, exact preserved data/session/runtime identities and final diff.

[Canonical plan and actual results](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#remaining-localized-dialogs-and-form-chrome--5-december-2026). No reset, seed or deployment; admin/email/host and moderation-recovery boundaries remain separate.

Actual results:11 focused Web methods,2 existing date-picker browser methods,
6 Chromium/Firefox/WebKit LTR/RTL layout contracts, and40 unique selected compiled
Chromium/Firefox slots across retained attempts. Final Web3158/upstream3182 is
`4198cd86f9`; backend4158/worker remain `c220b16dd`. Exact selected DB fields/counts
and sessions are retained; zero new OTPs/business writes. Original failures remain.
Five diagnostic screenshot filenames were accidentally reused; the canonical
record explicitly documents that evidence limitation and the exclusive-writer
correction. This is scoped UI proof, not full-suite or host certification.
Published product source: `429f223114` on `main`; the frozen runtime/evidence
identity above is unchanged.

## ✅ Approved UX improvements — 4 December 2026

- [x] Implement all five approved improvements with existing shared owners: actionable empty chat, compact confirmation, Quick Request brief, native tab-edge cues and44px help/location controls.
- [x] Remove repeated home/search32px button definitions; retain compact glyphs, localized copy, permissions, normal location behavior and full request descriptions.
- [x] Pass32 focused Web methods and6 actual Chromium/Firefox/WebKit LTR/RTL layout contracts, including compact/long confirmations,44px targets, overlay/inline clearance and native tab behavior.
- [x] Complete38 unique selected compiled-site views across genuine Chromium/Firefox desktop/phone widths, across retained source-specific attempts. Preserve failures; rerun only failed/impacted selections. Zero new OTPs/business-content writes; no full-suite replay.
- [x] Reconcile source/runtime and exact existing DB fields/counts. Current Web3158/upstream3181 is frozen `c84ffd54ff`; API4158/worker remain `c220b16dd`, same DB/storage. Original data, real sessions and evidence retained; no reset, seed, migration or deployment.

The [approved implementation record](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#approved-five-item-ux-implementation--4-december-2026) owns scope and actual evidence. Previous40-view results remain historical and are not reused as proof of the new behavior.
Final source/runtime review completed5 December2026. The tested runtime files and
new layout test match the frozen build; original failures and data remain retained.
Published product source: `d50c7e2f2` on `main`; source publication does not deploy
or restamp the original browser-evidence/build identities.

## 🎨 Remaining UI states and reusable design components — 4 December 2026

- [x] Inspect24 additional public/member page views and four real dialog states using saved actors; retain original observations and screenshots.
- [x] Fix confirmed referral copy/contrast, shared submission-close, confirmation viewport-fit, legal-shell contrast and redundant client/presentation code through existing owners.
- [x] Pass18 affected Web methods,3 controlled close contracts and40 scoped app view states across genuine Chromium/Firefox desktop/phone widths. Preserve the first24-pass/4-failure attempt and rerun only those four failed slots; no full-suite replay.
- [x] Verify native copy/paste, exact QR download bytes, real lightbox images, keyboard/cancel, viewport fit, footer/TOC navigation and runtime diagnostics. Exact selected DB fields/counts are unchanged; normal notification seen markers remain. Zero new OTPs/business-content writes.
- [x] Reconcile source/runtime and update canonical documentation. Current Web3158/upstream3177 uses frozen `5d825accf2`, while unchanged API4158/worker stay on `c220b16dd`, same DB/storage. Source publication is separate from deployment.
- [x] Operator approved the five UX proposals in the subsequent request. Current implementation and evidence are tracked in the new section above; this historical row is not runtime proof.

The [canonical cleanup record](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md#remaining-web-states-and-design-component-reuse--4-december-2026) owns findings, affected consumers, TODO status, evidence and the UX review table. Earlier64-view evidence is retained and is not replayed as a full suite. Admin/email/native/host and moderation-recovery boundaries remain separate.

**Published product source:** `37e466809` on `main`. This source publication does not deploy or restamp the two frozen browser-evidence identities. Existing passed checks were not rerun as a full CI suite.

## 🎨 Upload/view and UI token follow-up — 4 December 2026

- [x] Trace eleven user-upload scopes through shared Web/native request projection, authenticated controllers, upload/moderation services and provider ports. Preserve distinct public-rendition and authorized private-view rules.
- [x] Fix typed fallback metadata, immutable upload identities, multipart framing, private-response/diagnostic policy, preview timing configuration and missing-object cache expiry. Keep limits, checksums, permissions, evidence and object keys intact.
- [x] Pass120 selected contracts and48 Chromium/Firefox transport methods; retain the interrupted fixture attempt and the misdirected storage wrapper failure separately. No business-data seed/reset or provider mutation.
- [x] Verify six live existing-session readback/lightbox/local-file-preview controls with no new OTPs or business writes. Preserve the first invalid label-selector attempt; this is scoped UI proof, not new provider-backed E2E certification.
- [x] Audit token generation and405 Web/291 native source files; fix all seven reported inline/color/letter-spacing violations. No duplicate JSON keys; intentional semantic aliases remain.
- [x] Apply shared modal surface and close-control geometry:44px click target,32px visual disc and16px glyph. Reuse existing tokens; remove duplicated photo-remove/selector styling.
- [x] Pass3 Chromium/Firefox/WebKit close-control contracts,27 affected UI/token methods and64 selected public/member view states across Chromium/Firefox desktop/phone. Preserve failed attempts, including driver errors and two unreproduced initial console errors; no blanket all-UI/all-locale certificate.
- [x] Complete final source/runtime review and canonical records. Current Web3158/upstream3175/API4158/worker use frozen `c220b16dd`, same DB/storage and saved sessions; zero new OTPs/business writes in the UI checks. No reset, seed, migration or deployment.

Records: [storage/upload owners](tfpphotographers/docs/operations/STORAGE_PORTABILITY_AND_SSOT.md) and [UI cleanup/validation](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md). Native device, broad admin/email, moderation recovery and target-host gates remain separate.

## 🧹 Remaining SSOT follow-up — 4 December 2026

- [x] Recheck326 Web module imports and924 non-test TS/TSX files. Keep the only orphan-runtime candidate (`ReusableGallery.types.ts`): its erased type imports/reexports are real consumers. No speculative unused-code deletion.
- [x] C09: replace repeated portfolio presign/completion/sanitation bounds with the existing shared title maximum. Preserve ownership, checksums, admission, moderation and private-file policy.
- [x] C10: give API and SSR one configuration-owned auth-cookie constructor. Preserve normal/remembered lifetimes, security flags, compatibility exports and legacy-cookie clearing.
- [x] C11–C12: share browser abort classification and sanitize early telemetry errors with the existing redaction owner, retaining genuine diagnostics and original error evidence.
- [x] Pass37 selected configuration/API/Web methods,47 architecture methods/enforcement, strict-human guard, ESLint, affected types and config/API/Web builds. Keep249 human cases/44 specs; no full-suite replay.
- [x] Pass the telemetry browser contract in Chromium, Firefox and WebKit across immutable attempts. Preserve WebKit's initial missing-binary/cold-start failures; rerun only that failed engine.
- [x] Complete8 scoped compiled UI checks across retained attempts, including six pending checks at canonical3158. Saved Chromium/Firefox actor sessions work with zero new OTPs, console/page errors or business mutations. WebKit guest checks pass; no new WebKit actor-session framework was added.
- [x] Keep current Web3158/API4158/worker on frozen `e226484c1`, same DB/storage, upstream3173. Preserve prior contexts, alternate-port CORS failure and refused stale-process activation; no CORS weakening, reset, seed, migration or deployment.
- [x] Update the [canonical cleanup record](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md) with owners, actual results, private receipts and limits. This is focused remediation, not a claim of no remaining possible defects or full current-source/host certification.

## 🧹 Code cleanup and SSOT — 4 December 2026

- [x] Audit current shared ownership, configuration/provider seams and duplicate candidates. Inspect consumers rather than treating repeated names, protocol URLs, fixtures or Astro warnings as defects.
- [x] C01: reuse canonical geographic distance/radius across matching, recommendations and SQL; fix verified antipodal `NaN` and check four actual PostgreSQL/JavaScript parity cases.
- [x] C02–C03: share stored locale normalization/alias expansion and framework-neutral `Vary` merging; preserve cache variants, case-insensitive names, header arrays and wildcard semantics.
- [x] C04–C05: use shared profile/legal field bounds in API validation/sanitization, Web and native inputs; share the strict legal-status lookup DTO. Preserve exact backend limits and capability/permission checks.
- [x] C06–C07: remove optional location requests on pages without location controls, bound context waiting, reuse existing autocomplete policy and contest feedback copy. Server audit/IP/location and storage/moderation/evidence owners are unchanged.
- [x] C08: share the unchanged 150-character direct-message maximum across API, Web, native validation/input/counter and HTTP adapter; preserve separate Quick Request/system limits. Seven controlled HTTP methods, one native boundary method and two real saved-session compose checks passed.
- [x] Validate affected shared/API/Web/native methods, real browser location regressions, architecture/strict-human guard, Web/native types, full workspace ESLint, runtime exports and compiled builds. Actual counts and the two retained initial assertion failures are in the canonical record.
- [x] Pass six compiled Chromium/Firefox guest/profile checks with saved real sessions and zero new OTPs. Native legal constraints work, ordinary pages issue zero optional location-context requests, and no business mutations were sent.
- [x] Update local Web3158/API4158/worker to frozen source `48654215f` with the original DB/storage. Keep original evidence/contexts and fallback Web builds; run only the affected post-activation checks.

[Canonical cleanup and validation record](tfpphotographers/docs/operations/CODE_CLEANUP_AND_SSOT_2026_12_04.md). Prior native share/location, delivered email, moderation recovery, broader admin, host/legal and create-spike latency acceptance remain separate. This focused cleanup does not certify the entire app as enterprise-ready or production-ready. No reset, seed, deployment or test-case deletion.

## ⚡ Performance and concurrent-write follow-up — 4 December 2026

- [x] Reproduce scroll presentation delays and late consent layout shift on the compiled local app.
- [x] Fix shared header geometry, first-paint consent and the document-height filtered noise layer. Preserve design tokens, real content, scroll locking, analytics consent and data.
- [x] Extend the existing report with native scrolling, bottom screenshots, footer reachability and standard CLS session windows. Keep lab frame timing separate from field/INP certification.
- [x] Complete **48 valid page measurements**: three alternating before/fixed samples across home/opportunities/events/contests and desktop/phone widths. Every footer was reached. Median desktop listing frame p95: **58–59ms →9.2–9.3ms**; CLS: **0.1305 →0.0003–0.0004**.
- [x] Pass **six compiled shell checks** in genuine Chromium/Firefox at desktop/tablet/phone widths. Inspect actual captures; normal consent/reload, stable headers, phone menus and real footer navigation work with zero console/page errors.
- [x] Complete staged k6 reads, normal protected creates and retries on the copied DB/storage. Normal authentication, image checksums/ownership, quotas and rate limits stay enabled. Five unsafe fixture/admission cases were rejected before network setup.
- [x] Verify exact saved values and **six unique opportunities, six entity-moderation plus six image-moderation queued entries**, one creation per ordinary actor and unchanged private bytes. Retry spike adds no entities/jobs/revisions; original records remain intact.
- [x] Record the **failed 2s create-spike budget**: accepted p95 **2.885s**, with zero server/transport/unclassified errors. In the 1,000-request create spike:6 accepted responses,191 quota denials,803 rate limits; one accepted response replays the smoke. Retry spike:199 accepted replays,801 rate limits, p95 **556ms**, zero DB changes. Denials/replays are not new creations.
- [x] Rebuild the local review Web with its original service bindings; keep [Web3158](http://localhost:3158/en-in), original DB/storage, API4158 and worker running. Two post-activation desktop/phone checks pass; read-only original-DB comparison confirms no benchmark records entered it. Frozen Web `89e39c4e3`, unchanged API `6a500dfde7`; historical E2E contexts are not restamped.
- [ ] On the procured host, prove an agreed sustained arrival-rate/latency/error budget with independently eligible real actors, normal uploads and real worker/provider drain. A single-IP six-actor 1,000-VU spike does **not** prove1,000 successful concurrent creations. Resolve/accept the observed create latency against that actual workload.
- [ ] After deployment is separately authorized, evaluate real-user p75 LCP/INP/CLS. Current results are local compiled TEST lab evidence.

All original review data, storage, actor profiles and failures remain preserved. Load mutations were confined to the new copied `tfp_perf_test_20261204` and copied storage; no reset, seed, new OTP, policy relaxation or deployment. Full workspace lint, Web types/build and affected contracts passed. Private receipts: `/private/tmp/tfp-performance-20261204`; [canonical performance record](tfpphotographers/docs/operations/WEB_PERFORMANCE_AND_CAPACITY_2026_12_04.md).

## 🛠️ Authorized implementation — 4 December 2026

- [x] Add owner portfolio metadata editing, normal transactional re-moderation and shared title/caption/role contracts.
- [x] Add owner workspace review controls with shared statuses and exact parent/submission fencing.
- [x] Gate private workspace/reference **images** through the existing moderation/outbox pipeline; keep PDFs on their existing validated private-file path. Add owner-only, uncached review-status polling and same-intent retry.
- [x] Author the remaining in-scope lifecycle, deadline, reaction/count, portfolio, workspace, privacy and focused enforcement extensions. Preserve all 237 original cases; the ledger now has 249 cases across 44 specs, with the same seven delivered-email blockers.
- [x] Pass canonical build, architecture/lint, strict-human guard, 39 focused API tests, eight persistence contracts, and affected Web checks including five review/retry regressions. Original failed attempts remain retained.
- [x] Freeze local application/harness `ea8ee27a3a1cc5c0fa01ed3b7fa0910602704a19`; take a DB dump and apply only the additive private-image enum migration. Keep the same DB/storage and review URL.
- [x] Finish upfront normal UI authentication for every required actor/browser: 39 profiles per project, including the independent authors; reuse saved sessions throughout business checks.
- [x] Execute the affected selections across real Chromium/Firefox and mobile Chromium, fix confirmed source/driver causes, and retain actual per-browser results below. One native repeat-share case remains explicitly failed.
- [x] Reconcile actual source-specific runtime evidence and final source; preserve the native share failure and separately deferred H06/H07 recovery, device location, delivered email, broad admin and host/target acceptance. F04 scorecards are outside the current product.

The detailed review below is the **pre-implementation baseline**. Its unchecked audit rows are not a second work queue or a runtime pass. Current private evidence: `/private/tmp/tfp-web-lifecycle-20261204`. [Review the running website](http://localhost:3158/en-in). No reset, seed or deployment.

### Current validation checkpoint

| Selected local declarations | Scoped passing evidence | Failed / unverified |
| --- | ---: | --- |
| Chromium | 21 /21 | None in this selection; passing attempts retain their three actual application revisions. |
| Genuine Firefox | 21 /21 | None in this selection; all on application `6a500dfde7`. |
| Mobile Chromium | 20 /21 | CON031's accepted repeat-share step: the real native share UI cancelled; full case remains failed. |

**62 of 63 selected browser slots have passing evidence across immutable attempts**, not a fresh full suite or one source-revision certificate. Firefox and the20 normal mobile journeys passed on actual application/build `6a500dfde7858a2284f863e241af893e91fc14e1`; Chromium retains eight passes from `ea8ee27a`, four from `ccf49c33` and nine from `6a500dfd`, with affected fixes rerun. Frozen human harness10 is `ace86b5a6e3cccf596d566fa81f316156654d99d`. All actors authenticated upfront and business continuations used **zero new OTPs and zero automatic retries**.

The last user-requested mobile retry proved real clipboard copy/paste and one accepted Share. Its second native share returned **“Sharing was cancelled.”** Exact read-only DB proof confirms one LIKE, zero votes and one SHARE with the correct actors; the cancelled operation added nothing. The repeated accepted-share step and final full-case evidence remain unproven. The original three mobile attempts stay failed; no assertion, clipboard API, permission or test result was changed to manufacture a pass. Native computer control reached only the guest browser instance and could not complete the actor's share surface. No further automatic retries are running.

Shared drivers and journal entries reuse the existing real sessions, creations, entries and actions. Fresh-guest retirement checks use the original observed URL after exact DB/storage withdrawal; earlier public viewers can retain their five-minute browser cache. Private no-store signing, original checksums, legal holds and the maximum five moodboard images remain intact. CI/full certification now use visible browsers (Xvfb on Linux); Linux CI execution is configured, not claimed as already run.

Final source/contract/build/affected-check evidence, 62 passing slots, the remaining native failure and original attempt history are owned by the [canonical execution record](tfpphotographers/docs/operations/WEB_END_USER_E2E_REVIEW_2026_12_04.md#affected-retry-checkpoint--4-december) and private `/private/tmp/tfp-web-lifecycle-20261204`. Review [Web3158](http://localhost:3158/en-in); API4158 remains running on the preserved DB/storage. No reset, seed, deployment or full-suite replay. The final passing-evidence review verified 648 distinct captures and 425 read-only persistence receipts; the failed native case is excluded.

**Current product publication:** `7ebcada6e4d73c731807df4a522b6eddcfdba08e` is verified on remote `main`. This source push preserves the documented 62 scoped passes/one failed native repeat-share case and does not deploy or change the retained preview build identity. Root documentation/gitlink publication is recorded in the private Git receipt.

## 🔎 Lifecycle extension status — 4 December 2026

The [deduplicated review and implementation record](tfpphotographers/docs/operations/WEB_END_USER_E2E_REVIEW_2026_12_04.md) owns the H/F definitions, source mapping and immutable attempts. **A checked row below means implemented source; runtime status is only the current table above.** The existing 27-item coverage and historical B2 UAT proof remain separate.

- [x] H01–H03/H05: real contest opening and stale-entry/vote cutoffs, multi-actor reactions/counts, later-page winner and stale-candidate checks.
- [x] H04 clipboard branch: normal Share → real visible-browser paste → exact repeated-share persistence and counters. Native OS share-sheet cancellation still requires an available native surface.
- [ ] H06–H07: owner correction after real AI image/text rejection and normal republication. Explicitly deferred to the final moderation-recovery phase.
- [x] H08–H10: mixed portfolio decisions, delete/refill and stale capacity, investigation-held deletion denial and exact original preservation.
- [x] H11–H12: natural-start RSVP cutoff/unchanged attendance and valid optional-cover creation with exact null key/fallback.
- [x] H13–H16: selected participant five-photo limit, cross-project workspace privacy, populated-parent retirement and shared exact DB checkpoints in existing denial/restoration journeys.
- [x] H17: focused portfolio/contest/entry report enforcement, owner feedback, public retirement and retained evidence. Broad-admin runtime remains deferred.
- [x] F01: workspace/reference image files use the normal image moderation/outbox gate. Owner-only no-store status and same-intent pending retry are implemented; PDF validation/private acceptance is unchanged and is not malware/document scanning.
- [x] F02/F03: owner portfolio metadata editor and owner workspace review controls reuse existing Web action/controller/command/repository contracts.
- F04: multi-judge scorecards are outside the current winner-selection product; no invented controls, scores or direct-API substitute.
- [ ] Complete the selected browser results and preserve separately pending genuine device location/native share, delivered email, broader engine/device acceptance, broad admin and host/operator/deployed-target gates.

No original tests were deleted, quotas relaxed or data/evidence reset. Source inventory is now 44 specs /249 registered cases (the same seven delivered-email blockers); original237 case IDs remain. Do not treat the earlier237-case review baseline as the current source count or interpret source inventory as runtime certification.

## 📌 Current result — 3–4 December continuation

> **4 December browser-identity correction:** The persistent actor adapter ignored device descriptors' `defaultBrowserType`. Earlier Firefox-labelled actor contexts therefore used Chromium; their receipts remain preserved but do not certify Firefox. Earlier mobile actor contexts also omitted the descriptor user agent and pixel ratio. The shared adapter is corrected and real engine/session-isolation contracts pass. Genuine PRO017 was then attempted once in each corrected browser project: **0 passed / 3 failed at native detection, zero business-run OTPs**. Normal installed Chrome successfully populated the local guest search location after its real one-time permission prompt; that manual diagnostic does not prove profile save/map/DB readback. See the [device-location follow-up](tfpphotographers/docs/operations/WEB_END_USER_E2E_COVERAGE_AUDIT_2026_12_03.md#real-device-location-and-browser-identity--4-december-2026).

**All 27 audited additions are implemented.** The [audit and implementation record](tfpphotographers/docs/operations/WEB_END_USER_E2E_COVERAGE_AUDIT_2026_12_03.md) maps each addition to shared actor, action, media and read-only persistence owners. All **215 original case IDs** remain; the ledger now has **237 cases**, including the same seven blocked delivered-email cases.

Latest executed result per affected slot, across retained source-specific attempts:

| Browser project | Passing slots | Failed / unproven | Not run |
| --- | ---: | ---: | ---: |
| Chromium | 36 | 1 — genuine device location | 0 |
| Firefox | 36 | 1 — genuine device location | 0 |
| Mobile Chromium | 36 | 1 — genuine device location | 0 |

Those are **108 historically passing project slots**. The browser-identity correction above limits their engine/device claims; they are not 108 certified cross-browser slots. The original location attempts rejected preserved autocomplete coordinates; no GPS/provider value was injected. Original reports are unchanged.

The final correction passed **6/6 focused upload controls**, two per project label with the engine/device limits above, with zero retries/skips/new OTPs, **36 unique captures** and six exact DB/media receipts. The prepared form settles before its deliberate offline fault. Capture identities include describe groups and files cannot overwrite prior captures/manifests. Earlier upload variants shared custom screenshot paths: original per-leaf videos, reports, final-state attachments and DB receipts remain, but those shared paths are not independent per-variant responsive proof. Lost captures are not reconstructed or restamped.

Saved profiles were admitted upfront and reused. Final business continuations requested zero ordinary login OTPs; private-venue sharing retained normal same-account security confirmation. Max five opportunity moodboards, moderation, ownership, private-source checksums and retention rules remain unchanged. Normal UI test actions use the existing DB; no reset, seed, deployment, provider/key change, purchase or new schedule occurred.

- [x] Implement all 27 source additions without deleting original cases.
- [x] Fix confirmed application and driver failures; retain exact DB/count/media and zero-write denial checks.
- [x] Finish the affected three-browser selection, then rerun only failed/impacted controls.
- [x] Verify the final unique captures, source attribution and focused contracts/types/lint/strict-human guard; inspect responsive UI.
- [x] Review and publish product changes to `main`; product `4455054beef0434341f14fda72b38d833895ea60` is remote-verified. Root documentation/gitlink publication is recorded in the final Git receipt.
- [ ] Obtain genuine successful device-location proof on an available OS/browser position source.
- [ ] Revalidate affected Firefox actor journeys and complete phone-descriptor acceptance with the corrected shared adapter; only PRO017 was selected in the 4 December continuation. Do not replay the full suite without a separate execution decision.
- [ ] Complete separately deferred delivered-email, broad-admin, operator/legal, host and current deployed-target acceptance. Historical UAT B2 evidence remains valid at its recorded scope.

[Review the retained local website](http://localhost:3158/en-in); API4158. Business receipts retain their actual application/harness identities (`0216ffd3b0e07895684cdfa302cc5b539df84f6b` / `272f4fe19d0d4d175edab270862a016d25a8637e`). The current review build is `7db0d9aacd6edd88e40c583ee6c4cdfd992c8998`: a fresh combined-main build preserving the separate section-navigation commits. Four compiled guest Privacy/Terms navigation checks passed at desktop/phone widths; this separate smoke does not restamp prior business receipts. Private records: `/private/tmp/tfp-human-27-20261203/affected-evidence-reconciliation.json`, `final-focused-capture-verification.json`, and `resume-v11-affected-status.json`. The [journey tracker](human-like-flow-pending.md#web-audit27-20261203) owns the execution summary.

**Product publication:** `4455054beef0434341f14fda72b38d833895ea60` is on remote `main`. The retained local build keeps its actual private build identity; application/package/QA source bytes were compared, not relabelled. No production/UAT deployment follows a Git push.

### 📍 Device-location TODO — 4 December 2026

- [x] Inspect real macOS permissions and the deployed local page's `geolocation=(self)` policy.
- [x] Correct SSOT actor engine selection and forward the actual descriptor's user agent and pixel ratio; retain separate engine profiles and real issued sessions.
- [x] Restore Firefox's native provider preferences for the isolated profile-boundary worker; no position, provider URL, navigator override or security bypass.
- [x] Wait for detection to settle before checking its visible error; attach actual engine/version/secure-context identity.
- [x] Run one affected PRO017 leaf each in visible Chromium, genuine Firefox and mobile-emulated Chromium. All three stop before save because no native position was returned. Chromium reuses its old session; Firefox's first genuine location-actor sign-in used one real local TEST OTP upfront, then zero during business checks.
- [x] Verify native detection manually in existing signed Google Chrome on local guest search; allow once, submit no search/profile write, close only that diagnostic tab.
- [ ] Close genuine device profile-save/map/exact-DB/reload proof after the test browser can supply a real position. Do not copy coordinates from installed Chrome or mark fallback/manual coordinates as device proof.

The 4 December harness/documentation fix is published on product `main` at `2d9acb23a65b2f7b5c8610a6a5320217c5576407`; this does not deploy or close the native-location gate. Private original logs, contexts, traces, videos, actual actor-page screenshots, preserved Chromium profile and Firefox admission: `/private/tmp/tfp-device-location-20261204`. Original empty guest-page final attachments are not actor-page visual evidence. Local Web3158/API4158 remain running; no database reset, seed or deployment.

### Earlier checkpoints (historical scopes)

> **Data ownership correction:** Human E2E now owns copied realistic content and58local photos, independent of seed scripts. Technical prerequisite copy is updated; existing stored rows require the next controlled local run. Reject inputs stay separate. Actual rerun and remaining browser verification are pending; see the curated execution record.

> **Latest actual result:** the complete 16-role creator catalog passed in Chromium, including exact DB/retrieval and public avatar/portfolio image checks. The 45-listing catalog run remains in progress; other browsers and the final retained preview remain pending. See the linked curated execution record.

> **2 December continuation:** [curated E2E record](tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md#expanded-seed-and-professional-catalog--current-continuation) now records the shared seed catalog (45 content items), all 16 creator-role personas, two confirmed fixes, and the prior completed Chromium result 113 passed / 2 failed. Expanded local browser validation is running; no final matrix/retained-preview pass is claimed. All original cases and evidence are preserved; admin/email stay deferred.


> **Latest source coverage audit — 3 December 2026:** [complete end-user gap list](tfpphotographers/docs/operations/WEB_END_USER_E2E_COVERAGE_AUDIT_2026_12_03.md) identifies **15 absent specific journeys +12 partial branches/assertion groups**. These are coverage additions, not27 proven product defects. Existing chat, voting/judging, workspace protection and earlier UAT B2 coverage remain valid within their actual evidence scopes. This newer reconciliation narrows older broad privacy/coverage statements below; historical run results stay unchanged.

> 2 December curated-data follow-up: [strict-human curation and actual results](tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md). All128 original blocks are preserved, with three added (131 total); 16 shared stories and eight attributed themed images are implemented. The partial baseline is retained; final local reset/cross-browser execution is pending. Admin/email and UAT seed/reset remain excluded.

> 2 December: [provider ports and moderation fixes](tfpphotographers/docs/operations/PROVIDER_PORTS_AND_MODERATION_2026_12_02.md) records normalized provider signals, optional in-house gateway integration, fail-closed response handling and affected local results. Default runtime provider remains unchanged; host/legal/deferred acceptance gates remain open.


> 1 December follow-up: [local archive/container and cleanup results](tfpphotographers/docs/operations/LOCAL_BUILD_CLEANUP_AND_MAIN_2026_12_01.md). Clean archive build and isolated Docker operational checks passed; earlier failures and deferred target/business gates remain separate.

**Latest scoped follow-up: 1 December 2026 (IST). Original review: 20–21 November 2026. Phase 1: web. Phase 2: native mobile.**

This is the work checklist for a defensible web release, not a promise of zero
future bugs. It separates confirmed tooling/configuration problems, uncompleted
verification, operator-deferred work and host commissioning. An unchecked item
does not automatically mean the corresponding product feature is broken.

The follow-up review identified eight areas needing explicit acceptance checks.
[Section 6](#follow-up-findings) records each finding,
existing implementation/test owners and completion evidence.
[Section 7](#execution-plan) gives the execution order. These additions are
tracked acceptance work. The [implementation and actual-results record](tfpphotographers/docs/operations/WEB_READINESS_BATCH_2026_11_20.md) distinguishes completed local fixes from remaining release gates.
[Section 8](#public-user-e2e-gaps) records the subsequent public-user E2E
reconciliation and eight specific scenario additions/refinements. Existing
domain/API coverage is distinguished from missing strict-human execution.

## 📍 Ownership and current evidence

- **Business requirements and implementation status:** the [canonical use-case ledger](tfpphotographers/tests/e2e/human/use-case-coverage.json).
- **Per-journey execution status, deferred titles and original attempts:** [human-like-flow-pending.md](human-like-flow-pending.md).
- **Providers, secure configuration and operator inputs:** the [provider inventory](tfpphotographers/docs/operations/PROVIDER_AND_SERVICE_INVENTORY.md).
- **This file:** remaining release tasks and acceptance evidence. It does not replace those owners or maintain another set of per-case pass/fail results. Update the journey tracker first when a flow completes, then link its actual receipt here.

<!-- locale-ssot:start -->
## ✅ UAT candidate, shared UI and audit follow-up — 1 December

The [UAT readiness and UI record](tfpphotographers/docs/operations/UAT_READINESS_AND_UI_2026_12_01.md)
owns the current changes, source-specific results and limitations. Application/
harness `13fc292347efb812c953763af1535dea84903597` passed **46 focused API
methods and six human-like leaves** across Chromium, Firefox and mobile Chromium,
with zero retries/skips and 36 verified captures. Only two affected declarations
(PUB-001/002/004 and PUB-031) ran; this is not the full member matrix.

- [x] Fail closed on failed/error/incomplete dependency audits; remove withdrawn
  Deepmerge/Picomatch patch/waiver/date clutter; use current compatible Glob and
  cross-spawn pins. The final production audit has zero advisories/exceptions.
- [x] Reject error/non-HTML/wrong-page performance scores and reuse shared URL/
  credential redaction. Five reporter contracts pass. Actual compiled measurements
  cover three public and two member pages; anonymous protected navigation is
  Not measured. The member session is a local TEST bridge, not delivered email.
- [x] Fix homepage badge wrapping/tiny phone-only text/duplicate icon and the
  misleading zero-of-zero creation quota. **36 compiled layout samples**, nine
  member pages and five controlled quota states passed. English/Arabic/German
  samples are layout checks, not translation approval.
- [x] Share the Sentry DSN validator between runtime and doctor, including IPv6
  loopback rejection; retain the existing localization owner and strict parser
  guards. Sixteen doctor and ten shared observability methods pass.
- [x] Validate UAT configuration: **zero doctor findings**. Production still has
  exactly the canonical twelve DB/service/legal settings below. Existing keys,
  provider setup and credentials remain untouched.
- [x] Deliver active pnpm patch payloads in the existing UAT archive and validate
  actual bytes plus omission rejection. A private source archive/manifest is ready.
- [x] **Clean archive reinstall/rebuild:** completed later at source `74038f5d7`;
  the [archive/container record](tfpphotographers/docs/operations/LOCAL_BUILD_CLEANUP_AND_MAIN_2026_12_01.md)
  retains the initial disk and missing-generator failures and the corrected frozen build.
- [x] **Local container operational proof:** the same record links the successful
  exact-source image, isolated12-migration DB, API/Web health and worker heartbeat.
  Providers were disabled for that smoke; deployed-host/provider acceptance stays separate.

Full workspace types/build, architecture and affected lint passed at their
recorded scopes. The unchanged canonical human guard passes 90/90. The report
retains all earlier candidate/failure boundaries, including the 320px correction,
the new registry advisories and the archive payload omission. No production/UAT
deployment, credentials/keys change, paid plan or schedule occurred. Admin,
delivered-email and native UI acceptance remain deferred.

## ✅ Locale detection and SSOT follow-up — 1 December

- [x] **Unify locale preference handling.** Shared weighted language negotiation,
  canonical/legacy cookie validation and timezone validation now serve web/API/
  i18n adapters. API cookies are parsed before request context. Failed member
  saves retain previous preferences; partial updates preserve the other axis.
- [x] **Isolate localized public API caches.** Existing keys include resolved
  language/region; response variation includes Cookie. List/detail/global
  responses reuse the configured header and authentication owners.
- [x] **Fix the reproduced RTL result-card collision.** The shared search-context
  card uses a natural action column, existing design tokens and logical padding.
  The reusable strict-human check reads real locator rectangles and verifies the
  tablet boundary; no forced interaction or guard exception was introduced.

Final source `563cd068b` has passing affected-only API, browser and compiled
layout proof after a frozen offline install aligned actual packages with the
lockfile. Exact source-specific totals and original attempts are in the
[journey tracker](human-like-flow-pending.md#locale-ssot-20261201) and
[implementation/results record](tfpphotographers/docs/operations/LOCALE_DETECTION_AND_SSOT_2026_12_01.md).
Storage URLs/adapters, moderation, checksums and evidence/retention owners remain
intact. Existing manual data/services are preserved; owned test resources are
closed with snapshots retained. No full suite or production deployment occurred.
This closes the locale subset; linguistic review, broader accessibility/browser
acceptance, admin/email deferrals and host/operator release gates remain open.
<!-- locale-ssot:end -->

## ✅ Local request, event-date and token follow-up — 21 November

The [implementation and results record](tfpphotographers/docs/operations/WEB_LOCAL_POLICY_AND_TIMEZONES_2026_11_21.md)
closes six confirmed local gaps: supplied invalid Origin fallback; impossible
explicit dates; unchanged DST-hour edits shifting the stored instant; mixed-zone
event dates/times; venue zones dropped by provider/form mappings; and duplicate
control styles overriding the shared button minimum/palette. Existing request,
location, event-write, formatting and design-token owners are extended in place.
Storage URL generation, moderation, checksums, attribution and holds remain with
their established owners; no schema migration or provider call was added.

The expanded existing event journey passed **3/3 selected browser leaves** on
`a93f26f7a`: **six exact DB receipts, 54 captures, zero retries**. The corrected
candidate also passed **55 affected API/PostgreSQL methods**. Focused component,
type/lint/build, architecture and strict-human checks passed at their recorded
scopes. The [journey tracker](human-like-flow-pending.md#local-policy-timezones-20261121)
owns the actual leaves and original failures. Owned test services/PG15565 are
stopped, data/evidence retained and manual 3000/4000 remain healthy.

These results close the specific event/CSRF/token checks below. They do not
complete broader date/locale/AT/security acceptance, the full matrix or any host
commissioning gate. Legacy zone-less rows are preserved rather than retroactively
assigned a guessed zone. Admin/email remain deferred; no deployment occurred.

## 🔐 Storage URL safety follow-up — 21 November

The [URL privacy review](tfpphotographers/docs/operations/STORAGE_URL_PRIVACY_REVIEW_2026_11_21.md)
records the confirmed fixes: public project moodboards no longer fall back to
private originals; contest resource capabilities bypass shared caches; local
token URLs and embedded credentials use the shared capability gate; relative
capabilities are redacted from diagnostics; upload telemetry omits upstream
message content. The existing storage ports, checksum/moderation/evidence owners
and controller → application → repository/Prisma boundaries remain in place.

Focused methods, types/build/lint and architecture guards passed. The two
affected existing journeys passed in all three web browsers at `0230bf24c`:
**6/6 leaves, 15 exact DB receipts, 54 captures, zero failures/skips/retries**.
Actual source-bound contexts and original attempts are in the journey tracker;
this closes only those leaves.

The requested sign-in color correction is separately validated in `5e50c465b`:
the side panel now uses the shared primary-button palette and standard size;
the duplicate auth stylesheet/import and contest-only paint/focus rules were
removed. Three compiled UI checks passed for matching normal/hover colors,
keyboard modal access, focus restoration and responsive overflow. No completed
business suite was repeated for this UI-only change. The strict production doctor
still reports **12 deferred settings**; no full release certificate is claimed.

### What remains apart from admin and email

| Remaining work | Dependency and next action |
| --- | --- |
| Scoped hosted-CI checkout access | An approved contents-read-only credential for the private auxiliary repositories is still needed. Existing broad personal credentials must not be copied into Actions. Then run the affected hosted workflow. |
| Legal/contact, alert and recovery decisions | The six legal values in section 5 need real operator approval, plus the intended contacts/alert recipient and go-live decision. Engineering defaults cannot supply this authority. |
| Historical credential retirement | Explicitly deferred by the operator. Preserve the recorded findings and validate every consumer before any future approved replacement/retirement. |
| Broader web acceptance evidence | Target performance/capacity, real assistive technology/zoom, linguistic review, remaining date/deadline boundaries, supported-browser promises, recovery and artifact-access checks remain uncompleted proof. Local compiled performance and sampled long-copy/layout checks now pass at the scopes above. The specific event venue/DST and Origin/cookie checks above now pass; those scoped successes do not certify the broader areas. |
| Host and deployed-artifact commissioning | Configure the six technical values, private services/TLS/network controls, final artifact/restart/rollback, real edge/B2/moderation access, backup/audit schedules and restore, telemetry/alert delivery, public indexing and measured load on the authorized host. Existing providers are already inventoried. |
| Complete current-source matrix and deployed-target certificate | Deferred under the explicit affected-only/no-deploy instruction. Do not start a full suite, weaken release gates or splice earlier passing leaves into a new certificate. |

See sections 1–7 for the existing acceptance tasks and owners. The table above
groups dependencies; it does not create another case/status registry. Native
remains Phase 2. No purchase, paid plan, credential change or deployment occurred.

The original read-only review inspected `73c4267d697219a07f2099e140d6bb0ae0272ac0`.
The preceding 20 November batch ended at application/test source
`1e1476e19339b161ef0557ebec0439ef0d4339e1`. The 21 November exact-readback follow-up
is recorded below at its own sources. Every intermediate candidate and original
failure retains its identity; documentation publication does not restamp them.

| Current fact | Verified boundary |
| --- | --- |
| 207 canonical cases | 200 implemented; 7 delivered-email cases blocked. Four new fixture-dependent cases remain local-only. Implementation status is not a runtime pass. |
| 128 executable journey groups in 29 specs | 108 ordinary/public declarations and 20 deferred admin/mixed-admin declarations. The original 93 + 8 matrix remains historical; this batch adds seven declarations and extends existing ones. |
| Earlier member journeys | The 93-group matrix has passing source-specific evidence per browser; 8 earlier groups retain their prior evidence. This is not a single complete current-revision run. |
| Latest reporting fix | 12/12 selected executions passed on the same application candidate: four each in Chromium, Firefox and responsive Chromium, zero retries; six exact DB receipts and 144 retained captures. See the [reporting record](tfpphotographers/docs/operations/MOBILE_REPORT_CLICK_FIX_2026_11_20.md). |
| Latest exact-readback follow-up | 57 affected slots have passing source-specific evidence: 87 exact DB receipts, 540 captures, zero retries. One original Firefox failure is retained; its one-file readiness correction passed in all browsers. This is not a same-source full matrix. |
| Batch lower-level validation | Full API 1,516/1,516 at `70c1925d3`; later frontend/harness candidates have their own selected 73-method prerequisites, including ten exact DB checks. Web 915 + 4 separately after disk recovery; safe harness 245/245. Final affected image/location checks, types/lint and frozen web build passed. These are scoped results. |
| Production configuration | The local read-only strict doctor was rerun for this checklist: exit 1, exactly 12 unresolved settings, listed below. This is not an observation of a deployed host. |

**Do not reopen completed work as missing:** B2 media roles/private backup bucket,
backup completion/pruning/restore fixtures, Cloudflare operator access, Axiom UAT
repair, monitoring ingestion and shared upload/storage URL ownership already have
documented proof. Their future host activation remains separate. Existing email
is Resend; no SES adapter, new paid plan or replacement provider is required here.

## ✅ Completed affected-only follow-up — 21 November 2026

The operator requested closure of the exact-value/image/count/deletion gaps, then
changed execution to **implement all fixes first and test only affected flows;
do not run a complete suite**. The full queue has been cancelled. Its original
candidate `ca03551d73bf0acdb84f75ba9774e13a6b806117` and the
[journey tracker](human-like-flow-pending.md) retain **96 Chromium passes, ten
failures, one interrupted leaf and one not run**. Firefox/mobile were not started.
Original DB/media snapshots and every failure remain preserved.

The corrected follow-up covers **19 existing affected journeys × 3 browsers =
57 passing source-specific slots**. It includes exact dates/filter JSON,
saved values/deletion, uploaded content identity, displayed counts, calendar
correction and its shared backward-date consumer. Admin/email remain deferred.
No unchanged full unit/API/business suite will be repeated for this follow-up.

**Completed prerequisites on the original frozen source:** full API/PostgreSQL **1,519/1,519**,
web unit **922/922**, harness **246/246**, workspace types/lint/build and strict
human guard/inventory. The [exact-readback record](tfpphotographers/docs/operations/WEB_MEMBER_EXACT_READBACK_2026_11_21.md)
owns the new shared assertions, negative contracts and original receipts.

**Actual final evidence:** 19 passing selected slots in each browser, **87 exact
DB receipts and 540 retained captures**. Initial affected source `ae7bf606d` passed
Chromium 19/19, Firefox 18/19 and mobile 19/19. The original Firefox failure found
that an image-element count could accept a processing placeholder. Test-only
correction `4f6504962` waits for the same exact image-content comparison and passed
that one journey in all three browsers. Pixel threshold, moderation and workflow
deadline are unchanged. There were 60 actual affected executions: 59 passed and
one originally failed; it remains retained. No result is spliced into a same-source
full release certificate.

The corrected candidate passed **65 selected API/PostgreSQL methods**, affected
types/lint, strict-human guards, two calendar browser checks and the web build.
API/build suites were not replayed for the one-file test-only correction. Canonical
source contexts, actual leaves, required before/after captures and diagnostics all
reconciled. Seven original DB dumps/media snapshots remain; owned test services/PG
are stopped. Manual FE3000/API4000 remain unchanged and healthy. The complete API
proof and earlier provider/sleep failures keep their original sources. No deployment.

## ✅ Local batch completion — 21 November 2026

All **12 affected journeys × 3 web browsers = 36 slots** have passing actual
source-specific evidence: **39 exact DB receipts, 252 retained captures, zero
retries**. Mobile web passed 12/12 on `1e1476e19`; Chromium/Firefox use their
recorded original and failed-only attempts. The [current journey table](human-like-flow-pending.md#readiness-batch-20261120)
and [batch report](tfpphotographers/docs/operations/WEB_READINESS_BATCH_2026_11_20.md)
retain sources, original failures and commands. This does not certify the full
108-declaration current-source member matrix or the full release aggregate.

Confirmed fixes include homepage count/unread freshness, localized 500 Retry,
bounded location permission/manual recovery and empty-gallery-image handling.
The eight public coverage gaps below are closed at their affected local scopes.
Shared workflow, location, URL/cache and read-only persistence owners remain SSOT.
Storage, checksums, attribution, moderation and evidence holds are unchanged.

Safe cleanup removed 42 verified rebuildable TFP/PulseTrade cache directories
(3.24 GiB logical). Sources, DBs/trading ledgers, media, held evidence, releases,
active PulseTrade and manual FE3000/API4000 remain preserved. Both manual health
endpoints returned HTTP 200. Owned test services/cluster are stopped; data remain.

**Still open:** scoped hosted-CI repository access; final-source full acceptance,
production-artifact/security/restart and supported-browser/AT/timezone review;
operator legal/contact decisions and host commissioning. Admin/email remain
deferred and native is Phase 2. The final read-only production doctor still
reports the same 12 settings. No purchase, paid upgrade or deployment occurred.

## 🔧 1. Work before buying a host — implemented and remaining CI access

- [x] **Repair moderation/autofix CI database bindings.** The workflow now supplies the canonical admin role, owner, password and shadow URL matching its Postgres service. The owned local database bootstrap and actual API/regression execution passed. A hosted run of this changed workflow is still unverified; do not replace the retained failed run with a green claim.
- [ ] **Complete secure CI repository access.** The existing Geoapify key is now bound as `GEOAPIFY_API_KEY`; `TFP_CI_OPENROUTER_API_KEY` already exists. `TFP_CROSS_REPO_READ_TOKEN` remains absent. The private user-owned repository has no organization/environment credential supplying it. Provide approved contents-read-only access to the existing AI/image repositories; do not copy the broad personal local credential into Actions. Real auxiliary checkouts and hosted browser execution remain the acceptance gate.
- [x] **Replace unsupported paid Dependency Review.** Every PR retains the supported whole production-tree vulnerability audit, frozen install, installed-byte safeguards and Gitleaks. The unsupported duplicate paid action is removed. This does not claim differential/license review. Local frozen-install checks and production audit passed; no purchase or paid feature activation occurred.
- [x] **Repair OTP-compatible authenticated performance tooling.** Use a private `--storage-state` exported after normal OTP login, read-only `/auth/me` verification and redacted failures. Two actual HTTP/cookie/private-file methods passed; the anonymous two-page CLI smoke ran successfully. Normal delivered-OTP and deployed member measurements remain deferred. The 1 December local TEST member measurements above are separately labelled and do not prove email delivery.
- [x] **Review dated dependency safeguards.** The primary Deepmerge/Picomatch advisories are withdrawn; conservative patches and installed-byte safeguards remain. Effect is centrally pinned to the fixed 3.22.1 patch. Frozen-install safeguards passed 6/6 and the production audit passed. Deepmerge **24 November** and Picomatch **2 December** review dates remain unchanged; review again if launch crosses them.

Actual sources, commands, original failures, provider-binding scope and receipts
are in the [batch record](tfpphotographers/docs/operations/WEB_READINESS_BATCH_2026_11_20.md).
No hosted CI success or final production performance is inferred from local proof.

## 🧪 2. Pending human-like E2E and final-source proof

### Member web journeys and exact persistence

- [x] **Define the final Phase 1 acceptance scope explicitly.** Chromium, Firefox and responsive Chromium are the current executable projects. `mobile-chromium` is web emulation, not an Expo/iOS/Android result. Keep the admin/email exclusions visible; do not describe this excluded scope as every web case tested.
- [x] **Freeze the intended local member candidate and assemble matching complete API proof.** Candidate `ca03551d7` has a clean owned checkout and its own complete 1,519-method API/PostgreSQL receipt, including thirteen independent persistence methods. Registry/hash/source checks passed. This closes the local prerequisite; the separately admitted deployed-target/full-release certificate remains open.
- [x] **Complete the operator-selected affected follow-up.** Nineteen journey groups have passing actual evidence in each supported browser, with 87 exact DB receipts, 540 captures and zero retries. Source-specific contexts and original failures are in the [exact-readback report](tfpphotographers/docs/operations/WEB_MEMBER_EXACT_READBACK_2026_11_21.md) and journey tracker. This is the completed current instruction; do not schedule a full-suite replay.
- [ ] **Complete current-source member matrix — deferred by the latest affected-only instruction.** The original Chromium attempt was interrupted; Firefox/mobile were not run. Do not resume the full queue or repeat full suites under this instruction. Scoped follow-up results retain exact sources and original failures and cannot certify the unexecuted matrix.
- [x] **Reconcile persisted postconditions with the right evidence.** Reuse [the typed read-only verification port](tfpphotographers/scripts/qa/support/persistence-contract.ts) and visible reload/independent readback. It already covers profiles/location, content, messages, applications, saved searches, reviews, media, holds, erasure and reports. Audit important saved fields against their test assertions and add checks only for confirmed gaps; do not assume every DB column or every form field already has an exact-value checkpoint.

  **Completed scope:** exact contest-entry/RSVP checkpoints were added to the existing typed port; the affected real application/entry/RSVP, report, message and saved-location flows passed independent DB/reload checks across browsers. This does not claim every database column/form field or unexecuted sibling case was checked.

  **21 November implementation:** add exact normalized event/opportunity/contest dates,
  saved-search JSON and stable row identity, portfolio ownership/roles/deletion,
  accepted application terms and soft-deleted content state. Distinct uploaded
  fixture content and exact totals/page ranges now have shared assertions.
  These affected behaviors now have the source-specific passing evidence above;
  this does not certify every form field/DB column or unexecuted sibling journey.
- [x] **Investigate and fix the newly reproduced pending-location interaction.** Native Firefox permission waiting could keep Detect loading indefinitely; the shared overall deadline/manual cancellation now passes in all three web browsers. This is distinct from the earlier provider-empty/SRI observations, whose original failed and separate passing receipts remain preserved. SRI has not recurred; keep integrity checks and genuine provider results. No error suppression or automatic retry loop was added.

### Admin/mixed-admin journeys — ⏸ operator-deferred

**Do not run these under the current instruction.** The exact 20 executable
titles and their source owners stay in the [existing deferred list](human-like-flow-pending.md#deferred-admin-journeys).
The following groups summarize that list; they do not create additional cases.

- [ ] **Moderation and reporting: 8 groups.** Queue triage, report resolution, anonymous/standalone report with admin readback, reported-content removal, image hiding, reported-owner disablement, moderator rejection and failed-transport recovery. Preserve exact held bytes and private evidence throughout.
- [ ] **Account security and privileged access: 6 groups.** Disable/restore controls, invalid/replayed MFA, disabled-user login, nonadmin admin-route rejection, member/admin route gates and MFA-gated admin/QA workspaces.
- [ ] **Returned-content recovery: 3 groups.** Quick request, opportunity and event owner corrections after an operator/moderator return, followed by real resubmission/public retrieval.
- [ ] **Contest winner workflows: 2 groups.** The combined publish/react/share/winner journey, and force-gated winner replacement/clearing with nonadmin denial. The combined journey is deferred in full; do not imply all its member-facing phases were independently covered by that declaration.
- [ ] **Referral attribution: 1 group.** Visible signup and the matching administrator attribution view.

The member upload/reporting fix is verified separately. That does not certify the
deferred end-to-end enforcement or privileged review journeys. Revisit their
launch acceptance explicitly before claiming the whole web product is verified.

### Delivered email — ⏸ operator-deferred

- [ ] **After changed authorization, supply a controlled receipt reader and implement/run the seven blocked contracts.** These canonical cases currently have `specs: []`; they are not seven executable passing tests waiting to be counted. The exact blocked status stays in the ledger and [delivery list](human-like-flow-pending.md#deferred-delivered-email-cases).

| Canonical case | Required human-visible proof when resumed |
| --- | --- |
| WEB-E2E-AUTH-002 | Receive a real OTP and complete the login form. |
| WEB-E2E-AUTH-008 | Only the requesting browser challenge accepts its delivered OTP. |
| WEB-E2E-AUTH-009 | Verification consumes the challenge and visible logout clears the session. |
| WEB-E2E-AUTH-010 | Change-email/resend cooldown works without consuming the active code. |
| WEB-E2E-AUTH-011 | Wrong-code attempts reach the real configured challenge lock. |
| WEB-E2E-AUTH-012 | An unknown email receives its OTP and completes visible onboarding. |
| WEB-E2E-NOTIF-006 | Quiet hours delay actual receipt, then the exact notification arrives. |

The existing one-off Gmail/OTP observation and TEST sign-in bridge do not certify
this matrix. No inbox access, real email sending or email exclusion change was
performed for this checklist. Social OAuth is intentionally disabled and its
OTP fallback has coverage; enabling Google/Apple/Meta login is not a missing
requirement of this release.

### Same-source deployed-target certificate

- [ ] **After an explicitly authorized UAT release, verify the declared deployed-target slots.** Match source, registry hashes, actual deployed identity, API prerequisites and original child manifests. Derive required slots from the current ledger's per-case profiles rather than maintaining another count or inventing an identical cross-product for every case. Exact DB/byte checks requiring the isolated loopback adapter must remain local until a real approved target adapter exists.
- [ ] **Run the existing release verifier only after its real requirements are satisfied.** [The canonical certification command](tfpphotographers/scripts/qa/run-human-web-certification.sh) requires clean committed source, matching independently deployed UAT source and the complete required children. It cannot certify an admin-excluded member subset as the full declared web suite. Do not weaken the verifier or change case statuses to make an aggregate green. UAT/production writes need their existing authorization.

## 🔍 3. Additional confidence checks — uncompleted proof, not confirmed defects

- [ ] **Measure target web performance and capacity.** The repaired reporter and local compiled public/member measurements are recorded above. On the chosen target, record page weight, loading/rendering timings and responsiveness for representative pages. Check concurrent browsing/uploads, database/outbox backlog and recovery on the chosen host. No capacity or worldwide latency guarantee follows from local functional passes.
- [ ] **Confirm the browser support promise.** Safari/WebKit and real iPhone Safari are not executable projects in the current matrix. If Safari is a Phase 1 target, add/run the appropriate web verification and document actual engine/device results; desktop Chromium emulation is insufficient. Native app work remains Phase 2. Do not advertise other browsers as tested without their evidence.
- [ ] **Complete a focused assistive-technology review.** Existing keyboard/modal and responsive checks passed at their scopes. Verify representative forms, errors, navigation and reporting with a real screen reader and browser zoom; retain contrast/focus/overflow findings and fix confirmed problems. Do not call the existing visual scan full accessibility certification.
- [ ] **Review priority public locales and legal/contact copy.** Existing catalog/schema/RTL checks are useful but do not prove linguistic accuracy in every supported language. The 1 December locale/cookie/partial-save and sampled Arabic layout subset above now passes; it does not certify all translations. Record reviewed languages, long-copy behavior and approved legal text; avoid treating translation inventory counts as human language approval.
- [x] **Close the reproduced event venue/DST and token-control gaps locally.** The expanded existing event journey passes in all three admitted browsers with exact UTC/zone DB readback, replacement image content, public date/search retrieval and sign-in size/modal focus. Seven real PostgreSQL/HTTP event cases also prove both DST-fold instants, unchanged seconds, active edits, invalid dates and zone fallback preservation. This closes that event subset; broader deadline/timezone and real AT/zoom acceptance remain open.
- [ ] **Close the historical credential-exposure gate after explicit operator authorization.** The [security record](tfpphotographers/docs/operations/DEPENDENCY_SECURITY_FOLLOWUP_2026_11_18.md#historical-credential-findings--operator-approval-required) retains 47 historical entries, with 28 configuration matches across 13 names; these are not counts of distinct active keys. The user deferred rotation/retirement. Review actual key ownership/consumers and validate replacements before any approved retirement; no revocation, history rewrite or suppression is authorized by this file. A host purchase does not resolve this gate.

## 🖥️ 4. Host commissioning and deployed-provider verification

These are **future tasks**, not authorization to deploy now. Existing B2,
Cloudflare, OpenRouter, Sentry, Axiom and Resend accounts remain the starting point.

- [ ] Obtain the chosen host/access details; configure OS security, private service networking, firewall and TLS.
- [ ] Install PostgreSQL, scoped roles/databases, migrations and the existing FE/API/AI/image/outbox workers. No new Redis/BullMQ architecture or separately purchased DB is required by this checklist.
- [ ] Bind the six technical production values listed below and verify API `/health`, `/ready` and actual worker progress under the chosen runtime.
- [ ] Validate the final compiled/container artifact and a rollback/restart using preserved data. Existing older-image smoke is not final-source image proof.
- [ ] Repeat browser → upload → storage → moderation → retrieval/checksum tests through the real chosen production topology before accepting it.
- [ ] Verify trusted IP/location provenance and non-spoofable forwarded headers on that topology, including ordinary business actions and upload phases. Preserve evidence holds/audit integrity. Geographic inference is not proof of a person's physical location.
- [ ] If enabling the optional Worker flow, separately approve and commission its callback/secrets/routes and real public cache/purge policy. Private/signed/session responses must remain uncached. API ingress remains a valid documented default; do not activate routes merely to mark a checkbox.
- [ ] Install backup, pruning and freshness schedules: six-hour backups, 30-day retention, at least three complete sets and the existing eight-hour freshness threshold. Run a new disposable host-specific restore and verify held evidence/hash readback. B2 bucket/role creation and fixture restore are already complete.
- [ ] Verify target Sentry/Axiom ingestion, redaction and controlled alert receipt. Keep `tfp-uat` separate from `tfp-prod` and application tokens ingest-only. Provider ingestion proof is not proof that an operator received an alert.
- [ ] Configure or replace the optional hosted SEO/health check's missing bindings and verify actual sentinel execution. The latest [green health workflow](https://github.com/mrgauravgupt/tfpphotographers.com/actions/runs/44353597892) skipped SEO after its configuration check; production health was also skipped. That green badge is not deployed-health or SEO proof. Do not supply an unrestricted production DB credential to untrusted PR jobs.
- [ ] Confirm external account quotas/credits, storage growth and host bandwidth from measured workloads. Purchases, paid upgrades and provider replacements require their own decision.

## 📝 5. All 12 unresolved production settings

Verified again on 1 December by local `doctor.mjs --target production --strict`; the UAT profile independently has zero findings.
The [provider inventory ownership table](tfpphotographers/docs/operations/PROVIDER_AND_SERVICE_INVENTORY.md#production-inputs-and-setup-ownership--17-november-2026)
remains the canonical configuration handoff; this table lists the pending values
without copying their secrets.

| Setting | Who supplies it / when |
| --- | --- |
| `DATABASE_URL` | We provision scoped runtime access during host/database setup. |
| `DATABASE_DIRECT_URL` | We configure direct migration/tooling access during host/database setup. |
| `SHADOW_DATABASE_URL` | We provision a separate disposable validation DB/role, never the application data DB. |
| `MODERATION_REMOTE_URL` | We bind the installed private moderation endpoint. |
| `TRANSLATION_REMOTE_URL` | We bind the installed private translation endpoint/model assets. |
| `COLLAGE_SERVICE_URL` | We bind the installed private image/collage endpoint. |
| `LEGAL_OPERATOR_NAME` | Operator approves the real operating person/entity name. |
| `LEGAL_OPERATOR_SERVICE_ADDRESS` | Operator approves the legal correspondence/service address. |
| `LEGAL_GRIEVANCE_OFFICER_NAME` | Operator approves the responsible officer. |
| `LEGAL_GRIEVANCE_OFFICER_DESIGNATION` | Operator approves the officer's designation/title. |
| `LEGAL_GOVERNING_LAW` | Operator/legal approval; an agent must not invent it. |
| `LEGAL_GOVERNING_FORUM` | Operator/legal approval; an agent must not invent it. |

- [ ] Operator supplies the six legal approvals and confirms existing public support/privacy/grievance contacts. These are readiness inputs, not a claim of worldwide legal certification.
- [ ] Operator confirms alert recipients and the intended recovery objectives; an existing inbox can be used. Email testing stays deferred until changed authorization.
- [ ] After secure binding, rerun the strict doctor and target checks. Twelve filled values alone do not prove application or infrastructure readiness.
- [ ] Obtain explicit final go-live approval. **Current instruction: no production deployment.**

<a id="follow-up-findings"></a>

## 🔎 6. Follow-up findings and acceptance checks

The original review checked executable source, not only this checklist. The
updated strict-human guard and inventory pass with 207 canonical cases,
128 declarations, 29 specs, 66 mapped Astro pages and 48 API source files. These counts describe the current inventory; they do not establish that
every control, permission or failure branch has been exercised.

The eight items below close omissions or overly broad acceptance wording in the
original checklist. They are not eight newly established product defects.
Existing lower-level tests must be reused where they already cover a boundary.

### 1. Complete control/state coverage — before final web sign-off

- [ ] **Reconcile actual product behavior with the canonical cases.** Inspect visible forms, actions, filters, dialogs and navigation for anonymous users, owners, participants and other members. Cover success, invalid/empty input, limits, forbidden/stale states, cancel, repeated submission and independent retrieval where applicable. Include dates/deadlines across relevant browser timezones and daylight-saving boundaries; a timezone-safe input helper alone does not prove those business boundaries.

  **Finding:** the existing reconciliation accounts for all declared tests. The
  [route guard](tfpphotographers/scripts/qa/human-e2e-guard.mjs) checks mappings
  and annotations; it does not establish semantic coverage of every control or
  branch in a mapped page. At the original review no dedicated `timezoneId`
  variation was found in the inspected strict-human spec bodies. The 21 November
  event follow-up now has an explicitly configured New York public reader and
  US market path, exact retained Mumbai zone and a discriminating midnight
  fixture; broader business/date boundaries still need their own evidence.

  **Implementation plan:** extend existing `visibleActions`,
  `visiblePostconditions`, `persistedPostconditions` and `negativeStates` in the
  canonical ledger when a real gap is confirmed. Reuse the existing workflow,
  date/location and persistence helpers. Give each behavior a browser journey,
  lower-level-only justification or explicit blocker in the existing owners;
  do not add another action/coverage registry. The four existing API-only
  dispositions, including moderation appeals, remain explicit in
  [API source coverage](tfpphotographers/tests/e2e/human/api-source-coverage.json).

  **Acceptance:** important saved values are checked through the typed read-only
  DB port and independent reload/second-actor retrieval where relevant; negative
  paths prove the forbidden side effect did not happen. Update the existing
  journey tracker with exact source/browser results and remaining blockers.

### 2. Production-mode security boundaries — before final web sign-off

- [ ] **Make the security acceptance matrix explicit.** Verify cross-account resource/file access denial, CSRF, CORS, CSP, cookie flags/session revocation, configured rate limits, private downloads, and absence of test-only authentication/preview shortcuts in the intended production profile.

  **Completed local subset, 21 November:** the shared Origin owner rejects a
  supplied opaque/empty/malformed origin despite trusted fallback hints. Six
  actual CSRF integration methods pass, including development/production mode,
  real loopback HTTP denial with no session mutation, trusted logout/revocation
  and Secure/HttpOnly/SameSite cookie assertions. This is policy proof over local
  HTTP; final HTTPS/artifact/topology and the remaining security matrix stay open.

  **Finding:** the original checklist mentioned API proof and configuration
  checks without listing these security outcomes. The existing
  [CSRF integration suite](tfpphotographers/apps/api/tests/utils/csrf.integration.test.ts)
  explicitly distinguishes enforced non-TEST behavior from the TEST bypass.
  A local TEST human pass alone does not prove the deployed cookie/origin policy.

  **Implementation plan:** reuse the
  [security boundary suites](tfpphotographers/tests/e2e/domains/security/tests),
  existing API/config tests and real browser origin/session controls. Keep
  adversarial request tests in the API/integration layer rather than bypassing
  business logic inside strict-human journeys. Prepare isolated non-TEST checks
  locally; repeat topology-dependent checks only on an authorized target.

  **Acceptance:** unauthorized access has the expected denial and no mutation
  or private-byte disclosure; legitimate writes still work; the final response
  headers/cookies and disabled test surfaces are observed on the exact artifact.
  Admin UI journeys remain deferred; flag any security proof that depends on them.

### 3. Device-location permission and fallback — browser journey gap

- [x] **Verify the actual Detect Location control when permission is denied or location is unavailable.** Check bounded settling, readable feedback, preservation of an existing value, supported approximate fallback and manual selection/save/reload recovery.

  **Completed:** WEB-E2E-PRO-013 passes per browser, including pending/denied native permission, selected map/metadata preservation and manual Pune save/reopen/reload with exact DB coordinates. Native permission success is not manufactured as GPS evidence; component-only emulation remains separate.

  **Finding:** [the shared location client](tfpphotographers/apps/web/src/scripts/client/form-helpers.ts)
  contains a distinct permission-denied/approximate-fallback path. No dedicated
  device-location permission journey was found in the strict-human specs/helpers
  inspected. Existing saved map/coordinate readback and
  [nearest-first autocomplete assertions](tfpphotographers/tests/e2e/human/support/human-location.ts)
  already cover different behavior and must not be relabelled as missing.

  **Implementation plan:** extend the relevant profile/location journey and
  shared helpers using real browser permission controls. Preserve the strict
  guard; no monkey-patched navigator, fake provider response or invented GPS
  coordinate may substitute for the user-visible failure/recovery path.

  **Acceptance:** the control leaves loading state, existing data is not silently
  corrupted, manual correction works, and the saved fields/map match subsequent
  independent retrieval. Record unsupported browser permission controls honestly.

### 4. Interrupted jobs and dependency failures — recovery proof

- [ ] **Specify recovery outcomes for in-flight work.** Cover interruption/restart of owned API/worker processes, relevant database/storage/moderation transport failures and concurrent completion/repeated submissions, with durable data preserved.

  **Finding:** the original restart/capacity wording did not require proof of
  in-flight side effects. Real rollback/concurrent-completion methods already
  exist in [the PostgreSQL upload suite](tfpphotographers/apps/api/tests/modules/upload/upload-completion-concurrency.postgres.test.ts),
  and [the worker](tfpphotographers/apps/api/src/worker.ts) has a drain lifecycle.
  These implementations are not missing; final-artifact recovery remains a
  separately recorded operational test.

  **Implementation plan:** reuse those methods and existing controlled transport
  tooling, then perform bounded process interruption only on a new owned local
  fixture. Do not stop manual/developer services or repair data behind the UI.
  Extend shared recovery logic only after a confirmed failure.

  **Acceptance:** retained bytes/checksums and original attribution survive;
  retry/lease recovery produces the intended single asset/domain effect without
  duplicate moderation work; provider failures do not manufacture approval or a
  content violation; cleanup and evidence holds remain protective. Preserve both
  the original failed attempt and the subsequent recovery receipt.

### 5. Investigation-log lifecycle — separate from telemetry and backups

- [ ] **Commission and verify audit archival/retention explicitly.** Check approved retention settings, archive readback/hash verification, protection of held records, failure visibility, safe expiry and consistent host time.

  **Finding:** backup schedules and Axiom/Sentry ingestion were listed, but the
  separate [activity-evidence background job](tfpphotographers/apps/api/src/background/background-jobs.ts)
  and [archive/expiry owner](tfpphotographers/apps/api/src/modules/legal/activity-retention.ts)
  were not an explicit acceptance gate. These are implemented and have
  [integration tests](tfpphotographers/apps/api/tests/modules/legal/activity-evidence.integration.test.ts).

  **Implementation plan:** reuse the existing maintenance job, hold barriers,
  bounded verification/export tools and [investigation runbook](tfpphotographers/docs/operations/INVESTIGATION_EVIDENCE.md).
  Confirm the operator-approved policy instead of treating engineering defaults
  as legal approval. Prepare harmless isolated checks locally; verify actual
  maintenance progress and alert delivery on the eventual authorized host.

  **Acceptance:** an archive is read back and its hash matches before eligible
  expiry; active holds survive ordinary expiry/erasure; missing/corrupt archives
  and failed captures fail visibly; no duplicate retention service is introduced.
  Restricted exports/hold administration stay deferred with the admin journeys.

### 6. Test-evidence access and preservation — before hosted test publication

- [ ] **Define protection and retention for test artifacts.** Include screenshots, traces, console/email captures, logs and any database/media snapshots. Preserve private originals and make only approved redacted/synthetic evidence available to the intended reviewers.

  **Finding:** [hosted strict-human artifacts](tfpphotographers/.github/workflows/strict-human-e2e.yml)
  currently have 14-day retention. Failed traces can contain request/session or
  entered-field details; preserving original attempts does not itself establish
  safe access or durable release-evidence retention. This is a missing acceptance
  check, not a finding that a credential was exposed by those artifacts.

  **Implementation plan:** review the actual uploaded paths and representative
  artifacts, their access audience and expiry. Select a proportionate evidence
  recovery window using existing storage/account capabilities. Keep test-proof
  retention separate from legal evidence retention. Produce sanitized review
  copies without overwriting original receipts; do not buy storage or change
  external retention policies as part of documentation work.

  **Acceptance:** published artifacts contain no unapproved real credentials,
  private data or provider payloads; authorized reviewers can retrieve the
  required source-bound release/failure evidence after ordinary CI expiry.

### 7. Actual public indexing — target SEO acceptance

- [ ] **Check public indexing behavior on the deployed candidate.** Verify the intended domain/canonical URLs, redirects, locale links, robots directives, sitemap contents and the treatment of private, pending, renamed and deleted resources.

  **Finding:** the optional hosted SEO/health configuration task did not spell out
  these application outcomes. [Sitemap generation](tfpphotographers/apps/web/src/pages/sitemap.xml.ts)
  depends on dynamic API reads, so an HTTP 200/static-only sitemap is insufficient
  evidence. Existing [sitemap/robots tests](tfpphotographers/apps/web/tests/utils/sitemap-robots.test.ts)
  remain useful lower-level proof.

  **Implementation plan:** reuse the SEO sentinel, canonical URL helpers and
  existing content creation/deletion journeys. Test actual published entries and
  exclusions without adding duplicate URL generation. Local assertions can be
  prepared now; real domain/edge verification needs an authorized target.

  **Acceptance:** the exact approved public resource is discoverable at its
  canonical location; private/pending/deleted resources are excluded as required;
  redirects/status/indexing directives agree. Do not close this from a skipped
  workflow, a green badge or a nonempty XML response alone.

### 8. UAT and host network prerequisites — before remote target work

- [ ] **Make the workspace security prerequisites explicit before UAT/production commissioning.** Verify restricted key-only inbound SSH, no direct root login, private service listeners and default denial of unauthorized outbound SSH to public TCP port 22, with only reviewed narrow exceptions.

  **Finding:** the original firewall/TLS item was too broad to carry the explicit
  requirements in [workspace deployment rules](RULES.md#deployment-rules).
  Before reconnecting a suspended or potentially compromised UAT host, those
  rules additionally require evidence preservation, outbound denial, reviewed
  credential remediation and a trusted rebuild when compromise cannot be excluded.

  **Implementation plan:** inspect existing host/provider controls before any
  authorized target run. Record the target's trusted state and the operator's
  recovery decision. Keep the existing credential-change deferral: this checkbox
  does not authorize rotation, reconnection, rebuild or deployment. Report the
  dependency if the prerequisites cannot be met under current authorization.

  **Acceptance:** retain redacted ingress/egress/private-listener observations
  and the recovery disposition where applicable; no target certificate is issued
  from an untrusted/unadmitted host or by bypassing its access checks.

<a id="execution-plan"></a>

## 🧭 7. Execution plan

This plan now has an implemented local batch; the linked report and tracker own
its actual results. Continue only incomplete acceptance work. The operator owns
legal approvals, scoped repository access, retention acceptance and go-live
authority. No production deployment is authorized.

1. **Reconcile scope before adding tests.** Work through section 6 item 1 using actual UI behavior and existing canonical cases, including the concrete public-user scenarios in section 8. Classify coverage and existing proof, preserve the admin/email deferrals and native Phase 2 boundary, and identify only genuinely missing assertions/branches. Decide the final supported web browser scope explicitly.
2. **Repair prerequisites and add the missing checks.** Address remaining approved CI access and target performance checks; use the current advisory audit and compatibility pins. The withdrawn patch/date-policy work is closed by the 1 December record. Extend existing tests/helpers for section 6 items 2–7 and the section 8 scenarios where evidence is missing; follow section 8's risk order and reuse instructions. Keep security/adversarial/concurrency tests at their appropriate layer; no duplicate storage, logging, upload or coverage implementation. Account bindings/credential changes still follow their separate authorization boundaries.
3. **Run focused local proof once per meaningful change.** Use fresh owned TEST/shadow resources and unused ports, restore retained checkout dependencies if needed, and check disk/provider readiness. Execute affected API/PostgreSQL/contract checks and strict human journeys across the supported browsers. Inspect actual UI captures, exact DB receipts, negative outcomes and diagnostics. Fix confirmed defects; preserve failed attempts and stop unchanged automatic retry loops.
4. **Freeze the affected local candidate.** Review the complete scoped diff and affected consumers; run the required affected types/lint/build/guard/inventory and compatible lower-level proof. Execute only the impacted journeys under the latest user instruction; the complete member-browser matrix remains explicitly deferred in section 2. Record the exact source, selected declarations, environment, zero-retry leaf totals and original receipts. Prior source-specific successes remain historical; do not splice them into a new certificate.
5. **Commission and verify targets only when authorized.** Meet section 6 item 8 first, then complete section 4's host/network/provider/backup work and the target-dependent security, maintenance and SEO checks. Keep the strict production doctor, same-source deployed identity and release verifier fail-closed. No production deployment, public Worker activation, account purchase or schedule installation is authorized now.
6. **Publish an evidence-based handoff.** Update the existing journey tracker and canonical case owners before checking release tasks complete. Report exact tested scope, unresolved failures, deferred admin/email cases, operator/legal inputs and host/device gaps. Full declared web certification remains unavailable while its required slots are omitted; any later decision to resume deferred work must be explicit. Final go-live remains an operator decision.

<a id="public-user-e2e-gaps"></a>

## 🌐 8. Public-user E2E reconciliation and implemented additions

**Scope:** anonymous visitors and ordinary authenticated members. Administrator
workspaces and delivered-email verification remain deferred. All eight confirmed
scenario additions/refinements below are implemented in existing owners/shared
helpers. Their actual per-browser results are in the journey tracker and batch
record. The baseline descriptions below preserve why the checks were added;
they are not claims that the new implementation is still missing.

The canonical ledger owns the seven new case IDs and extended existing contracts.
The admitted TEST seed owns historical paging prerequisites; human journeys do
not insert or repair database rows. Runtime and current-revision certification
remain distinct from authored coverage.

### 1. Anonymous homepage hero search submission

- [x] **Exercise the homepage search form itself.**

  **Completed local acceptance:** WEB-E2E-PUB-019/020/021; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved.

  **Original coverage:** `WEB-E2E-PUB-001/002` in
  [public surfaces](tfpphotographers/tests/e2e/human/public-surfaces.human.spec.ts)
  checks that `#home-discovery-query` is visible, then submits the separate
  `/search` page form. The domain consent test types into the hero input but
  does not submit it. The homepage submission path remains unexercised in those
  checks; the existing search-results journey remains covered.

  **Acceptance contract:** submit the real
  [hero form](tfpphotographers/apps/web/src/components/DiscoverySearchForm.astro)
  using its button and keyboard Enter, with a unique query and a genuinely
  selected location. Assert the resulting query/coordinates, visible selected
  fields and exact expected public result, then verify Back/reload behavior.
  Reuse the existing search and location helpers and extend the relevant public
  search case instead of copying the workflow.

### 2. Member homepage activity metrics and recommendation navigation

- [x] **Verify the signed-in homepage's actual data and destinations.**

  **Completed local acceptance:** WEB-E2E-PUB-033 + WEB-E2E-MSG-010; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved.

  **Original coverage:** the older
  [public-surface domain suite](tfpphotographers/tests/e2e/domains/discovery/tests/public-surface-boundaries.spec.ts)
  verifies the guest/member layout transition, four activity links, reload and
  logout. It does not establish exact metric values or click the recommendation
  destinations. No corresponding strict-human homepage activity journey was
  found. [Loader unit tests](tfpphotographers/apps/web/tests/utils/home-activity-loader.test.ts)
  cover parsing, not a live member journey.

  **Acceptance contract:** use a new member and real visible applications/RSVP/message
  actions to establish known state; verify the resulting
  [activity metrics](tfpphotographers/apps/web/src/components/home/YourCreativeActivity.astro),
  summary-link destinations and exact
  [recommended-item links](tfpphotographers/apps/web/src/components/home/RecommendedForYou.astro).
  Check empty and populated member states, reload persistence and the logout
  return to the guest layout. Reuse the domain assertions through strict helpers;
  do not fabricate recommendations or assert values by echoing the same API
  response that rendered the UI. Add a separately mapped member case where the
  current anonymous-only case contract does not fit.

### 3. Public/member paths bundled with deferred admin declarations

- [x] **Separate the public proof from the still-deferred administrator phases.**

  **Completed local acceptance:** WEB-E2E-PUB-031 + WEB-E2E-REP-008; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved.

  **Original coverage:** `WEB-E2E-PUB-016` combines anonymous member-route gates
  and member Create Hub controls with admin/QA route checks in
  [route access](tfpphotographers/tests/e2e/human/route-access-seo.human.spec.ts).
  `WEB-E2E-REP-003` combines anonymous/authenticated standalone reporting with
  administrator queue readback in
  [collaboration workflows](tfpphotographers/tests/e2e/human/collaboration-workflows.human.spec.ts).
  Both whole declarations are currently deferred. Other selected tests prove
  some individual gates and modal reporting, but not these complete public paths.
  An older [Create Hub domain journey](tfpphotographers/tests/e2e/domains/navigation/tests/create-hub-navigation.spec.ts)
  also exists; it is not a current strict-human result.

  **Acceptance contract:** review the case contracts and split/re-map the public and
  privileged requirements without dropping any existing admin assertion. Cover
  anonymous access to the enumerated member routes with safe return paths;
  ordinary-member Create Hub choices, close/reopen and keyboard focus; and the
  actual standalone `/report` form, its exact saved report and independent
  member-visible retrieval/duplicate behavior. Use the shared read-only report
  checkpoint in place of an admin visit only in the separately defined member
  contract. Keep the admin readback contract deferred and do not mark either
  original combined case fully proven from a public-only subset. Authentication
  may use the existing admitted TEST bridge; this proves no email delivery.

### 4. Anonymous language/region persistence and unavailable-region recovery

- [x] **Complete the public preference round trip and recovery navigation.**

  **Completed local acceptance:** WEB-E2E-PUB-032; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved.

  **Original coverage:** `WEB-E2E-PUB-026` verifies an authenticated Arabic/IN
  picker change through event publication and search. The older
  [locale preference journey](tfpphotographers/tests/e2e/domains/localization/tests/locale-preference-persistence.spec.ts)
  covers public preference selection but later injects API-authenticated cookies;
  [routing hardening](tfpphotographers/tests/e2e/domains/localization/tests/locale-routing-hardening.spec.ts)
  uses request-level checks for invalid locales/regions. Strict-human
  `WEB-E2E-PUB-013` visits the region-unavailable document directly and checks its
  rendering rather than the complete incoming URL and recovery path.

  **Acceptance contract:** as a guest, use the real language/region picker to select a
  different supported pair, preserve the current search/detail query, reload
  and navigate to another page to verify persistence. Exercise Cancel without
  changing preferences. Visit an unsupported-region URL, observe its controlled
  redirect and click the actual recovery link to a supported public page.
  Reuse the locale form/router owners. Keep the already-covered Arabic draft
  preservation behavior and social-provider/email exclusions unchanged.

### 5. Disabled OAuth callback routes

- [x] **Visit each disabled callback path in the browser.**

  **Completed local acceptance:** WEB-E2E-PUB-015; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved.

  **Original coverage:** `WEB-E2E-PUB-015` declares the Apple/Google/Meta entry
  and callback routes, but its actual loop visits only `/auth/apple`,
  `/auth/google` and `/auth/meta`. The three callback pages dispatch a different
  [completion path](tfpphotographers/apps/web/src/utils/oauth.ts).

  **Acceptance contract:** extend the existing disabled-provider case with the actual
  callback URLs, including missing-state and provider-error inputs. Assert the
  expected local login/error state, visible email control and absence of an
  authenticated or external-provider transition. Do not enable social login,
  exchange real provider credentials or request an OTP. Preserve historical
  entry-route passes at their original scope.

### 6. Generic error-page recovery controls and 500 indexing policy

- [x] **Activate the generic error document's recovery links.**

  **Completed local acceptance:** WEB-E2E-PUB-014; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved.

  **Original coverage:** `WEB-E2E-PUB-014` checks a missing route's 404/noindex
  and the controlled 500 document's status/content/title. Its current contract
  does not require 500 indexing assertions or clicking the generic recovery
  controls. The separate non-existent-profile test already clicks its Search
  recovery link; that is covered and should not be duplicated as a new gap.

  **Acceptance contract:** extend the controlled-document journey to verify the
  [500 page](tfpphotographers/apps/web/src/pages/500.astro)'s noindex header/meta
  policy, activate its Retry link and verify the same intended path/query, then
  activate its Home link and confirm a healthy localized public page. Use the
  shared [ErrorCard](tfpphotographers/apps/web/src/components/ErrorCard.astro)
  and real links. The deliberately controlled `/500` page should remain a 500
  when retried; do not manufacture an HTTP 200 or confuse that with recovery of
  a transient upstream outage, which belongs to section 6 item 4.

### 7. Owner activity application/entry pagination

- [x] **Guarantee actual page-boundary coverage for owner Applications/Entries.**

  **Completed local acceptance:** WEB-E2E-PRO-014; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved. Paging uses the admitted canonical historical TEST seed (21 applications/entries), not DB writes or an admin visit inside the human journey; this does not prove 21 new moderations/uploads.

  **Original coverage:** `WEB-E2E-PRO-007` switches Applications/Entries and
  reloads the selected tab. The older
  [profile contract suite](tfpphotographers/tests/e2e/domains/profile/tests/profile-contract-boundaries.spec.ts)
  queries activity/pagination through APIs. The
  [profile renderer](tfpphotographers/apps/web/src/pages/profile/[username].astro)
  supplies separate per-tab page links. Existing creator/duplicate-submission
  journeys already traverse owner **Posts** pages to count exact saved records;
  Posts must not be described as untested.

  **Acceptance contract:** extend the relevant owner activity case/helper with
  reachable, UI-created data that spans a real page boundary for the remaining
  tab types. Click Next/Previous, verify the exact expected items are neither
  lost nor duplicated, preserve the selected tab through reload and keep guest
  owner-only visibility restrictions. Respect actual quotas and seeded-fixture
  ownership; record a concrete fixture/policy blocker instead of inserting DB
  rows or weakening quotas. Contest-entry fixture work must not reopen deferred
  administrator content-management journeys.

### 8. Filtered discovery pagination with a controlled multi-page result set

- [x] **Make the pagination outcome discriminating and independent of incidental data volume.**

  **Completed local acceptance:** WEB-E2E-PUB-034; all three web browser slots have actual passing evidence in the [readiness journey table](human-like-flow-pending.md#readiness-batch-20261120). Original failures/source identities are preserved.

  **Original coverage:** public search already verifies exact creator identity,
  actual role/sort results and browser Back. The helper in
  [public surfaces](tfpphotographers/tests/e2e/human/public-surfaces.human.spec.ts)
  can traverse listing pages while locating particular event/opportunity titles,
  but it can finish on page one. This is partial pagination coverage, not an
  absence of all paging code/tests. Explicit opportunity/event gallery paging
  and message-history paging also already have their own covered journeys.

  **Acceptance contract:** extend the existing discovery cases/shared traversal
  helper with a known, lawful public result set spanning at least two visible
  pages. Keep role/type/location/sort parameters through Next/Previous, assert
  exact disjoint page identities and the expected total/order, then return from
  a selected detail and reload. Derive fixture size from the actual page limit
  and use real UI setup or the admitted canonical seed; no DB writes inside
  the human journey and no fabricated search response.

### Reuse, execution order and existing exclusions

Implement the public-only access/report contracts and disabled callbacks first
(items 3 and 5), then the hero/locale round trips (1 and 4), member homepage (2),
controlled page-boundary scenarios (7 and 8), and generic error controls (6).
Use focused tests while changing each owner, then include completed additions
in the single planned frozen-source member matrix from section 7. Run the
supported Chromium, Firefox and responsive Chromium projects with zero retries;
attach actual leaf results, UI evidence and exact DB receipts where persistence
is part of the scenario. Actual source-specific passing leaves, retained original failures and zero-retry totals are recorded separately; no full release certificate is inferred.

The separately implemented device-location permission/fallback journey is recorded in
section 6 item 3; it is not counted again as a ninth new checkbox here. Existing
grievance/privacy submission, consent persistence, nearest-first autocomplete,
saved maps, public gallery identity/paging, profile reporting, message history,
stale-permission and upload recovery checks retain their recorded coverage.
Delivered OTP/quiet-hours email, administrator UI and native mobile remain
deferred. Do not expand them or add duplicate cases to increase a coverage count.

## 🛡️ Execution rules and checklist maintenance

- Use real visible controls, shared workflow helpers and the existing typed exact-value/read-only DB checks. No forced clicks, business API shortcuts, DB repair inside human tests, intercepted fake responses or manufactured moderation approvals.
- Preserve existing databases, media, holds, original failures and source-bound receipts. Use only newly provisioned owned TEST/shadow data for destructive local runners; snapshot each completed run before reusing its fixture.
- Complete a checkbox only with its actual command/source, runtime/target, passed/failed/skipped/retry totals and original receipt link. A scoped success closes only its scope. Keep unrelated work untouched.
- Native Expo/iOS/Android, store signing and native profiling remain Phase 2. Admin/email remain explicitly deferred until the user changes that decision. No purchases, credential changes, production deployment or public Worker activation follow from this checklist.

**Historical validation of the original checklist:** reconciled the ledger with all 121
parsed executable test blocks and the 93 + 8 + 20 tracker groups; checked the live
read-only production doctor and GitHub secret-name/job metadata; inspected the
affected workflow/auth/performance source. No app services were restarted, no
tests/deployments dispatched, and no provider/credential settings changed.

**Historical follow-up review:** the strict-human guard and generated
inventory check passed during the read-only review. That edit recorded the eight
findings and execution plan without changing application/test behavior or any
recorded pass/fail status. Local Markdown links, finding/task counts, source
references and scoped whitespace are checked before publication. No new browser
or API execution, deployment or provider change is claimed for this doc edit.

**Historical public-user review:** compared the named public/member source branches with
strict-human and relevant older domain/API test bodies, preserving the coverage
distinctions above. The strict-human guard and inventory check passed; the
canonical count at that review was 200 cases / 121 declarations / 28 specs. That plan added
eight initially unchecked scenario tasks without editing executable tests, the ledger,
existing run receipts or any provider configuration. No app service restart,
browser journey execution or deployment occurred for this documentation update.

### 2 December — curated retained-data E2E follow-up

- [x] Retained-data Chromium rerun:5declarations passed (16creator roles,
  20opportunity stories,positive/all-reject/mixed-image combinations),1event
  declaration failed after10verified events. Exact DB/image/map owners retained.
- [x] Diagnosed event failure as a real empty San Francisco autocomplete response;
  added bounded same-query visible retyping to the shared human helper, retaining
  real provider selection and all exact-value assertions. Types/guard passed.
- [x] Event-only recovery terminal result:1passed/0failed,all13event stories,39DB receipts,zero test retries (6.6minutes). Private task directory
  `/private/tmp/tfp-curated-local-20261202-v8_ooa2z/event-location-recovery/`.
- [x] Retained all DB/media/evidence and keptreview Web3144/API4144 running.
  No reset after the run. Wider browsers/admin/external email are not certified.

See the canonical `CURATED_HUMAN_E2E_2026_12_02.md` record for exact result scopes.

Event recovery verified2December16:57IST:all13events completed real moderation,
exact saved-value/location/map/image retrieval checks. Prior10events retained;
23APPROVED events now exist. Review Web3144 and API4144health bothHTTP200. No
reset,seed,service restart,full-suite replay or deployment. Original failures
remain preserved; canonical curated-human E2E report records terminal scopes.

### Seed image and participant expansion — five-image cap retained

- [x] Retained maximum5images; existing editorial counts3/2/2 and two new
  opportunities5/1 cover all13unique photos in the15seed image entries.
- [x] Added ordinary pending-story catalog copy and explicit lingerie/boudoir
  contest wording without forced approval/rejection or permanent pending state.
- [ ] Runtime proof for updated image scenarios, real contest entries/reactions,
  opportunity application,GOING RSVP and owner-edited lifecycle examples:
  `/private/tmp/tfp-curated-local-20261202-v8_ooa2z/seed-image-and-engagement-validation/`.
  Two existing declarations selected only; no reset or service shutdown.

Seed-image expansion result:positive-image declaration PASSED (all revised
image sets,normal moderation,exact DB/private bytes/public collage checks).
Contest declaration FAILED at local MFA503. Canonical TEST launch binding
restored after the image run; only owned API restarted,DB unchanged and Web3144
stillHTTP200. Contest-only recovery is running in
`/private/tmp/tfp-curated-local-20261202-v8_ooa2z/contest-mfa-binding-recovery/`.
New engagement/lifecycle runtime proof remains pending. Five-image cap retained.

Latest contest continuation:real MFA and all13contest creations succeeded;
3submissions,9reactions,1RSVP and1application retained. Exact message assertion
corrected for the normal selected-role prefix (no weakening or DB rewrite).
Contest-only rerun:`contest-application-expectation-recovery/` in the existing
private task directory. Lifecycle proof pending; image pass retained separately.
No reset,max5 maintained,review website remains running.

## Latest checkpoint — 2 December: photo fixtures ready for later UAT

- [x] Prior selected image E2E passed; final contest/engagement/lifecycle rerun
  passed1/1 in8minutes with zero test retries. Original failed attempts retained.
- [x] Replaced34repeated catalog photo slots using verified free Unsplash photos.
  Fiftylisting stories now have90public image slots with90distinct file hashes.
- [x] Maximum5images per opportunity retained. No DB reset,seed or deletion.
- [x] Recursive workspace typechecks,full lint,6asset/content checks,shell syntax
  and Playwright types passed. Harness had202passes/2stale seed-login failures;
  both declarations were updated for real OTP contracts and passed2/2 separately.
- [ ] Future authorized UAT run must validate the newly selected images through
  real uploads and moderation. No E2E rerun was performed after photo changes.
- [x] Product source committed onmain:`18615da3992efacd696f9b7a2f994af39228dc5b`.
  Single-commit CI-skip marker honours the explicit no-browser-rerun instruction;
  no workflow policy or deployment change. Publication is not UAT certification.
- [x] Local review website remains running with its existing data and images.
  Fixture edits affect future runs,not stored media already created in the DB.

Full source/licence and actual-result record:
`tfpphotographers/docs/operations/CURATED_HUMAN_E2E_2026_12_02.md`.

## UAT checkpoint — 2 December: authorized reset and real-mail execution

- [x] Deploy product main `18615da3` to UAT only; API/Web health and readiness passed.
- [x] Preserve pre-reset UAT PostgreSQL dump and checksum, then hard reset UAT with migrations and **no seed**.
- [x] Provision only approved operator administrator; baseline one user, zero business content/media.
- [x] Disable target seed-login and remove actor preparation from the human-target launcher.
- [x] Validate affected target harness: 29 contracts, TypeScript, lint, shell syntax and strict-human guard.
- [ ] Finish seven selected curated corpus/media Chromium declarations with actual delivered Gmail OTP, normal moderation and max five opportunity images. Run is active; no terminal/all-browser pass claimed.
- [ ] Review actual UAT failures and exact persisted/image evidence, then record final scope.

Details: [UAT curated human run](tfpphotographers/docs/operations/UAT_CURATED_HUMAN_RUN_2026_12_02.md). Local review data/site remain unchanged; production excluded.

### UAT receipt-source correction and session reuse review

- [x] Retain Gemini's per-test owner session reuse and separate guest readback; correct two invalid type imports.
- [x] Fix DB receipt source attribution through validated frozen context; keep exact source rejection and record deployed/harness identities separately.
- [x] Reject invalid/empty resume suffixes; retain all original failed reports.
- [x] 20 focused tests, Playwright TypeScript, lint, strict-human guard and actual UAT read-only CLI receipt passed.
- [ ] Rerun remaining browser coverage using only independently verified completed-prefix boundaries. Historical `7`/`3` start indexes are not accepted solely from row counts.
- [ ] Reconcile the six failed resumed cases with new actual browser results; no current full-UAT certificate.

See [UAT execution and correction record](tfpphotographers/docs/operations/UAT_CURATED_HUMAN_RUN_2026_12_02.md).

### Pending-only UAT continuation dispatched

- [x] Verified completed prefixes from original exact receipts and visual actions: opportunities 0–6; events 0–2.
- [x] Started six failed/pending declarations with session reuse, one Chromium worker, zero retries and independent evidence directory `chromium-session-source-fix`.
- [x] Collected terminal results and fixed the observed continuation failures; see the 3 December completion record below. Creator catalog stayed excluded and original failures remain preserved.
- [x] Completed six genuine OTP authentications; the subsequent saved-session-only resume requested no more OTPs. No auth bypass or DB reset.

### Record-aware UAT resume and actor reuse

- [x] Stop the duplicate-producing runner and retain actual failed/interrupted/not-run leaves.
- [x] Bind scenario recovery to existing owner/title/route and input-image hashes; refuse ambiguous create retries.
- [x] Adopt twenty saved scenario records from read-only UAT inventory; preserve all earlier duplicates and evidence.
- [x] Reuse six existing core actors; initially configured only UAT monthly/active limits to six with a private rollback copy; the later fixed-roster allowance is opportunities 20/events 12 as recorded below. Production unchanged.
- [x] Focused journal regression, TypeScript, lint, strict-human policy and service health checks passed.
- [x] Collected `chromium-record-resume` results and subsequent focused passes; original outcomes are retained. This is not an all-browser/full-suite UAT certificate.
- [ ] Chat/blocking flows remain a separate coverage scope; this six-case continuation does not certify them.

### Six-user authentication gate and safe parallel plan

- [x] Selected exactly six runtime actors including administrator and required preserved-record owners; no ownership transfers.
- [x] Added genuine Chromium profile persistence, exact username checks, actor leasing and retained diagnostics/evidence; no auth-state injection.
- [x] Added a six-OTP authentication gate, with real automatic TOTP entry for admin MFA. Business work waits for all six profiles.
- [x] Implemented two independent canonical child lanes with separate journals/OTP channels, conflict-safe merge and a prerequisite-gated dependent engagement stage.
- [x] Fixed draft restoration overwriting server-owned media keys; regression passed and source `6fb0970a` deployed only to UAT. Health/readiness passed, no reset/seed.
- [x] Configured ordinary UAT quotas for the fixed roster (opportunities 20 monthly/active; events 12 monthly/active). Production unchanged.
- [x] 193 harness checks, browser profile/draft regressions, resume and lane tests, types/lint/guard passed.
- [x] Completed six actual UAT authentications; saved profiles were subsequently reopened and verified with no additional OTP requests.
- [x] Finished the selected pending catalogue/all-reject and dependent engagement checks; actual attempt results and retained failures are recorded below.

### Pending-only UAT completion — 3 December 2026

- [x] Existing **B2-backed UAT human E2E coverage** is retained: live API/Web/worker use `backblaze`, private/public UAT buckets, and source-bound original-byte/checksum/moderation/public-image receipts. The recent local-storage batch does not invalidate it. Reuse the [canonical storage coverage note](tfpphotographers/docs/operations/UAT_CURATED_HUMAN_RUN_2026_12_02.md#storage-coverage-clarification--verified-3-december-2026); do not label every B2/private-preview journey missing or replay it without an affected change.

- [x] Fixed checkpoint composition: enforced read-only SQL closes before B2 byte verification; shared bounded deadlines preserve all exact checks.
- [x] Pending opportunity suffix 10–22 passed: 52 exact DB/storage receipts and 156 captures, zero retries.
- [x] Retained earlier event/all-reject passes without replay. Fixed missing read dependencies in the engagement lane.
- [x] All 13 contests and three submissions/nine reactions were created through normal UI. Original failed attempt remains preserved.
- [x] Remaining RSVP, exact application and three lifecycle edits passed in the focused resume: 24 exact receipts / 66 captures / zero retries.
- [x] Six saved sessions reused; zero new OTP requests. Saved-session-only mode blocks expired-session work before email, without stopping unrelated work or bypassing authentication.
- [x] Affected local contracts 12/12, real local PostgreSQL checkpoints 16/16 and Resend HTTP contracts 7/7 passed. Types/lint/strict-human guard passed; no test case removed.
- [x] Data, original attempts, earlier duplicates, images and evidence preserved. No DB reset/seed or production deployment. Ten-minute monitoring stopped after completion.
- [ ] Separate scopes remain: chat/blocking coverage, other browsers/full-suite certification and actual email delivery after quota recovery. These are not certified by this focused continuation.

Canonical details and recovery rules: [UAT curated human execution record](tfpphotographers/docs/operations/UAT_CURATED_HUMAN_RUN_2026_12_02.md#completed-pending-only-continuation--3-december-2026). Latest private journal/report: `/private/tmp/tfp-uat-human-20261202/engagement-pending-20261203/`. UAT stays running for review.

### Expanded local human journey batch — 3 December 2026

**In progress — new changes are unvalidated.** Keep earlier UAT proof separate.

- [x] Reviewed the handoff against current sessions, read-only DB owner, readiness fixtures and local runner.
- [x] Confirmed the local runner currently resets TEST data/stops ports; it has not been invoked for this non-destructive request.
- [ ] Finish seed-free run-owned readiness prerequisites and safe local runtime admission.
- [ ] Finish all applicable chat/context/report/privacy/discovery/create/contest/locale/legal/enforcement source additions.
- [ ] Reconcile canonical case mappings and deferred email/admin boundaries.
- [ ] After implementation finishes, run affected types/lint/guard/regressions and local browser selections; then only failed/impacted reruns.
- [ ] Document actual results and publish validated changes. No UAT/production deployment.

Current source batch adds independent multi-turn chat, exact thread DB evidence, event chat navigation, report cancel/denial assertions, canonical locale copy and real legal navigation. These are not runtime passes. Generic profile Message was an audit false positive: the current supported profile action is Request availability. Social sign-in is excluded; disabled-provider regressions remain.

Details, affected surfaces and remaining work: [local human E2E implementation record](tfpphotographers/docs/operations/WEB_HUMAN_E2E_GAP_IMPLEMENTATION_2026_12_03.md).


Actor decision for the expanded batch: prefer the existing six core authors;
predeclare any genuinely necessary exceptional identities before execution.
Authenticate the entire roster first and preserve separate browser-engine profiles.
The shared preflight/profile owner has been extended for this; validation is pending.
The existing target runner supports non-destructive local execution, so no second
runner is needed. Business execution after preflight is saved-session-only, and
unplanned user creation is rejected. These source changes are not new passes.

## Active TODO — expanded human Web E2E batch (3 December 2026)

**The selected local lifecycle/privacy batch is complete. Broader certification and deferred items remain explicit below. Historical progress checkpoints are retained; the final outcome section supersedes their running states.**
This is the active checklist for this batch; detailed design/evidence stays in the linked operations record and the existing canonical use-case ledger.

### Actors, prerequisites and safety

- [x] Extend the existing profile owner for separate Chromium/Firefox sessions and configured Chromium mobile/touch behavior; retain existing Chromium profiles.
- [x] Extend the authentication gate to include all predeclared actors before business execution. Keep six core actors; declare justified exceptional actors explicitly.
- [x] Enforce saved-session-only business execution after preflight; reject unplanned user creation.
- [x] Add UI-created readiness dependencies using the existing record/action journal instead of historical fixed slugs.
- [x] Keep exact 21-item activity and 13-creator pagination requirements; plan those distinct identities before authentication.
- [x] Identify the existing non-destructive local target adapter; do not invoke the reset-based local runner.
- [x] Reconcile and review the complete prerequisite/session implementation, including failure/resume paths.
- [x] Prepare an isolated source-bound local runtime and TEST email capture without resetting or stopping existing sites/data. Review FE3158/API4158 and its dedicated DB/workers are running; original sites/data remain preserved.

### Human journeys and exact evidence

- [x] Add multi-turn independent-session messaging, event organizer chat, exact ordered DB history and retained-history baselines.
- [x] Add cancelled-report/blocked-send zero-write assertions and exact incoming-message report values.
- [x] Extend the existing report journey with event, contest, profile and specific contest-submission-image targets, exact persistence and duplicate fencing.
- [x] Add search → exact creator → portfolio → lightbox, actual image content/lineage checks and return-state assertions.
- [x] Exercise actual create-hub options through shared normal form helpers in readiness creation; retain existing role-denial coverage.
- [x] Add persisted like/unlike/cancelled-vote/share reaction rows and exact counters to the existing contest journey.
- [x] Add exact winner relation checks for selection, denied replacement, forced replacement, denied clearing and clearing.
- [x] Extend legal navigation/contact target checks and canonical localized-copy assertions.
- [x] Complete post-unblock message delivery and remaining actor/session conversions. **Selected runtime evidence is recorded in the final outcome section; unselected boundaries remain separate.**
- [x] Review contest submission/eligibility, voting/judging phases, winner/completed-state independent readback and all exact counts. **Selected runtime evidence is recorded in the final outcome section; unselected boundaries remain separate.**
- [x] Review event attendee submissions: eligibility, exact saved values/images/counts, edit/delete and unauthorized/late/stale-form cases. **Selected runtime evidence is recorded in the final outcome section; unselected boundaries remain separate.**
- [x] Review opportunity workspace submissions: note/file/combined delivery, exact DB relations/values/counts/bytes, selection revocation and stale submission denial. **Selected runtime evidence is recorded in the final outcome section; unselected boundaries remain separate.**
- [ ] Finish privacy/discovery coverage reconciliation for pending/rejected/hidden/deleted assets and disabled/deleted profiles without inventing broader hiding policies.
- [ ] Reconcile supported admin-enforcement source combinations; keep broad admin runtime deferral explicit. Requested contest judging is tracked separately from broad admin testing.
- [x] Reconcile member locale/auth-behavior coverage and the seven deferred delivered-email cases; social sign-in remains excluded. **Selected runtime evidence is recorded in the final outcome section; unselected boundaries remain separate.**
- [x] Update canonical case metadata for expanded routes/DB evidence without deleting cases or inflating implementation/runtime status. **Selected runtime evidence is recorded in the final outcome section; unselected boundaries remain separate.**

### Confirmed issues found during validation

- [x] Fix mobile event-fee label wrapping in the shared `event-create.scss` owner. The real 390px screenshot shows two outer grid columns each containing another two-column row, leaving letter-wide labels. Applied once to create/edit; shared real-geometry assertions added. Candidate browser validation remains pending.
- [x] Preserve a parent actor's current page when opening an additional same-actor tab; shared `extra()` opens a new tab without navigating the parent. Stale-form runtime validation remains pending.
- [x] Clean up the locale journey's own event through normal controls so successive browsers retain genuine quota policy.

### Validation — only after the implementation batch

- [x] Run affected syntax/types/lint/strict-human guard and meaningful contract/PostgreSQL regressions. Actual original and corrected source-specific proofs are retained in the implementation record; this is not full runtime certification.
- [x] Authenticate the entire selected actor roster and save profiles before business execution for each supported browser engine. **29/29 Chromium and 29/29 Firefox profiles; 28 actors. Mobile Chromium reuses the same Chromium engine profiles.**
- [x] Run only affected local human flows in Chromium, Firefox and supported mobile Chromium; inspect configured projects rather than inventing unsupported WebKit coverage.
- [x] Verify like/unlike/vote/cancel/repeat/share UI states after reload, independent-reader counts and exact persisted reaction rows.
- [x] Investigate actual failures; rerun only failed/impacted selections and preserve every original report.
- [x] Record exact passed/failed/blocked/not-run results, evidence locations, source/runtime identities and remaining inputs.
- [x] Final diff/evidence review before publication; no deployment, DB reset or evidence deletion. All136 test declarations remain; exact actual passing-leaf identities and private-source equivalence checked.

### Latest validation checkpoint — 3 December (IST)

- [x] Strict-human policy: **32 specs, 125 mapped features, 215 use cases**, 66 source routes and 48 API sources; mapping is not runtime proof.
- [x] Playwright TypeScript check and affected ESLint passed. Original type/import-policy failures remain recorded.
- [x] **204 safe architecture/report/guard regressions passed**, zero failures/skips.
- [x] Chromium and Firefox real browser-profile contract checks passed after installing the missing Firefox binary; isolated profiles retain server-issued fixture cookies across restart. This is harness proof, not app authentication.
- [x] New owned database `tfp_web_human_test_20261203_8lfxes97` created empty and migrated with **deploy**, without resetting existing data. Isolated clean application build from `ec3132972` passed.
- [x] Selected persistence integration file: **19 actual PostgreSQL tests passed**. The broad required-suite launcher exits nonzero for unrelated unselected PostgreSQL suites; no complete PostgreSQL certification is claimed or full suite replayed.
- [x] Provision only the operator in the new database; all public actors used normal UI signup. Chromium and Firefox each completed **29 saved profiles for 28 planned actors**, including the independent operator profile.
- [x] Local FE/API/image health and real AI outbox/media processing work. Corrected the owned preview media prefix; actual public image HTTP 200.
- [ ] Affected business execution is in progress: the initial dependency attempt was interrupted (130) and preserved; corrected dependency run reuses its created event. No full browser pass is claimed.
- [ ] Record actual screenshots, exact DB/image/count receipts, failures and failed-only reruns.

Private attempts/build/profile evidence: `/private/tmp/tfp-web-human-batch-20261203-8lfxes97`. Existing 3000/4000 and 3144/4144 services/data are preserved. No UAT run/reset/deployment or production action occurred.

**Completed affected runtime selection:** legal/support/internal navigation and actual error-page recovery passed **3/3** in Chromium, Firefox and mobile Chromium, zero retries/skips. Source-specific raw reports: `/private/tmp/tfp-web-human-batch-20261203-8lfxes97/legal-affected-browsers`. Other business flows remain pending; these passes will not be replayed.

**Member-route selection:** original three leaves passed; Firefox permission check failed on an actual upstream session timeout/HTTP503. Two mobile leaves were not run after stop-on-failure. Original evidence retained; the one failed-only Firefox rerun **passed (1/1)** with the saved session and unchanged assertions; only the two originally unrun mobile leaves are now executing. No denial assertion, timeout, permission or 503 diagnostic has been relaxed.

**Member-route closure:** the two pending mobile leaves passed (2/2). Together with the retained original three passes and the failed-only Firefox pass, both selected member-route declarations now have passing evidence in all three browsers. The original Firefox503 remains a failed attempt. No completed leaf was replayed.


### Continued implementation and focused execution — 3 December

- [x] Finish the prerequisite leaf through real UI: **46 listings** (21 opportunities,
  21 contests, four events), 21 applications and 21 entries, normal moderation,
  exact persistence and media checks. Corrected attempt: **1 passed, exit 0**.
  Reuse these records; do not replay this long prerequisite or reset its DB.
- [x] Preserve original dirty source in the private `original-harness-source`
  archive. All seven original run contexts verify against unchanged input hashes,
  registry hashes and harness revision. Original failures remain immutable.
- [x] Consolidate 40 actor consumers into the existing fixture; share visible MFA
  completion. All original lifecycle declarations remain present. Types, affected
  lint and the unchanged strict-human guard pass.
- [x] Fix confirmed provider-neutral location ranking (Mumbai before unrelated
  Mukhai while preserving proximity among matches) and non-Latin query handling.
  Unit regressions pass; browser recovery proof remains pending.
- [x] Build the isolated app candidate and restart only owned3158/4158 services;
  health200. Original3000/4000/3144/4144, DB, storage and real sessions preserved.
- [x] Remove duplicated tracing after both initial candidate attempts failed before
  business actions: Playwright already owns tracing on persistent contexts. The
  failed attempts remain retained; no guard/assertion was weakened.
- [ ] Finish the current location3-leaf and readiness12-leaf local selections;
  saved sessions only. Then continue affected messaging/submission/reaction/locale
  journeys. No full suite, UAT run, deployment or DB reset.
- [ ] Complete final evidence review and commit/push validated main changes.

Runtime app is private candidate `a7dc2f84f`; current harness is `27c55a07a`.
These are distinct source identities. Earlier passing leaves retain application
`ec3132972`; they do not certify the new candidate. Main changes are integrated
but uncommitted. Review preview: http://localhost:3158/en-in.


**Focused readiness result:** harness27c55a07a/appa7dc2f84f completed **16/16**
selected leaves:12report/counter/pagination/discovery,3manual-location and1pending
mobile-locale. Zero retries/skips. All three frozen contexts verify against the
preserved `validated-harness-27c55` source snapshot. The submission-image follow-up
has types/lint/guard proof and will be tested separately; these16passes are not
claimed as a full new-source certificate.


**Submission/lifecycle follow-up:** the first Chromium contest attempt selected and
persisted reactions/winner but failed on an unsupported post-winner edit. The
existing domain marks winner selection as completion and returns409for further
edits. The test now checks that supported completed state, without relaxing the
policy. A second attempt hit the unchanged60sread-only checkpoint source deadline
under concurrent browser load; it remains failed, not passed. Subsequent full
source/context verification took1128ms/307ms. Remaining runs are serialized;
source hashes and deadlines remain enforced. The Firefox fee validation/320–768px
geometry leaf passed; mobile was interrupted during cancellation, not certified.
Shared actor fixtures now also own the two-party message and locale consumers;
paired cross-actor evidence uses one canonical action identity. No case deleted.


**Winner-panel correction:** the serial attempt passed its source/DB checkpoints
and reached the independent guest readback, then failed clicking a hidden winner
card from About. Winner cards are in the real **Prizes** panel. A shared visible
winner helper now clicks that tab, asserts its selected state and the visible
winner before reading/clicking the card; completion and replacement consumers
reuse it. Four duplicate UTC timeline formatters also use the canonical regional
formatter. Final affected types/lint/guard pass. The original failed harness0938
is preserved and its frozen context verifies. A new serial3-browser main-contest
selection is running from harness39e936a63; do not count it passed until terminal.


**Main contest closure:** `contest-winner-panel-browsers` completed **3/3 passed**
(Chromium, Firefox, mobile Chromium), zero retries/skips, app `a7dc2f84f` and harness
`39e936a63`. Its full frozen context verifies in `validated-harness-39e936`.
Reactions, winner identity, visible Prizes navigation, completed guest retrieval
and the permalink passed. Do not replay this completed selection. The next
`lifecycle-remaining-chromium` selection contains17other declarations, using saved
sessions. Notification preference states now also have exact read-only DB checks;
external delivered-email proof remains deferred. No main commit/push yet.


**Session cleanup fix:** Chromium self/single-vote and directory reaction leaves
passed, then winner management failed because shared entity cleanup still logged
out the retained admin profile. The canonical context owner now distinguishes
persistent actor contexts from ordinary temporary contexts; cleanup retains the
former and still logs out the latter. Intentional logout remains unchanged.
Both engine profile contracts pass. An explicit normal local auth/MFA preflight
and two affected declarations are running in `cleanup-session-repair-chromium`.
The prior two passes/failure/14not-run and frozen source are preserved. No automatic
business reauthentication, DB reset or deployment was introduced.


**MFA SSOT fix:** the first repair preflight stopped before business tests because
the launcher generated a random secret different from the local provisioned
operator's canonical fixture. That duplicate default is removed. Provisioning and
visible MFA now share the existing resolver; missing remote bindings fail closed.
Three guard contracts, types/lint/bash syntax and strict-human policy pass. The
fresh normal preflight and affected cleanup/winner checks are running in
`cleanup-session-mfa-repair-chromium`; no MFA check or business guard is bypassed.


**Retained-session regression closed:** `cleanup-session-mfa-repair-chromium`
completed **2/2 passed**, zero retries/skips, after its real29-profile auth/MFA
preflight. Changed directory cleanup retained authentication for the following
winner replacement/clear and non-admin permission case; no additional business
login occurred. `member-lifecycle-pending-chromium` now selects only the14untouched
Chromium declarations. Main contest3browser leaves and completed readiness leaves
are excluded; no full suite, reset or deployment.


**Gallery readiness correction:** Chromium fee validation and owner-photo passed.
Attendance/gallery gating then caught an actual placeholder pixel mismatch; trace
confirmed `/images/placeholders/media-unavailable.svg`, not the uploaded image.
The count-only wait is replaced with the existing shared gallery readiness owner,
which now rejects placeholder **displayed thumbnails and full-image targets**.
No pixel tolerance, moderation or deadline is relaxed. Types/lint/guard pass;
`gallery-member-pending-chromium` selects13affected/pending declarations, excluding
unchanged completed fee/contest checks. Original two passes/failure/11not-run remain
source-bound in `harness-ab01-partial` beside the passing cleanup regression.


**Message-history correction:** all five selected event leaves passed. History then
caught a raw-vs-rendered link mismatch in pre-existing system notices; seven leaves
remain not-run. The shared read-only checker now preserves full thread/unread
counts and verifies exact raw, ordered run-owned messages with sender/recipient
identity, while all historical UI pages are separately checked. Localized link
labels are never substituted for unknown raw stored URLs. A real PostgreSQL
regression passes, with negative count/ownership/wildcard checks; original failure
and frozen source retained. Event passes will not be replayed for this change.

### Bounded continuation — 3 December, afternoon IST

- [x] Corrected raw-versus-rendered historical message expectation through the shared read-only message contract; the new run-owned ordered message sequence still checks sender/read state and full thread/unread counts. The corrected Chromium history, two-way chat/preferences, block/unblock and opportunity application/workspace lifecycle all passed (four leaves).
- [x] Diagnosed the next exact DB failure: file-only workspace delivery stored an empty note, while absent optional notes must be null. Normalize once in the existing handler, retaining completed-upload authorization/private signing/evidence checks. Nine focused workspace handler tests passed.
- [x] Stop polling synchronous committed workspace postconditions for the asynchronous moderation deadline. These now fail immediately on a wrong exact value; real asynchronous media checks retain their existing polling.
- [x] Connect the legacy managed-local command to the existing actor planner and real UI session preflight. Private profiles/console receipts remain outside uploaded reports. Admission regression, QA types and affected lint pass; full reset-based launcher is deliberately NOT executed under this request.
- [ ] Rebuild only the affected candidate runtime and resume failed/pending declarations serially, excluding the four new passes. No DB reset, new business login or previously passing full-suite replay.

The original `messages-workspace-pending-chromium` remains **4 passed / 1 failed / 3 not run**. Its source is frozen in `harness-e227-partial`; corrected source must produce separate receipts. No full cross-browser certification or main push is claimed yet.

### Frozen final candidate — 3 December, afternoon IST

- [x] File-only workspace, selection-revocation and participant-gallery Chromium leaves passed after null normalization (**3 passed**); original Arabic helper failure remains.
- [x] Use canonical authentication copy in the shared logout/OTP helpers for English/Arabic rather than English regexes. Strict-human guard retained its dependency boundary; safe existing catalog reader reused.
- [x] Preserve the API's actual Retry-After on the returned web login redirect. Normal OTP forms honour that bounded cooldown once; no limiter, clock or authentication bypass.
- [x] Fix confirmed narrow detail-tab overlap in the shared token-based stylesheet; add visible-control geometry checks to evidence capture.
- [x] Strengthen final five-photo gallery evidence: wait for all normal renditions, compare each displayed image, and verify all original hashes/owners/approval/counts.
- [ ] Complete the bounded serial selections recorded in private `remaining-status.json`: two impacted Chromium leaves, 16 pending Firefox leaves, 17 pending mobile leaves, six rejection/privacy leaves. No replay of earlier unchanged passes.

Current compiled app/harness: **354d592d2**, FE3158/API4158. Full legacy reset-based launcher, UAT, broad admin, external delivered-email proof, social sign-in and deployment remain outside this execution.

### Focused browser progress — 3 December

- Final strengthened Chromium gallery + Arabic auth journey: **2 passed**, no retries/skips. Root inspected the actual 390px gallery screenshot: all five images rendered and tab labels/counter were readable.
- Pending Firefox selection: **16 passed**, no failures/retries/skips (23.9 minutes). Includes reactions/judging, event/gallery eligibility, message history/exchange/blocking, workspace notes/files/revocation, five exact gallery images and locale.
- Mobile selection is running serially; terminal totals are not yet known. Real all-reject/mixed privacy checks follow only after it succeeds. Completed unchanged cases are excluded.

The frozen browser source remains 354d592d2. Final review follow-ups for managed-local authentication admission and keeping the selected scrolling tab visible are held outside that frozen source, to be checked separately after this run. No DB reset or deployment.

## Final scoped outcome — 3 December 2026

- [x] Selected lifecycle/privacy declarations: **20 declarations × three browser projects = 60 distinct actual passing leaves** across preserved source-bound attempts. This is an evidence index, not one full current-source certificate.
- [x] Final recovery: Chromium **2/2**, Firefox **2/2**, mobile **3/3**, zero retries/skips. Mobile's earlier **16 passed /1 failed** remains intact; only its failed locale leaf was recovered.
- [x] Shared tab controller: **18 read-only combinations passed**, English/Arabic, three page types and three projects,320/390/1280 widths, direct query/reload/keyboard. Actual screenshots inspected.
- [x] Final32 actors /33 profiles per engine authenticated up front (six core plus necessary scenario authors). Existing core sessions retained; no implicit business OTP retry.
- [x] Content-based media intent identity survives checkout moves, reuses exact prior records, and rejects ambiguous/unconfirmed writes. No record deletion, reset or quota change.
- [x] Candidate API/Web build and Astro check passed (1499 files,0 errors,0 warnings); strict guard/types/affected lint/contracts passed at recorded scopes.
- [x] Original child failures and source snapshots retained. Task-private wrapper now propagates actual child failure and validates result counts; original stale outer status is explained by a separate observation receipt.

Review website: **http://localhost:3158/en-in** (API4158), compiled candidate6688247b9. Existing3000/4000/3144/4144 are preserved. No UAT or production deployment, DB reset, seed or external Resend consumption. Details and exact scope are in [the maintained implementation/results record](tfpphotographers/docs/operations/WEB_HUMAN_E2E_GAP_IMPLEMENTATION_2026_12_03.md).

Still outside completed certification: broader pending/hidden/deleted-profile privacy combinations, remaining contest/profile-specific admin enforcement, broad admin runtime, seven real delivered-email/quiet-hours proofs, older full-suite actor migration and full current-source/deployed-host/device certification. Keep these open rather than infer completion from selected passes.

Publication: product main `fdd45a90c` contains this batch. Root commit advances the gitlink and checklists; no deployment. The retained preview is the source-equivalent private compiled candidate6688247b9, with original receipts unchanged.

## End-user coverage audit follow-up — 3 December 2026

- [x] Inspect rendered public/member controls, strict-human spec bodies and shared helpers against product `fdd45a90c`; reconcile existing coverage rather than count route tags as proof.
- [x] Document the confirmed **27 coverage additions**, source owners, exact missing assertions and priorities in [the audit snapshot](tfpphotographers/docs/operations/WEB_END_USER_E2E_COVERAGE_AUDIT_2026_12_03.md).
- [x] Retain historical real-B2 UAT proof and distinguish it from the latest local-storage selected run. Seven delivered-email cases, broad admin execution and full current-source/host certification remain separate.
- [ ] Implement the confirmed additions through existing actor/action/persistence/evidence owners when requested, then run only affected local browser journeys and record actual results.

This follow-up changed documentation only. No application/test logic, database, stored image, retained evidence or running website was changed; no test suite, seed/reset or deployment ran. The canonical use-case ledger remains the executable status owner.

### Authorized27-item implementation and affected execution — 3 December 2026

- [x] Write the batch through existing actor/session/action/persistence owners; register22 added use-case contracts and preserve all original tests.
- [x] Complete first static/contract validation and candidate build; preserve original failed command attempts.
- [x] Verify all32 declared actors /33 profiles in both engines before business execution, **zero new OTPs**; keep existing quotas and normal permissions.
- [x] Preserve the local DB with a read-only dump; keep review Web3158/API4158 running, with no reset or deployment.
- [ ] Finish37 affected runtime tests ×three browser projects, collect all outcomes, fix confirmed causes and rerun only failed/impacted selections.
- [ ] Complete final assertion/negative-branch review and attach actual source-bound results to [the audit implementation checkpoint](tfpphotographers/docs/operations/WEB_END_USER_E2E_COVERAGE_AUDIT_2026_12_03.md#implementation-checkpoint--source-written-runtime-validation-active).

Status/evidence are private under `/private/tmp/tfp-human-27-20261203`. Registry counts and completed preflight are not a browser-flow completion claim. Original data/evidence, admin/email deferrals and production boundaries remain preserved.

#### Failed-flow correction checkpoint

- [x] Preserve the first Chromium result: **7 passed /30 failed /0 retries /0 skipped**. Firefox/mobile were not started against that failing source.
- [x] Correct the private monitor's mail classification in a separate observation:25 business notifications were not OTPs; actual OTP count stayed40. Preserve the original status rather than restamp it.
- [x] Fix actual shared detail-upload offline recovery so selected files survive and the user can retry after reconnecting. Two focused browser regressions passed, Chromium and Firefox.
- [x] Fix completion consumers to accept an exact committed upload replay after its ACK is lost or the final slot fills. Four real HTTP/PostgreSQL regressions passed, retaining wrong-key/account, second-entry and quota denial. Normal transactional commands remain the final policy owners.
- [x] Add a shared uploader-only rejected-gallery notice through the existing media query/repository and Web component. No private source keys or bytes enter public responses; guest and unrelated-member counts remain zero.
- [x] Correct viewport, real boundary prerequisites, report surface, collapsed unblock disclosure, legal identity, retained rejected-row and before/after evidence assumptions. Bound the25-author browser resource footprint while retaining their real saved profiles.
- [x] Build and activate the corrected **local preview only**, on Web3158/API4158, retaining the original DB/storage/build and original evidence. No reset, migration, UAT or production deployment.
- [ ] Finish saved-session revalidation against the corrected preview before business checks. New OTP requests remain disabled.
- [ ] Run only failed/impacted Chromium leaves and previously unrun affected Firefox/mobile leaves; retain each original failure and its separate recovery result.
- [ ] Reconcile all27 audit groups against actual browser/DB/media receipts. Actual device geolocation remains unproven without a usable OS/browser position; do not inject coordinates or call preserved manual data a successful detection.

Upload fault reruns use the explicitly named `consumer-repair-01` experiment. Original uncertain/committed uploads and records are retained and reconciled; they are never silently treated as absent. A new contest fault fixture is necessary to re-exercise completion after the original one-attempt submission committed. Other ordinary catalog journeys reuse their exact journaled records.

#### Low-battery checkpoint — 3 December, 20:53 IST

- [x] Revalidate all33 profiles per engine, zero new OTPs; Web3158/API4158 both returned200 after the controlled stop.
- [x] Preserve corrected candidate `74204103c8a31847c66e294863af0ac9b3785f83` and its failed-only Chromium attempt: **5 passed /13 recorded failures /12 not run**, zero retries. The final fault case was interrupted by the low-battery stop; its diagnostic failure is retained, not a completed business-flow verdict.
- [x] Gracefully stop only owned Playwright at3% battery before a forced sleep. Original/current reports, journal, saved profiles and a second **read-only13.8MB DB dump** are preserved. No FE/BE shutdown, DB reset or deployment.
- [x] Correct additional confirmed source issues: retain terminal avatar/cover rejection feedback; observe gallery bytes before navigation; select Image report surface; respect activity-bell/message-group count ownership; wait for all25 entries to publish; resume existing201-message history and removed-role preferences correctly; resolve relative upload URLs before exact transfer-count comparison.
- [x] Add a shared read-only proof that every historical public rendition object is retired before testing a copied URL from a fresh ordinary visitor. Previously cached public bytes are not treated as an origin-protection failure. The new negative retirement contract and rejected-replacement badge regression each passed once.
- [ ] Validate the latest uncommitted follow-up source after power is connected, freeze/build it separately, reconcile partial upload actions, and rerun only failed/interrupted/pending or newly affected leaves. **Firefox/mobile business runs remain pending.**
- [ ] Finish the27-group result reconciliation and commit/push only after appropriate validation. No completion or full-browser certification is claimed.

At the final host observation the Mac was at2% on battery. Detailed handoff: `/private/tmp/tfp-human-27-20261203/current-checkpoint.md`; exact terminal observation and source snapshot are beside it. Original contexts are immutable. A10 genuine device-location proof remains separate and must never use injected coordinates.

#### Power restored and resume candidate — 3 December, 21:10 IST

- [x] Confirm AC power and charging from the operating system after the operator connected power.
- [x] Finish follow-up QA type/lint/strict-human checks and Web typecheck:488files,0errors,0warnings (29hints). Canonical optional journal readback now has a passing negative regression; absent, uncertain and unverified actions remain distinct.
- [x] Freeze/build private candidate `2a241f0b8f8ea5526b9909c69dd26d39380c79f1` and update only the owned local preview, retaining the same DB/storage and prior builds.
- [x] Reconcile all six interrupted media intents with exact read-only DB/private-byte/ownership checks. Verify four fault actions from preserved browser traces (one presign, one transfer, one or two completion requests) and final successful UI navigation, then record their verified readbacks through the canonical journal owner. Retain the pre-reconciliation journal and original failures. **Zero business writes; these are recovery receipts, not four new test passes.**
- [x] Strengthen rejected profile-media coverage with real approved controls and independent decoded-image checks before and after each rejected replacement.
- [ ] Complete upfront saved-profile checks in both engines, then25failed/pending Chromium and previously unrun affected Firefox/mobile leaves. No repeated login, DB reset or deployment.
- [ ] Finish actual browser evidence reconciliation and final review; retain genuine device-location/admin/email/host limitations separately.

#### Failed-only continuation — 3 December, 21:40 IST

Local application `2a241f0b8f8ea5526b9909c69dd26d39380c79f1` completed its25-leaf Chromium continuation: **16 passed /9 failed /0 retries /0 skipped**, zero new OTPs. The original five successful leaves and genuine-device-location blocker were not replayed. Passing transport cases cover offline/lost-acknowledgement recovery for avatar, cover, portfolio, event gallery, opportunity gallery and workspace attachments, including exact private bytes, one linked business record and normal processing. Portfolio revocation, the notification drawer, public phase/pagination membership and25 distinct contest authors with exact delivered image lineage passed. These are selected local results, not a full-source or deployed-host certificate.

The nine failed leaves are corrected as a coordinated batch before another browser starts:

- Gallery capacity: assert the exact numeric limit in the actual stale-form rejection message. Opportunity forms do not promise a static limit label; exact20/5 saved counts and zero extra writes remain required.
- Multi-image report cancellation: the bounded canonical read-only contract permits zero or exactly the declared previous two rows; partial/extra rows still fail. Its new negative regression passed.
- Rejected profile media: inspect actual delivered hidden-image responses as well as displayed images. Hidden controls are not scrolled. A new regression fails on a matching hidden image and unavailable bytes, and passes a different approved control. Its first diagnostic-message expectation failed and its correction passed; retain both outputs.
- Quick Request: preserve an old Details-surface message report and exercise Text reporting against a distinct real incoming consent message. Restore the current block state through the shared visible UI driver rather than repeat a missing Block button. Preserve exact201-message boundary coverage on fresh runs and exact additional journaled messages on resume.
- Four upload readbacks: the prior eval command returned zero without executing the intended journal completion. The earlier trace/DB reconciliation was valid, but its journal-update claim was premature. An explicit file executable now calls the canonical journal owner and independently reads back all four completions from disk. The original inaccurate status, failure traces and pre-update journal remain preserved alongside `upload-action-reconciliation-correction.json`. **No business mutation or duplicate upload occurred during reconciliation.**

QA types, affected lint and the strict-human guard passed after these changes; source inventory remains38specs/127features/237cases. New frozen harness `ab3c3200a55bab636158c997a8164d609676b097` changes only tests/QA support, with application source verified unchanged. The same Web3158/API4158 runtime stays running. The next selection is exactly9failed Chromium leaves, then previously unrun37affected Firefox and37mobile Chromium leaves. Successful transport cases are excluded from the Chromium rerun using their full parameterized titles. Existing saved-profile admissions are reused; ordinary per-actor UI session checks still fail closed on expiry.

- [x] Complete all confirmed source corrections before this continuation.
- [x] Validate bounded negative checks and freeze the separate harness; preserve source/application identities.
- [ ] Finish the9failed Chromium checks and affected Firefox/mobile runs; investigate actual failures before the next engine.
- [ ] Reconcile all27groups, inspect final responsive evidence and review the final diff.
- [ ] Commit/push after appropriate validation; retain genuine device-location, real-email, broad-admin and host limitations.

Current private status: `/private/tmp/tfp-human-27-20261203/resume-v3-affected-status.json`. No reset, seed, migration, UAT run, deployment, credential change or policy bypass.

### Six-check frontier — 3 December, 21:48 IST

Harness `ab3c3200a55bab636158c997a8164d609676b097` completed its9-leaf Chromium selection: **3 passed /6 failed /0 retries /0 skipped**, zero new OTPs. Gallery20/5 limits and zero extra writes, exact multi-image report cancellation/selection/duplicate identity, and Quick Request matching exclusions/restoration passed. Six leaves remain: the rejected portfolio projection, Quick Request blocked/lifecycle continuation, and four saved upload readbacks.

Confirmed corrections retain the actual policies:

- Wait for the owned portfolio row's normal `REJECTED` workflow projection before reading its SSR badge; asset completion alone is an earlier asynchronous checkpoint. The canonical reader gains only this allowlisted field and a focused owner/ID/state negative regression.
- A stale blocked Quick Request POST intentionally returns404 and removes its private form. Assert that exact HTTP/UI boundary and unchanged saved messages instead of expecting an inline error within a page the member can no longer access. Restore a block left by an interrupted run through the normal visible Unblock control before resuming history.
- Saved upload actions are explicitly labelled **UI/DB readback, with prior transport evidence retained**. No new fault or business write is claimed. Fresh actions still require exactly one offline POST failure or one completion reset with genuine recovery. Fixture expectations are fixed at setup from the exact actor/action journal state; planned/unverified actions fail closed. The new phase contract covers absent, completed, uncertain, wrong-actor and different-browser identities.

Both new focused contracts passed. A contract-test literal widened `reportedSurface` to string; the initial combined shell status masked its TypeScript failure. The original log remains. The literal was corrected, and a separate standalone TypeScript command then passed with an empty log. Affected lint and strict-human guard passed. Earlier blanket type-pass wording must be read with this correction; no failed log was restamped.

- [x] Finish all six-frontier source corrections before rerunning.
- [x] Verify the focused contracts, standalone types, lint and strict-human policy.
- [ ] Freeze the separate test-only harness and run exactly the six remaining Chromium checks, then affected Firefox/mobile checks.
- [ ] Reconcile final responsive/media/DB evidence, update remaining blockers, and review/commit after validation.

Live application remains `2a241f0b8f8ea5526b9909c69dd26d39380c79f1`; no application rebuild activation, DB reset or deployment occurs for these test-only corrections.

### Final Chromium lifecycle continuation — 3 December

Harness `7a39adea09e2b9dd2d3bd7f1aa4f0e763c86b133` completed **5 passed /1 failed /0 retries /0 skipped**. Rejected avatar/cover/portfolio controls, private originals/public exclusion and four reconciled upload readbacks passed. The only remaining Chromium failure was initial reply retrieval after the real history grew beyond200 messages: the reply is now correctly on an older page. The shared Quick Request driver now follows actual Previous links and verifies the exact received text without API reads or response substitution. Fresh runs still verify the201-message boundary; resumed runs verify the exact additional journaled messages.

Standalone QA types and affected lint passed after that correction. Frozen harness `581f13f716308e58637176cc51abd7fb6ad4d5c7` has only test/QA/documentation changes; the live app remains `2a241f0b8f8ea5526b9909c69dd26d39380c79f1`. The new selection is **one failed Chromium lifecycle check**, followed by the previously unrun affected Firefox/mobile selections. No successful Chromium case is replayed.

- [x] Verify the full rejected-media/control flow and all four saved upload readbacks.
- [x] Reuse a shared visible-history driver for exact earlier-message retrieval.
- [ ] Finish the final Chromium lifecycle continuation and affected Firefox/mobile results.
- [ ] Complete final evidence/diff review and publication after validation; external location/email/admin/host boundaries remain separate.

Current private status: `/private/tmp/tfp-human-27-20261203/resume-v5-affected-status.json`. The canonical registry retains all215original cases and adds22contracts (237total); **zero original cases were removed**.

### Sensitive-action recovery implementation — 3 December

The remaining Chromium lifecycle reached venue sharing and exposed a real application usability gap. `requireRecentAuth` correctly enforces the shared ten-minute maximum, but the Web login page redirected already-authenticated members away, so they could not satisfy the required confirmation without logging out. The failed flow left its existing request **MATCHED with no shared venue**; no permission or recency rule was changed.

The corrected app uses the same login/OTP controller, service, binding cookie, form component and saved actor context. An explicit authenticated `reauth=1` mode binds the request recipient server-side to the current account, renders its email read-only, refuses a verified different account, and retains the flag through invalid-code/cooldown retries. It provides a visible Verify and continue link only for the structured `RECENT_AUTH_REQUIRED` response. The venue is re-entered after verification; it is never placed in the redirect URL or browser storage. Existing OAuth defaults, recent-auth limits and backend authorization remain unchanged.

Ordinary journeys still reuse the upfront saved sessions. A security-sensitive operation can require a further real OTP even when its session is valid. The human driver follows the visible link and uses the existing recipient/time/byte-bound local TEST capture and normal invalid-then-valid code checks without clearing cookies, logging out, injecting tokens or changing timestamps. Approved same-account sensitive confirmations are recorded separately from ordinary login requests; unexpected login OTPs remain a run failure. This local proof does not un-defer external Gmail/Resend delivery, the seven delivered-email registry cases or broad admin testing.

The advanced original request is reused. Its already-completed selection is verified by exact owner/selected-member/state readback. If its former selection form is no longer available, one distinctly named private safety control is created through normal forms solely to prove the pending stale-selection denial after completion. It preserves the original chat/request and creates no duplicate public event, contest or opportunity.

- [x] Implement the same-account sensitive verification path through existing auth owners.
- [x] Retain the ten-minute backend guard and fixed actor/profile owners.
- [x] Pass11focused Web methods, then the previously failed OTP-boundary suite's3methods after fixing the canonical locale reader's working-directory dependency. Original failure output remains.
- [x] Pass standalone QA types/lint/strict-human guard and corrected Web493-file check (0errors,0warnings,29hints). The initial nullable-ID type mismatch and its corrected result remain separate.
- [x] Build/freeze application and harness `85bce16f7081ec4909c5038fab07d769ccfa2e2e`; update only the owned local Web3158/API4158 preview, retaining the same DB/storage and all earlier builds/reports.
- [ ] Finish saved-only preflight and the final Chromium lifecycle, followed by affected Firefox/mobile checks.
- [ ] Reconcile actual results and remaining external blockers, review the final diff and publish only after validation.

Current runtime ownership: `/private/tmp/tfp-human-27-20261203/resume-v6-processes.json`; authentication state: `resume-v6-authentication-status.json`; upcoming business status: `resume-v6-affected-status.json`. No DB reset, seed, schema migration, UAT run, production deployment, provider purchase, key change or moderation override.

### Chromium lifecycle passed; Firefox active — 3 December

Application and harness `0216ffd3b0e07895684cdfa302cc5b539df84f6b` completed the final pending Chromium lifecycle check: **1passed /0failed /0retries /0skipped**,2.2minutes. It verified the retained two-creator conversation and exact history, reporting/duplicate identity, block/unblock/zero denied messages, consented private venue and unauthorized exclusion, completion, reciprocal exact reviews/duplicate denial, all stale actions, and archived UI retrieval from My Requests. The main request and its already-shared venue were reused. A distinct private safety control exercised stale forms that cannot be recreated on an advanced request; no duplicate public listing or seeded business record was introduced.

Actual fixes discovered by this continuation include a single layout-owned main landmark across the three Quick Request pages and readable authorized chat history after completion, with the compose form still controlled by the existing send permission. Existing API membership/block/lifecycle checks remain authoritative. All UI state branches have exact read-only DB postconditions; unavailable stale forms use the real dedicated safety journey rather than silently omit a check.

The completed continuation recorded **one required same-account sensitive confirmation, zero ordinary login OTPs**, preserving the saved context and normal ten-minute rule. The previous separate sensitive confirmation and all original failures remain retained; these are local TEST delivery proofs, not external email certification. The intermediate collection-only failure ran zero UI tests; its ESM/CommonJS helper change was reverted, and both workspace and frozen collection were subsequently verified. The OTP admission unit isolates its unused translator dependency. New snapshot preparation also restores reverted edits from prior pin manifests and flattens only the new clone's Git alternate graph, leaving all older evidence unchanged.

- [x] Close every remaining selected Chromium business-flow failure at its actual source/attempt scope; retain earlier passes and failures.
- [x] Pass final lifecycle plus exact DB/media/privacy readback on the current app.
- [x] Keep all215original registry cases and add22contracts (237total), no deleted case.
- [ ] Finish37affected Firefox checks (**running**) and37mobile Chromium checks (**pending**).
- [ ] Review new failures before advancing to the next browser; rerun failed/impacted selections only.
- [ ] Reconcile final evidence, inspect responsive results, review the final diff and commit/push after validation.

Chromium's genuine-device-location prerequisite remains unproven and was not replayed unchanged. The selected historical receipts do not form a whole-app/full-current-source certificate. Broad admin, real delivered-email, provider/host commissioning and operator-input boundaries remain separate.

Current status: `/private/tmp/tfp-human-27-20261203/resume-v9-affected-status.json`; current review site: `http://localhost:3158/en-in`, API4158, owned upstream3163. All DB/storage/evidence remain preserved. No reset, UAT/prod deployment, credential rotation, purchase or permission bypass.
