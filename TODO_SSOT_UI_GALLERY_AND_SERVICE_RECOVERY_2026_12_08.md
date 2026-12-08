# 📋 TFP — shared UI, gallery navigation and service recovery TODO

## Current verification

All worktree branches are merged into local mains. Product`ea309cde6` repairs all three shared nonowner403-copy failures and four similar generic deletion assertions using one locale-aware error-card check; HTTP403/404, absent controls/forms and exact persisted-state proof remain. See the [RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#shared-error-card-consumer-regression--9-december-2026). Old run is truthfully18passed/3failed/1interrupted/145unrun; its evidence is retained. Corrected fresh167-case Chromium ordinary is active under controller99684 on`ea309cde6`; baseline1admin/0business/media passes and other browser counts are unchanged. Canonical status:`/private/tmp/tfp-chromium-403-repair-20261209-xnoxb67g/status.json`. Initial startup/authentication is not a passing journey. The same-chat job checks every30minutes and safely repairs/resets/restarts only this verified local scope on actual failure. Other browsers/UAT remain separate; no new human cases or listing-image implementation. Earlier batch checkboxes are historical, and scoped checks are not a human-suite pass.

**Date:** 8 December 2026 (IST)  
**Status:** Analysis backlog with implementation progressing in isolated worktrees; final human/host acceptance remains pending.  
**Scope:** Web-wide consistency, affected shared/native contracts, moderation/image-processing resilience and provider-portable verification.

**Current operator decision:** the worktree branches are merged into local main.
Use the existing runtime, DBs, storage and actor sessions after the confirmed stop;
do not provision a separate E2E runtime or reset/seed data. Fix existing cases only;
new E2E use cases and listing-image changes remain deferred. For uncovered page
states, use manual checks. The active source/stop/actual-results owner is the top
of `web-readiness-checklist.md`; the older analysis/checklist below is historical
until reconciled with the implementation record.

**Implementation record:** [Committed changes, existing owners, actual validation and remaining acceptance](/Users/hexa/.codex/worktrees/ssot-ui-recovery-20261208/tfpphotographers/docs/operations/SSOT_UI_RECOVERY_IMPLEMENTATION_2026_12_08.md). Product implementation includes `b27f4627f`; AI/image-service recovery test branches end at `55b26ee` / `4158280`. These changes are not merged into the independent E2E source. Checkboxes below retain their original acceptance scope rather than claiming every state or the full changed-source human matrix has passed.

## 1. Review boundary and decisions

This consolidates the operator's gallery, sign-in, empty/error state, social-icon, upload/download, role-discovery, participation-count and service-recovery requests. It incorporates the later navigation requirements and supersedes the earlier suggestion to make automatic infinite scrolling the default.

- **Reuse existing owners.** Extend components, configuration, provider ports, outbox and image-job processing where evidence demonstrates a gap. Do not introduce another gallery framework, queue backend, provider abstraction, session framework or status registry.
- **Keep numbered gallery pages and lazy-load images.** Improve first/last navigation. Load more remains a possible later enhancement, not a prerequisite.
- **Center standalone gallery sign-in cards:** icon, heading, supporting text, then a centered Sign In action on its own row. Text may wrap naturally; “third line” means a content row rather than a fixed physical line.
- **Use X instead of the Twitter bird**, with consistent brand presentation for all supported social services.
- **Reuse error presentation while retaining HTTP semantics.** Redirects such as 302 do not become error pages.
- **Save asynchronous work durably and recover safely.** Pending work must survive dependency downtime; terminal failed jobs require an explicit supported recovery path.
- **Business E2E journeys should remain provider-independent**, while adapter behavior, moderation quality and actual target operation require separate validation.

### Protect the running E2E

- [ ] Leave the current frozen application source, controller, processes, actor profiles, journals, DBs, storage and original receipts unchanged.
- [ ] Do not stop dependencies, inject faults, restart jobs, reset/seed data or replay passing suites during this documentation task.
- [ ] Schedule implementation validation separately after coordination with the current run owner; do not infer permission to change an active run from this backlog.
- [ ] Use isolated owned runtimes for future disruption tests. No UAT/production outage injection or deployment is authorized here.
- [ ] Preserve normal authentication, permissions, moderation v2 policy, exact DB/media checks and source attribution.
- [ ] Do not create automatic DB/storage backups or a recurring monitor.

## 2. Evidence and confidence

**Confirmed** means inspected source or explicitly observed UI. **Proposed** means a design recommendation. **Pending verification** is a task, not a reported defect or passing result.

The replacement opportunity URL was opened as a guest and its sign-in card was visually inspected: heading centered, description at the left and button at the far right. Its route was `/en-in/opportunities/lehenga-choli-bridal-beauty-collaboration-7b5ac8bc?tab=submissions`. The earlier opportunity and contest URLs returned Not Found when inspected. User screenshots are visual references, not proof of current DB contents or permission to mutate records.

The source review found shared gallery/state components and durable worker mechanisms. No service was stopped, backlog drained, provider switched or outage recovery proven live. Site-wide route inventory was inspected; every state of every page has **not** been audited.

Current-run context remains owned by [the readiness checklist](web-readiness-checklist.md) and [the collage/artifact RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md). This document is a backlog, not another execution-status ledger.

## 3. Gallery and picture viewer

### G01 — Reuse the gallery across applicable surfaces

**Analysis — already shared, not a wholesale duplication defect.** Opportunities, events, profiles and contest submissions use `ReusableGallery`. Domain-specific mapping of records into gallery items is legitimate. Contest submissions have separate overlay markup for voting/reactions, but share the underlying navigation controller with generic viewers.

**Existing SSOT owners:**

- [ReusableGallery](tfpphotographers/apps/web/src/components/ReusableGallery.astro), [item types](tfpphotographers/apps/web/src/components/ReusableGallery.types.ts) and [image rendering](tfpphotographers/apps/web/src/components/ReusableGalleryImage.astro).
- [GalleryLightbox](tfpphotographers/apps/web/src/components/gallery/GalleryLightbox.astro), [DetailSplitHero](tfpphotographers/apps/web/src/components/detail/DetailSplitHero.astro).
- [ContestSubmissionsGallery](tfpphotographers/apps/web/src/components/detail/ContestSubmissionsGallery.astro), [ContestSubmissionLightbox](tfpphotographers/apps/web/src/components/detail/ContestSubmissionLightbox.astro).
- `createHashLinkedGallery` and generic viewer initialization in [ui-core.ts](tfpphotographers/apps/web/src/scripts/client/ui-core.ts); contest-specific interactions in [contest-detail.ts](tfpphotographers/apps/web/src/scripts/client/contest-detail.ts).

**TODO / acceptance:**

- [ ] Inventory remaining picture collections, including hero/reference images and profile entries, and distinguish a gallery from static card media or a file-download list.
- [ ] Replace confirmed duplicate gallery rendering/controls with existing owners; retain legitimate differences in permissions, moderation, voting and report scope.
- [ ] Share image controls and behavior between generic and contest viewers without moving contest business logic into the generic component.
- [ ] Verify loading, broken-image, empty, permission and approved-content states.

**E2E:** Representative opportunity/event/contest/profile consumers; image identity and bytes, report target, hash handling, Escape, focus trap and opener-focus restoration. Reuse existing gallery action helpers.

### G02 — Zoom, fit and boundary navigation

**Analysis — shared behavior change required.** Inspected overlay markup lacks shared zoom controls. The controller currently normalizes indexes with modulo arithmetic, intentionally wrapping from last to first. Changing button appearance alone would leave keyboard/controller behavior inconsistent.

**Owners:** `GalleryLightbox`, `ContestSubmissionLightbox`, `ui-core.ts`, existing icons and gallery styles.

- [ ] Add Zoom in, Zoom out and Reset/Fit using existing controls and tokens.
- [ ] Define bounded zoom and image containment/panning behavior; do not hijack browser page zoom.
- [ ] Reset image zoom/position when changing items or reopening the viewer.
- [ ] Disable Previous at the first available item and Next at the last; disable both for a single item. Apply the same boundary rule to keyboard and touch actions.
- [ ] Define whether adjacent-page navigation is supported. If added, load the next permitted batch before advancing, show loading/error feedback and keep the current image on failure. Never imply the end of the entire collection merely because only one page is loaded.

**E2E:** First/middle/last/single item, click and keyboard boundaries, zoom limits/reset, narrow viewport containment, failed adjacent fetch and focus restoration. Desktop emulation is not physical-device proof.

### G03 — Pagination, lazy image loading and navigating 20 pages

**Analysis — revise the earlier infinite-scroll proposal.** Existing gallery pagination and backend page sizing are shared. `Pagination` currently displays a sliding window of up to five numbers; it does not expose the last page from page 1. Loading images near the viewport is distinct from fetching another page of records.

**Owners:** [Pagination](tfpphotographers/apps/web/src/components/Pagination.astro), [PublicGalleryPagination](tfpphotographers/apps/web/src/components/gallery/PublicGalleryPagination.astro), [URL helper](tfpphotographers/apps/web/src/utils/gallery-pagination.ts), [shared page contract](tfpphotographers/packages/shared/src/gallery-pagination.ts).

- [ ] Keep bounded server-backed pages and lazy image loading; preserve existing limits and permission filtering.
- [ ] Add first/last page numbers with ellipses and current-page semantics, for example `1 2 3 … 20`; make page 20 directly reachable without fetching pages 2–19.
- [ ] Show position/result count where authoritative totals exist. Avoid suggesting a total that is not available.
- [ ] Preserve `galleryPage`, active tab, supported filters and sorting in addressable URLs.
- [ ] Keep applicable sorting/filtering over the full collection, not just loaded items.
- [ ] Verify reserved image dimensions, loading/error feedback and usable keyboard navigation.
- [ ] Assess Load more only if a demonstrated browsing need warrants it. If adopted, retain paginated links, announce new content, provide retry/end state, avoid duplicates, preserve history and keep the footer reachable. Do not add virtualization without measured need.

**E2E:** Adapt existing [gallery-pagination.human.spec.ts](tfpphotographers/tests/e2e/human/gallery-pagination.human.spec.ts), [public-gallery-actions.ts](tfpphotographers/tests/e2e/human/support/public-gallery-actions.ts) and [human-pagination.ts](tfpphotographers/tests/e2e/human/support/human-pagination.ts). Preserve the existing 13-photo exact older-image/byte/focus proof. Add direct first-to-last navigation, invalid/empty page handling, sorting, reload and Back. Extend existing controlled browser tests for a simulated large page count rather than creating hundreds of business records solely to draw a paginator.

### G04 — Stable image sharing and bookmarks

**Analysis — page location is not identity.** New submissions can move an item between pages. The shared controller only resolves a hash against loaded triggers. Contest submissions already have an item detail route and a share URL helper that strips query/fragment state.

**Owners:** [contest-submission-ui.ts](tfpphotographers/apps/web/src/utils/contest-submission-ui.ts), [submission detail route](tfpphotographers/apps/web/src/pages/contests/[slug]/submissions/[submissionId].astro), gallery URL helper and `ui-core.ts`.

- [ ] Distinguish “Copy image link” from bookmarking a gallery page.
- [ ] Use stable public item identity for sharing; preserve the existing contest permalink owner. Never share capability-bearing/private storage URLs, actor sessions or incidental filters.
- [ ] Audit other gallery types for an existing item-addressing mechanism before proposing any route or contract extension.
- [ ] Resolve a permitted deep-linked item without sequentially loading preceding pages. Decide detail view versus overlay consistently per existing route capabilities.
- [ ] Restore gallery page, filters, scroll and focus when closing/returning. Give direct visitors a clear View gallery action.
- [ ] Handle deleted, revoked, private and moderation-pending items without exposing metadata. Retain login return intent where access is allowed after authentication.
- [ ] Verify native share, Copy link and social-share actions all use the same canonical URL. Review link-preview metadata separately because URL fragments are not server-side item resolution.

**E2E:** Fresh guest opens a later-page item link; logged-in return path; order changes; unavailable item; reload; Back/Forward; copy/share canonicalization; no sensitive query leakage. Genuine OS share-sheet verification remains a separate gate.

## 4. Shared sign-in, empty, loading and error states

### S01 — Centered gallery sign-in cards

**Analysis — shared composition with conflicting layout rules, confirmed visually.** `DetailMediaEmptyState` centers its content, while nested `AuthPrompt` starts text alignment and pushes the action right. This is a shared styling/composition issue, not evidence of a separate card implementation on every page.

**Owners:** [DetailMediaEmptyState](tfpphotographers/apps/web/src/components/detail/DetailMediaEmptyState.astro), [AuthPrompt](tfpphotographers/apps/web/src/components/AuthPrompt.astro), [auth-prompt.scss](tfpphotographers/apps/web/src/styles/components/auth-prompt.scss), [detail-empty-media-state.scss](tfpphotographers/apps/web/src/styles/components/detail-empty-media-state.scss).

- [ ] Use one small explicit stacked/centered presentation in the existing composition for standalone cards: icon → heading → description → action.
- [ ] Apply to opportunity/event/contest gallery prompts, both empty states and action tiles in populated galleries.
- [ ] Keep contextual copy and normal auth-return URLs. Avoid duplicate sign-in prompts for the same action.
- [ ] Audit other standalone prompts for the same mismatch; retain appropriate alignment for compact inline controls and forms.
- [ ] Preserve responsive wrapping and content-driven height; do not force descriptions to one physical line.

**E2E:** Guest/authenticated states, empty/populated galleries, desktop/mobile and long translated text; no overflow, action on its own row, centered alignment and correct return destination.

### S02 — Empty and loading states

**Analysis — empty-state reuse already exists.** Contest “No approved submissions yet” uses `DetailMediaEmptyState`. Remaining inconsistent inputs/styles need inspection. Loading is not the same as an empty collection or an error.

- [ ] Audit consumers for consistent icon, spacing, typography and contextual action.
- [ ] Keep pending moderation distinct from no records, no filter matches and denied access.
- [ ] Reuse existing loading/button feedback and error styles. Announce meaningful state changes accessibly without excessive repeated announcements.
- [ ] Avoid showing a second sign-in card or an empty-state flash while data is still loading.

**E2E:** Loading → success/empty/error; retry; filtered zero results; pending content; auth changes. Assert real transitions rather than screenshot presence alone.

### S03 — Error-page SSOT and HTTP semantics

**Analysis — partial reuse is already implemented.** [404.astro](tfpphotographers/apps/web/src/pages/404.astro) uses [ErrorCard](tfpphotographers/apps/web/src/components/ErrorCard.astro). [500.astro](tfpphotographers/apps/web/src/pages/500.astro) also uses it and selects 503 for certain errors, currently with generic copy. [Middleware](tfpphotographers/apps/web/src/middleware.ts) includes a plain-text cross-site-write 403. Inline form/reaction errors have several local presentations.

| Status/context | Required treatment |
| --- | --- |
| 400 / 422 | Contextual validation when recoverable in a form; shared page presentation for a genuinely invalid document request. |
| 401 | Existing authentication/session-expired flow with safe return intent, as appropriate to the endpoint. |
| 403 | Access denied; preserve privacy and rejection semantics. Never automatically replay a rejected write. |
| 404 / 410 | Not found/no longer available where the existing privacy and lifecycle contract permits that distinction. |
| 429 | Rate-limit feedback; honor validated server timing when supplied. |
| 500 | Unexpected application failure, safe retry/navigation and no internal details. |
| 502 / 503 / 504 | Appropriate dependency/unavailable/timeout messaging and safe recovery. Preserve Retry-After where applicable. |
| 301 / 302 / 303 / 307 / 308 | Redirects, not normal error pages; preserve Location and method semantics. |

- [ ] Trace errors through routes, SSR handlers, middleware, API contracts and proxy/host boundaries.
- [ ] Reuse `ErrorCard` and existing layout/catalog owners for document errors; add concise status-specific localized messages/actions where missing.
- [ ] Consolidate genuinely repeated inline feedback through existing semantic styles/components; do not force field errors into a full-page card.
- [ ] Preserve correct HTTP status, cache/no-store behavior, security headers and noindex policy. Never turn a failure into a successful 200 for presentation.
- [ ] Preserve JSON/API and asset response contracts. Render HTML only at the appropriate document boundary.
- [ ] Make host-generated fallbacks visually consistent where possible. An unavailable application cannot itself render its component; target-host verification is required.

**E2E/contracts:** Actual status/headers plus visible message/actions; auth return, safe retry, redirect destination/method, no data leakage and localized wrapping. Use isolated fault fixtures for 5xx. Do not break the active runtime to produce screenshots.

**Implemented follow-up:** Middleware outages and failed locale saves now reuse the actual `BaseLayout`/`SiteHeader`/`AppFooter` and `ErrorCard`; the alternate HTML shell and unused stylesheet are removed.500/502/503/504 retain their real status and original navigation context, with one GET recovery attempt and a plain-text transport fallback only if the shared document cannot render.32isolated real browser states plus a protected API-outage/session-preservation check pass; normal human error-page checks are updated. See Batch8 for evidence and remaining host/human boundaries.

## 5. Copy, icons, uploads and downloads

### U01 — Short contest reaction prompt

**Analysis:** Existing shared translation key `contests.login_to_react` contains the longer sentence.

- [ ] Change to “Please sign in to like, vote, and react.” through existing [catalogs](tfpphotographers/packages/i18n/src/catalogs/languages/en.json), following the repository translation workflow.
- [ ] Check overlay and standalone detail consumers; avoid copied page-local strings.

**E2E:** Update affected exact-copy assertions, preserve login return and action permissions.

### U02 — Colourful social icons and X throughout the site

**Analysis:** [shared/icons.ts](tfpphotographers/packages/shared/src/icons.ts) still contains `twitter`; [SubmissionShareLinks](tfpphotographers/apps/web/src/components/SubmissionShareLinks.astro) reuses Button/Icon but uses that bird. Its [stylesheet](tfpphotographers/apps/web/src/styles/components/submission-share-links.scss) currently supplies layout only. The social URL helper uses a legacy Twitter intent hostname; a legacy hostname alone does not prove a broken share action.

- [ ] Add the official X mark to the existing icon catalogue and update visible Twitter bird consumers, labels and tooltips.
- [ ] Audit all supported social brands across footer, shares, profiles and authentication surfaces; use existing tokens and Icon/Button owners for consistent brand colour, geometry and interaction states.
- [ ] Use appropriate contrast for X and other marks; keep labels and focus feedback. Do not recolour every functional/status icon arbitrarily or rely on colour alone.
- [ ] Verify share/account destinations separately from icon appearance; change endpoints only with supported behavior evidence.
- [ ] Review shared/native icon consumers and generated ports before changing catalogue names; retain compatibility only where it has real consumers.

**E2E:** No remaining visible bird for X; accessible labels, correct destinations, contrast/focus and consistent representative surfaces. Run affected shared/native icon contracts if exports change.

### U03 — Completed filter icon

**Confirmed owner:** [ListingFilterNav](tfpphotographers/apps/web/src/components/ListingFilterNav.astro) maps `COMPLETED` to `check` and independently renders a selection check.

- [ ] Choose an existing distinct completion/history-style symbol and change the shared mapping once.
- [ ] Verify every listing consumer; preserve menu radio state and selection tick.

**E2E:** Completed unselected versus selected, keyboard selection, correct filter URL/results and visible distinction.

### U04 — Accurate supported-format hints

**Analysis:** `upload.allowed_types_short` says PNG/JPG/WebP and is used by multiple submission forms. [contest-resource.ts](tfpphotographers/packages/shared/src/contest-resource.ts) separately permits PDF/JPEG/PNG/WebP/AVIF/TIFF/BMP reference resources. Default image MIME configuration is owned by [config-sections.ts](tfpphotographers/packages/config/src/config-sections.ts). Expanded reference support is not proof of expanded final-image acceptance.

- [ ] Trace picker → upload metadata validation → completion → moderation → rendition for each upload purpose.
- [ ] Derive picker/hint labels from that purpose's actual existing allowlist/configuration; retain the distinction between resources, final images and other private files.
- [ ] Check browser-preview limitations and helpful download-only treatment for supported non-preview formats.
- [ ] Do not expand validation merely to match a requested label or expose a second independently maintained format list.

**E2E/contracts:** Actual accepted/rejected formats, mismatched extension/MIME, preview/download behavior and accurate hints across consumers. Keep private-byte and moderation checks.

### U05 — Meaningful resource download filenames

**Analysis:** Contest pages pass display-oriented names such as Image 1 into download metadata. [resource-download.ts](tfpphotographers/apps/web/src/scripts/client/resource-download.ts) is the shared browser download owner. Image download URLs can resolve to a rendition, so the original extension may not match delivered bytes.

- [ ] Separate display labels from safe filenames, for example `contest-title-reference-01.webp`.
- [ ] Use trusted media metadata/actual delivered type for extension; sanitize title/path characters and bound length.
- [ ] Reuse existing resource/media helpers and download transport. Avoid decoding opaque storage keys as user-facing names.
- [ ] Check all reference/resource download consumers, authorization, CORS, failure feedback and object-URL cleanup.

**E2E:** Meaningful name, correct extension/MIME/bytes, multiple resources, non-Latin titles, download failure and protected access.

## 6. Role discovery and participation counts

### Deferred — intact listing-card image framing

**Operator decision:** Keep this in TODO; do not implement now. Only analysis was started. No listing-card image, sizing, layout, delivery or collage code was changed for this request.

**Requested future scope:** Contest, Event and Opportunity listing/search card media only. Preserve existing card/media dimensions and responsive aspect ratios, body, titles, descriptions, metadata, badges and footer actions. Detail pages must retain their current treatment. Put any eventual implementation and applicable tests in one dedicated revertible commit.

**Requested image treatment:** Fully intact uncropped foreground, including server/CDN delivery; a full-bleed copy behind it over the existing dark neutral base, blur1px, brightness55%, saturation100%, opacity100%, scale1.00. No vignette/scrim, inset padding, rim or soft-edge blend. Strong dark foreground shadow. Foreground corner radius must use the same existing design token as its card. Badges stay above both images; hover/reduced-motion and broken/missing-image fallback must remain correct.

**Existing owners:** [ListingCardMedia](tfpphotographers/apps/web/src/components/ListingCardMedia.astro), [OpportunityCard](tfpphotographers/apps/web/src/components/OpportunityCard.astro), [listing styles](tfpphotographers/apps/web/src/styles/pages/listings.scss), [search styles](tfpphotographers/apps/web/src/styles/pages/search.scss), [responsive image helper](tfpphotographers/apps/web/src/utils/image.ts), [delivery variants](tfpphotographers/packages/shared/src/image-delivery.ts), and the existing collage renderer/recipe owners.

**Analysis for later:** Current card/cardTall legacy transforms use cover and can crop before CSS receives bytes. Current generated renditions use inside fitting. Existing outer card ratios differ between desktop/mobile and opportunity image counts; a single fixed collage canvas ratio cannot equal all of them without changing layout. Keep outer geometry and shared detail artifacts unchanged, and use the full rendition's intrinsic dimensions for foreground containment. Review the existing delivery and collage owners before making a change; do not create a second crop/ratio policy.

**Future acceptance:** Portrait, square, wide landscape, collage and single mood-board media; missing/broken files; desktop/mobile and search. Compare before/after card, media, body, badge and action geometry, verify corner radius and exact image bounds/edge preservation, and update existing listing-media/layout/delivery tests. No runtime acceptance is claimed by this deferred note.

### D01 — “Looking for” in listing and detail

**Analysis:** [OpportunityCard](tfpphotographers/apps/web/src/components/OpportunityCard.astro) already uses `listing.looking_for`. [Opportunity detail](tfpphotographers/apps/web/src/pages/opportunities/[slug].astro) renders roles under Required roles in About; its hero lacks the equivalent compact summary. Events store creative-role selections, but their recruitment versus audience meaning must be traced before choosing copy.

- [ ] Reuse existing role IDs, localization and visibility rules for a compact hero summary, such as “Looking for: Models, Photographers +2”.
- [ ] Link the summary to the existing full role section; retain availability and application controls there.
- [ ] Align opportunity labels consistently. Check events and contests for role meaning: “Looking for” for recruitment, “For” where describing audience/eligibility is accurate.
- [ ] Keep hero density controlled using existing metadata/spacing owners; no parallel role taxonomy.

**E2E:** One/multiple/custom/long roles, link/focus behavior, unavailable roles, list/detail consistency and responsive wrapping. Test applicable event semantics after verification.

### D02 — Participation summaries with a shared threshold

**Analysis:** [EventCard](tfpphotographers/apps/web/src/components/EventCard.astro) already reads `rsvpStats.going/interested`, including zero; search-context presentation differs. Event detail has attendee counts. [ContestCard](tfpphotographers/apps/web/src/components/ContestCard.astro) does not show participant counts. Exact opportunity/contest aggregate ownership and privacy rules still need tracing.

- [ ] Define metrics before adding UI: distinct eligible applicants for opportunities, distinct participants for contests, Going and Interested separately for events.
- [ ] Do not label submission totals as people or sum overlapping RSVP categories incorrectly. Do not add RSVP totals with ambiguous meaning.
- [ ] Reuse existing query/DTO aggregate projections; add a field only if no authoritative projection exists. Avoid per-card count queries.
- [ ] Add one existing-config-owned presentation threshold, recommended `minimum = 10`, shown at counts **greater than or equal to 10**. This is a proposed product decision, not an existing setting.
- [ ] Share formatting/visibility across listing, search and detail. Keep operational counts visible where needed for an action, independently of promotional summaries.
- [ ] Start with exact localized counts; use “350+” only after defining an explicit rounding rule. Preserve permissions and non-public data boundaries.

**E2E/contracts:** Below/at/above threshold, zero/missing counts, distinct people versus multiple entries, RSVP status changes, withdrawn/ineligible records according to actual rules, list/detail consistency and cache refresh. Use small focused aggregate fixtures rather than hundreds of human submissions solely for counts.

## 7. Site-wide audit expansion

These are required checks, **not confirmed defects across all pages**. Use the route inventory and existing use-case ledger rather than creating another registry.

| Page family | Checks to reconcile |
| --- | --- |
| Home, search and listings | Shared cards, media, filters, icons, counts, loading/empty/error states, page navigation. |
| Opportunities, contests and events | Hero roles/counts, galleries, reference files, guest prompts, moderation states, share/download/report identity, owner/member permissions. |
| Profiles and portfolios | Viewer reuse, gallery navigation, upload prompts, empty states, shared icons and public/private distinctions. |
| Quick Requests, messages, notifications, referrals | Feedback reuse, permissions/auth prompts, loading/error recovery, action alignment and links. |
| Create/edit/onboarding/report/account forms | Purpose-specific hints, field errors, pending buttons, completion feedback and safe return intent. |
| Authentication | Shared error presentation, contextual prompts, redirects and session-expiry behavior. |
| Legal, region and system pages | Appropriate shared layouts, localized copy, status/redirect correctness and useful navigation. |
| Admin and QA tooling | Source reuse and presentation consistency; broad authenticated admin/recovery runtime checks remain explicit separate gates. |

- [ ] For every applicable family check guest/authenticated/owner/denied states, loading/empty/success/error, narrow/wide layouts, keyboard/focus, long translations, image delivery and console/network diagnostics.
- [ ] Center standalone cards consistently; retain readable start alignment for detailed content/forms where appropriate.
- [ ] Record each candidate with owner, actual consumer and evidence; close false positives where existing reuse already works.
- [ ] Do not call static import coverage, route inventory or one screenshot a complete site-wide runtime certificate.

## 8. Dependency outages and durable recovery

### R01 — Existing architecture and limits

**Owners:** [outbox-shared.ts](tfpphotographers/packages/database/src/adapters/outbox-shared.ts), [event adapter](tfpphotographers/apps/api/src/background/event-outbox.ts), [BackgroundJobRunner](tfpphotographers/apps/api/src/background/BackgroundJobRunner.ts), [AI worker service](tfp-ai-interface/src/tfp_ai_interface/worker_service.py), [AI worker repository](tfp-ai-interface/src/tfp_ai_interface/worker_repository.py), [image worker](tfp-collage-service/src/services/imageProcessingWorker.ts), [collage attachment](tfpphotographers/apps/api/src/modules/media/application/opportunity-collage.ts).

The system already uses PostgreSQL durable handoff, exclusive claims, retry scheduling and stale-claim/lease recovery. AI request/result events have exclusive consumers and are excluded from the generic dispatcher. The inspected [image-moderation handler](tfpphotographers/apps/api/src/modules/moderation/application/process-image-moderation-job.ts) retains pending/retry state for provider errors. Image jobs also have lease and source-version checks.

**Important limitation:** AI and image workers have bounded attempts and terminal FAILED states. Ordinary pending/retry claims do not automatically replay terminal failures. Stopping a worker leaves queued work waiting; a running worker repeatedly calling a failed dependency may exhaust retries. These are separate scenarios.

The intended availability boundary is: public approved content and independent app functions remain usable while asynchronous processing is delayed, subject to their own DB/storage dependencies. New unreviewed content must not become public. Actual endpoint/readiness coupling requires verification; this document does not assert the whole app remains available under every dependency failure.

### R02 — Outage/recovery scenario matrix

| Scenario | Required verification / proposed acceptance |
| --- | --- |
| Moderation worker stopped before submission | Business/pending state and request queued atomically; restart handles backlog without re-upload. |
| Worker running, inference endpoint down | Pending state retained; bounded backoff/cooldown; no false rejection/approval or tight retry loop. |
| Crash during inference | Expired claim recovers; late/duplicate result is safely fenced. External inference may repeat under at-least-once delivery; verify business idempotency and disclose cost implications. |
| Inference complete, result worker down | Durable result waits; recovery applies the existing result without unnecessary inference. |
| Moderation approved, collage worker down | Approval and required media jobs survive; publication follows existing readiness gates when processing resumes. |
| Both dependencies down; recovery order varies | Each stage survives independently; correct eventual result whether AI or image service starts first. |
| Application worker/API restarts | Durable work and state remain; startup/shutdown does not silently drop accepted work. |
| Long outage / retries exhausted | Failed jobs remain visible and recoverable through existing authorized tools; verify replay eligibility and exact outcomes. No infinite blind retries. |
| 429, timeout, disconnect, 5xx | Correct retry classification, supported Retry-After/cooldowns and bounded requests. |
| Bad credentials/configuration or invalid provider output | Actionable operator failure; no silent provider switch, bypass or approval. |
| Crash after image bytes written, before completion | Reconcile output safely; no duplicate/foreign manifest attachment or lost private originals. |
| User edits/deletes/revokes during processing | Stale output cannot publish or attach to a newer source revision; deletion/privacy rules remain authoritative. |
| Temporary storage failure / permanently missing source | Distinguish retryable availability from unusable input; retain evidence and suitable failure state. |
| Database unavailable | Do not acknowledge durable success when state/outbox cannot commit; recover cleanly when DB returns. |
| Backlog after recovery | Existing bounded concurrency drains work while measuring app responsiveness, oldest job age and failures. No unmeasured capacity claim. |
| Browser closes or user returns later | Persisted pending/completed state survives session/view changes; no dependence on an open tab. |
| Translation, notifications and other asynchronous consumers | Apply the same durability/retry/idempotency audit to their existing owners, respecting event-specific semantics. |

### R03 — Recovery operations and UI

- [ ] Trace the complete text/image moderation → application result → media materialization → publication path for every applicable content type, not only opportunity collages.
- [ ] Verify independent routes and existing approved assets remain usable during a processing outage; inspect health/readiness coupling and distinguish degraded processing from total application failure.
- [ ] Inspect existing [admin outbox routes](tfpphotographers/apps/api/src/modules/admin/admin-outbox-routes.ts) and [media jobs CLI](tfp-collage-service/src/cli/mediaJobs.ts) before proposing recovery tooling.
- [ ] Verify failed-job replay retains authorization, ownership, revision checks and private evidence. Define the operator procedure for terminal failures; a service restart alone is not sufficient proof.
- [ ] Review retryable dependency failures versus malformed/permanent jobs. If long outages cause unacceptable failure exhaustion, propose a small change in existing retry/defer owners, with bounded behavior and visibility. Do not assume every failure should retry forever.
- [ ] Reuse existing pending/error UI: distinguish queued, processing, delayed and operator-action-required states without exposing provider internals to users.
- [ ] Review existing monitoring for queue age/depth, terminal failures, worker heartbeat and recovery; no new recurring monitor or infrastructure is requested.

**Validation:** First inventory actual recovery tests; do not equate upload retry coverage with stopping a service. Extend isolated real DB/HTTP/worker tests for missing cases, then representative UI journeys. Verify durable rows, original bytes, leases, revisions and duplicate business effects. Restore only owned injected faults in finally/cleanup and record the real terminal outcome.

**Implemented follow-up:** In addition to actual PostgreSQL/HTTP retry and image/storage/fresh-worker recovery tests, the real AI worker CLI now has an opt-in process restart test. Gateway downtime leaves accepted durable requests untouched; a fresh process after recovery emits one result per request and retains private bytes. The process check passes on the separate owned TEST DB. A complete normally authenticated business journey with both services restarted in both orders, host backlog/capacity and provider-quality acceptance remain open; no active service was faulted for these checks.

## 9. Provider-portable E2E: in-house versus OpenRouter

**Analysis:** [AI settings](tfp-ai-interface/src/tfp_ai_interface/settings.py) supports configured image providers including in-house, OpenRouter and moderation-v2; provider errors are normalized through existing worker ports/adapters. The current active local selection was not independently verified for this document. Provider selection is not permission to change moderation policy or proof of equivalent classification quality.

**Existing owners:** [worker ports](tfp-ai-interface/src/tfp_ai_interface/worker_ports.py), [worker adapters](tfp-ai-interface/src/tfp_ai_interface/worker_adapters.py), [OpenRouter provider](tfp-ai-interface/src/tfp_ai_interface/provider.py), [human-runtime.ts](tfpphotographers/tests/e2e/human/support/human-runtime.ts), [provider boundary guide](tfpphotographers/docs/operations/PROVIDER_PORTS_AND_MODERATION_2026_12_02.md), [provider inventory](tfpphotographers/docs/operations/PROVIDER_AND_SERVICE_INVENTORY.md).

| Layer | Required approach |
| --- | --- |
| Business UI E2E | Same user journeys and domain assertions across providers; avoid branching page logic/tests on provider name. |
| Runtime configuration | Supply actual target bindings and legitimate timing budgets through existing environment owners. |
| Adapter contracts | Verify normalized result/error mapping, authentication, timeout, rate limit and invalid output for the selected provider. |
| Moderation quality | Execute approved/rejected/borderline corpus against the selected model/policy; investigate disagreements instead of weakening expectations. |
| Recovery | Verify durable processing across provider outage and recovery through the actual selected adapter. |
| Deployment acceptance | Real configured host/provider/storage/worker proof is separate from local passes; preserve explicit external gates. |

- [ ] Audit tests for provider-specific assumptions, forced outcomes, copied timing constants and unvalidated fallback behavior.
- [ ] Reuse `humanAsyncWorkflowTimeoutMs()` and existing environment selection; do not extend budgets just to turn a failure green.
- [ ] Retain normal end-to-end inference and policy for human journeys. Use controlled failures only in clearly identified isolated recovery tests.
- [ ] Validate model/version and quality separately when changing providers. Same interface does not guarantee same decisions, latency or cost.

**Answer to the operator:** business E2E should not need rewriting solely for an adapter switch when the contract is preserved. Configuration, provider contracts, quality corpus, outage checks and target execution still need validation. Inspect actual tests before claiming zero updates are necessary.

## 10. Affected-surface and compatibility map

| Area | Classification and boundary |
| --- | --- |
| Web components/styles/routes | Directly affected by UI work; audit direct and indirect consumers. |
| Shared icons, role/format/count helpers | Direct/potentially affected; review all generated and native consumers before changing exports. |
| i18n catalogues | Directly affected by copy/status/action labels; use existing generation/validation workflow. |
| API read DTOs/aggregates/item resolution | Potentially affected only if authoritative counts or item lookup are missing. Trace current owners first. |
| Persistence/migrations | No migration proposed now. Counts may be query projections; deep-link/recovery gaps must be established before any schema proposal. |
| Outbox/events/image jobs | Existing owners retained; recovery changes conditional on proven gaps, with producer/consumer compatibility review. |
| Mobile | Shared icon/contract changes potentially affect native; no native UI redesign implied. Real OS/device gates remain separate. |
| Provider/model/moderation policy | Reviewed boundary; no switch or policy change proposed by this document. |
| Storage/evidence/authentication | Retain ownership, private originals, exact checks, permission and recovery safeguards. |
| Tests/configuration | Affected helpers/specs and focused contracts; one owner per new presentation setting, no second ledger. |
| Deployment/host/proxy | No deployment authorized. Host-generated errors and actual provider availability need later target verification. |
| Compatibility/rollback | Prefer additive props/helpers and small commits. Revert source/config changes without resetting data; preserve share URLs and old-job compatibility. Schema rollback requires a separate plan if ever needed. |
| Repository boundaries | Product, AI interface and collage are separate repositories. This root document does not update their gitlinks or authorize unrequested push. |

## 11. Ordered implementation and E2E plan

Every item above remains unchecked until its own acceptance evidence exists. The order below minimizes coupling; it is not permission to mutate the currently running source.

1. **Complete site-wide consumer mapping.** Resolve pending role/count/error/provider questions and compare actual test coverage. Record confirmed duplication versus legitimate variation.
2. **Small shared presentation fixes.** Centered card layout, short copy, Completed icon, X/brand presentation, purpose-correct hints and meaningful filenames. Keep commits scoped and explain the common owner.
3. **Shared viewer behavior.** Zoom/reset and boundary controls; preserve contest interactions, item identity, report/auth gates and focus.
4. **Navigation/permalinks.** First/last pagination and stable item resolution; retain bounded pages. Defer Load more unless needed.
5. **Role/count summaries.** Use verified semantics, aggregate owners and one configurable threshold.
6. **Error consistency.** Reconcile document/inline/API/proxy boundaries with correct statuses and actions.
7. **Recovery gaps.** Run isolated outage tests against current owners; implement only demonstrated fixes, with separate repository review where needed.
8. **Affected browser execution and final review.** Validate the changed source in Chromium, Firefox and mobile Chromium, preserving existing sessions within the authorized run and all original evidence. Genuine device/email/admin/provider/host gates remain distinct.

### E2E changes required

- [ ] Reuse/update existing gallery, public-boundary, profile/portfolio, contest, event and opportunity specs plus shared action helpers.
- [ ] Update exact-copy/label assertions only where product behavior intentionally changes.
- [ ] Add behavioral tests for zoom/boundaries, direct last-page navigation, item permalinks, bookmark/reload/history and unavailable items.
- [ ] Add focused component/browser layout checks for centered prompts, brand icons, long copy and shared error states; avoid multiplying full human flows just to inspect CSS.
- [ ] Retain exact downloaded-byte/DB/media identity, moderation, permission and focus assertions.
- [ ] Add missing isolated worker/outage contracts rather than injecting outages into ordinary shared human runs.
- [ ] Update the existing [use-case ledger](tfpphotographers/tests/e2e/human/use-case-coverage.json) only for genuine added coverage; preserve the established feature/route projections and report owners.
- [ ] Run relevant types/lint/contracts and actual affected browser checks after implementation. Do not replay unrelated successful suites without a justified dependency.
- [ ] Record source identities, failed/passed/blocked/not-run outcomes and retained evidence. Do not combine historical passes into a full final-source certificate.

## 12. Research supporting the navigation recommendation

The reviewed current guidance does not prescribe infinite scrolling as a universal modern default. TFP needs deliberate navigation, stable sharing and a usable end-of-collection route.

- [GOV.UK Design System — Pagination](https://design-system.service.gov.uk/components/pagination/): supports first/last numbers and ellipses and warns of automatic infinite-scroll keyboard problems.
- [Google Search Central — Pagination and incremental loading](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading): describes pagination/Load more/infinite-scroll trade-offs and the importance of crawlable links.
- [W3C APG — Feed pattern](https://www.w3.org/WAI/ARIA/apg/patterns/feed/): documents the accessibility contract involved in dynamic feeds; a gallery must not acquire a feed role merely to appear modern.
- [X brand toolkit](https://about.x.com/en/who-we-are/brand-toolkit): official source for the X mark.
- [MDN — HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status): distinguishes redirects and failure statuses, including temporary unavailability.

## 13. Document-task verification

This task changes documentation only. Source tests, builds, browser suites and fault-injection tests are not run for this document because it makes no executable change and the operator explicitly requires preserving the running E2E. The inspected live sign-in mismatch and source findings above retain their stated scope.

**Completed documentation checks:** all 58 local link targets exist; all 17 numbered topic sections are present; repository whitespace/diff checks pass. The only changed root file is this new document, and the product worktree remains clean. Intentional Markdown hard line breaks are retained. No application, test, configuration or service mutation was performed. Product acceptance, outage recovery and site-wide visual completion remain future unchecked work.
