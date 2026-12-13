# 🚀 TFP launch readiness review — 12 December 2026

**Planning horizon: 2027. Master locale: en-US.**

**Confirmed launch scope:** India-based operator, worldwide launch. The operator confirmed this after the initial review. See [Section 11 — worldwide legal and safety safeguards](#worldwide-legal-safeguards) for the added preventive action list, policy corrections, acceptance evidence, and legal review requirements.

## Decision

**Passing the selected E2E suite is valuable regression evidence, but I would not approve public launch yet.** There is specific remaining work in dependencies, SES delivery, email qualification, localization, SEO, provider limits, recovery, and operational acceptance. A broad architectural rewrite is not warranted by this review.

Sections 1–11 record the original audit. The authorized implementation and verified results are recorded in Section 12; production deployment remains pending. Host procurement and secret/key provisioning are excluded from the action list. Provider quotas, DNS authentication, legal details, recovery procedures, and delivery verification remain relevant because keys and a server do not establish them.

### Scope and evidence limits

- Product source reviewed at `25f2c54f5661473450487ff3e3ef2cbf50b2432c`, with selected AI-interface, image-service, moderation, deployment, configuration, and CI boundaries traced.
- Examined the canonical business ledger, admission rules, current status pointers, public route/metadata owners, email/storage adapters, localization catalogs, provider handling, backup tooling, and representative business assertions.
- Directly viewed the existing local English-US home, terms, and privacy pages. The legal pages visibly display **“External verification pending.”** This is not a new visual certification of every screen.
- The current local run pointer leads to a completed **one-case impacted Chromium pass**, not a complete final-source release aggregate. Other inspected receipts include successful UAT affected continuations. I have not invalidated those passes or treated old failed attempts as current unfixed bugs.
- The current ledger still explicitly blocks seven delivered-email requirements. “All selected ordinary tests passed” can therefore be true while these remain unqualified.
- I did not reset data, start another business suite, deploy, send mail, change accounts/billing, activate providers, or alter production configuration. Live provider commissioning, physical devices, target-host load, Python dependency rescanning, and exhaustive semantic review of all 95 translations were not completed here.

## 1. 🔴 Work to close before public launch

| Priority | Required outcome | Evidence / reason | Closure criterion |
|---|---|---|---|
| High | Remediate the failing dependency gate | Fresh production npm audit reports **24 high, 13 moderate, 2 low, 0 critical** findings. Some dependency paths reach API/storage/telemetry; many others belong to native/build tooling. | Compatible updates, frozen lockfile, fresh audits of every shipped service, relevant tests/builds, and a clear disposition for any remaining finding. |
| High, for the selected email plan | Implement SES through the existing email port | Only `console` and `resend` are registered. `EMAIL_PROVIDER=ses` is currently unsupported. | SES adapter, configuration/doctor/factory coverage, feedback handling, failure classification, delivery qualification, and safe retry behavior. |
| High | Qualify delivered authentication and delayed notification mail | Six OTP requirements plus quiet-hours delivery remain blocked in the canonical ledger. Console-issued genuine OTPs prove app verification, not inbox delivery. | Recipient-bound real SES receipts, exact code/challenge/timer assertions, and the delayed notification actually received after quiet hours. |
| High | Qualify the intended production provider combination | Local storage/moderation passes do not automatically certify R2 private storage, B2 public media, the chosen AI provider, and Cloudflare routing together. | Existing relevant target journeys pass with actual provider identities and configuration bound to the release. |
| High | Demonstrate database **and media** recovery | Database backup tooling exists and is tested. A PostgreSQL restore alone does not recover an accidentally deleted R2 original or recreate aligned media state. | Chosen recovery points, media recovery/copy policy, retention, and a disposable aligned DB/media restore with measured recovery time and loss window. |
| High | Finish public legal/contact operations | Live preview shows pending operator verification. Required operator identity/address, grievance officer, and governing law/forum are not supplied by hosting. | Approved details, accurate public policies, working staffed support/privacy/grievance mailboxes, and a tested case-handling procedure. |
| Medium; before opening UAT/preview to crawlers | Separate production indexing from optimized runtime mode | Layout selects `index,follow` using `NODE_ENV === 'production'`; the UAT launcher also sets that value. | Explicit target-aware indexing, non-production noindex protection, and tests for optimized UAT versus real production. |
| Medium; before growth or unrestricted indexing | Fix sitemap scalability and failure semantics | One XML file expands every record across 96 default locale pairs; public profiles stop at 5,000; upstream failure can become a partial/empty dynamic sitemap with HTTP 200. | Sitemap index and bounded shards, complete intended pagination, byte/URL limits, and observable upstream failures or a verified last-good snapshot. |
| Medium; required for advertised multilingual behavior | Localize remaining system/error copy and fix email language metadata | System messages are assembled in English outside catalogs; native transport errors can surface English directly; English fallback email can declare another language. | Master en-US message ownership, recipient/request-localized presentation, correct fallback `lang`, and negative-path checks in representative locales. |
| Medium, if public Nominatim remains enabled | Enforce application-wide reverse-geocoding usage limits | Autocomplete correctly excludes Nominatim, but reverse fallback has no aggregate 1-request/second admission or server result cache in its current call chain. Per-user/IP limits are insufficient. | Globally paced/cached reverse requests, or an explicitly selected provider endpoint with an appropriate usage contract. |
| Release acceptance | Prove alerting, queue recovery, realistic load, and rollback | A healthy API/worker heartbeat does not prove publication latency, translation drain, delivered alerts, restore, or acceptable sustained throughput. | Delivered alert drills, queue-age/error thresholds, recovery/replay drills, target-like load/soak evidence, and a rehearsed rollback. |
| Conditional on supported clients | Qualify Safari/iPhone and native release surfaces | Executable Web projects are Chromium, Firefox, and mobile Chromium. Mobile Chromium is not Safari or an iOS native app. | WebKit/Safari support for the relevant existing journeys plus real iPhone checks; native device/store gates if native apps launch too. |

These are not all application defects. The table distinguishes confirmed code gaps from provider commissioning and missing release evidence.

### Dependency finding detail

The audit is a release-gate failure, **not proof of 39 independently exploitable application vulnerabilities**. Representative installed dependency paths include:

| Dependency | Observed path | Action |
|---|---|---|
| `minimatch@11.0.5` | API → `@sentry/node` → `@fastify/otel` | Update the compatible owner/transitive dependency; inspect actual invocation before assigning exploitability. |
| `fast-xml-parser@5.12.0` | API → storage → AWS S3 SDK/core/XML builder | Update the compatible AWS dependency set; recheck object-store operations. |
| `protobufjs@7.6.5` | API → OpenTelemetry → gRPC/proto loader | Update the telemetry dependency chain and validate startup/export behavior. |
| `ws`, `tar`, `cross-spawn`, other packages | Several Expo/React Native/build paths | Assess build-time and shipped-runtime exposure separately; patch without assuming every path is public server code. |

The existing [audit owner](tfpphotographers/scripts/security/audit-production.mjs) and [security workflow](tfpphotographers/.github/workflows/security-validation.yml) already exist. Keep their fail-closed behavior; do not suppress advisories to make the gate green. Repeat the scan close to the 2027 release because results will change.

## 2. ✉️ Email architecture, templates, and AWS SES

### What already has one owner

**The requested central template folder already exists:** [`packages/email/src/templates/`](tfpphotographers/packages/email/src/templates).

| Concern | Current owner |
|---|---|
| Template identities and localized copy | [`content.ts`](tfpphotographers/packages/email/src/templates/content.ts) |
| Typed template inputs and dispatch | [`registry.ts`](tfpphotographers/packages/email/src/templates/registry.ts) |
| HTML/text shell and template builders | [`definitions.ts`](tfpphotographers/packages/email/src/templates/definitions.ts) |
| Brand image/CID attachment | [`brand-assets.ts`](tfpphotographers/packages/email/src/templates/brand-assets.ts) |
| Email-safe presentation derived from product tokens | [`presentation-tokens.ts`](tfpphotographers/packages/email/src/templates/presentation-tokens.ts) |
| Render-and-send application boundary | [`send-transactional-email.ts`](tfpphotographers/packages/email/src/application/send-transactional-email.ts) |
| Delivery transport | `packages/email/src/adapters/` |

The registry contains **10 template IDs**. Domain callers choose a typed template and dynamic data; the Resend adapter does not own the design. HTML escaping, plain-text versions, URL checks, and CID branding are present. This should be retained for SES.

**Do not move the authoritative templates into the SES console or make a second SES-only template directory.** Continue rendering the same HTML/text/attachments inside the email package, then send those through the selected transport.

### Confirmed gaps

1. **SES is not implemented.** [Provider IDs](tfpphotographers/packages/shared/src/email-provider.ts:2), the [factory](tfpphotographers/packages/email/src/index.ts:37), options, strict configuration, and doctor currently support Console/Resend only.
2. **Retry semantics are provider-dependent today.** [`notification-delivery.ts`](tfpphotographers/apps/api/src/modules/notifications/notification-delivery.ts:28) explicitly assumes a 24-hour provider deduplication window and uses a stable delivery ID as the provider idempotency key. SES v2 `SendEmail` does not expose an equivalent idempotency request field. Merely adding an SES `send()` method while retaining that assumption risks duplicate notification mail after an accepted request whose response is lost. [AWS request contract](https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_SendEmail.html).
3. **The current delivery ledger is not inbox receipt evidence.** A successful transport return produces `SENT`. For SES, distinguish accepted submission from delivered/bounced/complained/suppressed outcomes. Do not interpret an SES MessageId as inbox delivery. [AWS event semantics](https://docs.aws.amazon.com/ses/latest/dg/monitor-using-event-publishing.html).
4. **Email content currently supports English, Hindi, and Nepali.** Other requested languages fall back to English. A direct render with `lang: 'ar-SA'` produced English body text with `<html lang="ar-SA">`. Resolve the actual content locale before setting document language/direction. Do not advertise full translated email coverage for every UI language.
5. **System inbox messages are a separate copy owner.** Approval/rejection messages, contest congratulations, and saved-search alert sentences are literal English in [`register-event-handlers.ts`](tfpphotographers/apps/api/src/modules/notifications/register-event-handlers.ts:160) and [`saved-search-alert-message.ts`](tfpphotographers/apps/api/src/modules/notifications/saved-search-alert-message.ts). These are user-facing messages, even though they are not HTML email templates.

### SES work beyond keys

- Register an SES adapter behind `IEmailService`; preserve HTML/text, Unicode, reply-to, CID attachments, sanitized error codes, and bounded request deadlines. Use the existing template renderer.
- Make delivery replay/ambiguity policy explicit per transport. Keep local deduplication and leases, but do not claim exactly-once external delivery. An ambiguous timeout requires reconciliation/review rather than blind retry or automatic cross-provider fallback. Define OTP resend behavior separately from durable notification replay.
- Select a region and obtain production access there; verify quotas and pacing. SES sandbox restrictions and sending limits are region-specific. Prioritize short-lived OTP traffic so a notification backlog cannot consume all available send capacity. [AWS production access](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html), [quota rules](https://docs.aws.amazon.com/ses/latest/dg/manage-sending-quotas.html).
- Verify the sender domain, DKIM, and DMARC alignment; configure SPF/custom MAIL FROM where chosen and test the resulting headers. Preserve existing inbound mail routing. [AWS DMARC guidance](https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dmarc.html).
- Configure SES event publishing and bounce/complaint suppression. If using HTTP SNS callbacks, validate signatures, certificate origin, expected topic/account, and replay handling before accepting events. An authenticated queue-based consumer is another possible boundary. [SES events](https://docs.aws.amazon.com/ses/latest/dg/monitor-using-event-publishing.html), [SNS verification](https://docs.aws.amazon.com/sns/latest/dg/sns-verify-signature-of-message.html).
- Test hard bounce, complaint, rejection, throttling, provider outage, delayed delivery, duplicate feedback, and acceptance followed by a lost response. Use the SES simulator for the supported feedback scenarios, then controlled real inboxes for actual receipt. [AWS simulator](https://docs.aws.amazon.com/ses/latest/dg/send-an-email-from-console.html).
- Verify OTP receipt latency and expiry, plain-text readability, logo/CTA rendering, and Gmail/Outlook/mobile clients. Monitor sending quota and bounce/complaint trends. Avoid logging addresses, OTPs, or full feedback payloads in ordinary logs.
- Keep support, legal, privacy, and grievance inboxes routable and staffed. Sending through SES alone does not supply a human mailbox workflow.

**Cost:** the current à-la-carte outbound base price is **$0.10 per 1,000 emails**: approximately $1/10,000 or $10/100,000 before attachment data, optional services, other AWS charges, and taxes. CID logo attachments count as attachment data. This makes SES a reasonable cost choice if its operational work is completed. Recheck pricing near launch. [AWS pricing](https://aws.amazon.com/ses/pricing/).

### Optional template refactoring

Keep the folder and registry. If editing becomes cumbersome, split the current files into `content/en-US.ts`, other supported email locales, a shared layout, and per-family renderers **inside the same folder**. Use shared locale normalization and one English-US master; do not duplicate authoritative copy in both the email package and UI catalogs. The header also embeds brand wording separately from `shell.brandName`; deriving both from one brand definition would improve future brand updates. These are maintainability improvements, not reasons for a template-system rewrite.

## 3. 🌍 Hardcoding, i18n, and public content

### What is verified

- `en_US` is already the master locale mapping to [`catalogs/languages/en.json`](tfpphotographers/packages/i18n/src/catalogs/languages/en.json), through [`masters/index.ts`](tfpphotographers/packages/i18n/src/catalogs/masters/index.ts:34). `en-US` is the external spelling; the underscore is the existing internal compatibility form.
- The master has **3,089 leaf keys**. Structural validation passes for **95 language catalogs and 5 regional overrides**.
- A supplementary scan found no differing placeholder-name sets against English. The existing i18n tests additionally check placeholder counts, protected brands, and selected semantic corruption rules. **145 package tests pass.** This does not establish that every translation is natural or legally approved.
- Shared language, market, currency, and timezone ownership exists. Do not turn an en-US master into a forced US market, USD currency, or US timezone for all users.
- Some legal text deliberately falls back to canonical English until reviewed. Preserve that explicit legal policy rather than translating claims automatically to make a locale metric green.

### Refactoring that is justified

| Surface | Observation | Recommended owner / verification |
|---|---|---|
| System messages | English approval/rejection/congratulations/search-alert sentences are persisted from handler literals. | Catalog-backed message definitions with explicit recipient locale, bounded title/link interpolation, and existing delivery identity preserved. Decide whether persisted notifications remain in the original recipient language or carry structured message identity for later rendering. |
| Native network errors | [`api-client.ts`](tfpphotographers/apps/mobile/src/infrastructure/http/api-client.ts:183) constructs English timeout/response errors; several screens display `mutation.error.message` directly. | Stable error identity plus a shared presentation mapping. Preserve sanitized diagnostics separately; cover offline/timeout/401/403/429/5xx in non-English screens. |
| API/SSR negative paths | Examples include literal `Invalid coordinates`, posting-kill-switch text, and MFA fallback errors. Some pages display server `error.message` verbatim. | Complete existing code-to-localized-message mappings; inspect actual UI callers before moving internal errors. Logs and machine codes do not need translation. |
| Email fallback | English fallback body with another HTML language tag. | Resolve one actual email content locale and use it for both text and metadata. |
| Validation | Shared limits exist, but some Zod/application validation prose remains English. | Reuse catalog error keys where user-visible; preserve exact business rules, bounds, and error codes. |

Use en-US for new authoritative copy. Extend the **existing** Arabic/RTL, Hindi, keyboard, validation, and preference journeys with representative failures. A native-language review of the languages actually promoted at launch is more useful than adding 95 nearly identical browser flows.

## 4. 🔎 SEO review

### Existing foundations to retain

Canonical/hreflang/OG composition has a shared [layout SEO owner](tfpphotographers/apps/web/src/utils/base-layout-seo.ts), metadata is rendered through `SiteHead`, public structured-data helpers exist, renamed-profile behavior has existing journeys, and search/auth/admin/private routes have noindex policies. Sitemap tests explicitly exclude signed/private image capabilities and use public READY media. Existing tests cover public-safe Person metadata and strip unsafe external URLs. These are good foundations, not missing features.

### Required corrections

**A. Sitemap shards and complete indexing.** [`sitemap.xml.ts`](tfpphotographers/apps/web/src/pages/sitemap.xml.ts:63) has a 5,000-profile cap, expands every item across configured locales, and emits one `<urlset>`. With 96 default locale pairs and 16 static entries, **505 dynamic records produce 50,016 URLs**. Profiles alone can expand to 480,000 URLs before opportunities/events/contests are added. Google allows at most 50,000 URLs or 50 MB uncompressed per sitemap. Add a sitemap index with bounded shards; do not silently discard profiles after 5,000. Prefer pagination/snapshot generation that bounds API/SSR work. [Google requirements](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

**B. Do not silently replace a good sitemap with a partial one.** Collection reads break on non-OK responses; the aggregate catches errors and can return no dynamic paths; GET still returns HTTP 200. Use a verified last-good snapshot or an observable non-success response, with clear monitoring. Test first-page and later-page failures.

**C. Explicit environment crawl policy.** [`base-layout-view-model.ts`](tfpphotographers/apps/web/src/utils/base-layout-view-model.ts:103) identifies production only by Node runtime mode. [`run-main-uat-service.sh`](tfpphotographers/scripts/deploy/run-main-uat-service.sh:25) intentionally runs UAT in that same mode. Public UAT pages can therefore receive indexable metadata if edge access is opened. The inspected UAT home currently returned **403**, so this review does not establish an actively indexed UAT page. Add an explicit production-target crawl decision and non-production `X-Robots-Tag` protection; keep edge access restrictions. Do not rely only on robots.txt as a security control.

### Final-domain acceptance

- Crawl actual apex/HTTPS/canonical localized routes and redirect chains; check self-consistent canonical, hreflang reciprocity, x-default, pagination, and encoded/non-ASCII slugs.
- Check that alternate URLs exist and that language, market, currency, and timezone are not silently conflated. Master en-US does not require changing every existing canonical route to `/en-us`.
- Verify removed/hidden/rejected content returns the intended status, is removed from sitemap/public media, and cannot be revived through a warm CDN response. Existing media-safety coverage already tests important parts of this.
- Verify real-domain structured data, visible facts, public images, OG/Twitter previews, and anonymous access without cookies. Decide separately whether approved contest-entry permalinks should be included in sitemap; their metadata exists, but this sitemap enumerates contests, not entry records.
- Test production noindex for private/auth/search/error surfaces, and noindex for every UAT/preview surface regardless of Node optimization mode.
- Measure actual mobile Core Web Vitals and keyboard/screen-reader behavior. Unit metadata checks do not measure LCP/INP/CLS or accessibility compliance.
- Register/search-console ownership and submit the final sitemap index. Align the app and Cloudflare crawler policy: the checked-in robots file permits some AI crawlers while the current managed UAT robots response blocks several. This is a policy-alignment issue, not evidence of a Google indexing failure.

## 5. 🔌 External integrations and failure handling

| Integration | What exists / is handled | Launch action |
|---|---|---|
| **R2 private storage + B2 public renditions** | Two-store gateway and role-specific endpoints; current code supports versioned versus non-versioned stores. Image service has explicit provider-default encryption for R2 instead of unsupported S3 SSE headers. Existing S3 protocol adapter is reused. | Bind the same private/public topology across API, AI reader, image worker, edge config, cleanup, and recovery. Prove complete real-provider flow, not just endpoint parsing. R2 region is `auto`; capabilities differ from B2. [R2 compatibility](https://developers.cloudflare.com/r2/api/s3/api/). |
| **B2 storage and backups** | Signed private downloads, exact-key absence checks, bounded complete listing, version/marker retirement, checksums, role separation, backup manifests and retention floor exist. | Set approved finite data/transaction budgets and alerts; test exhaustion/recovery. The historical 1-GB download cap must not be presumed still active or resolved without checking the actual account. [B2 caps](https://www.backblaze.com/docs/en/cloud-storage-data-caps-and-alerts). |
| **R2 deletion/recovery** | Non-versioned delete/readback paths exist; this is intentionally different from B2 history erasure. | Do not issue version-list/delete calls to R2 or call software holds WORM. Choose media recovery/replication before relying on non-versioned originals. Validate actual bucket/CORS/privacy/retention settings. |
| **Cloudflare CDN / optional upload Worker** | Intent-authorized streaming, origin separation, private/public boundaries, cache policy and purge adapter exist. API ingress and Worker ingress are separate supported selections. | Qualify the ingress actually enabled. Test oversize/abort/checksum/completion retry and public revoke with warm caches. Purge acknowledgement alone is insufficient: fetch after purge and verify access/content. [Cloudflare guidance](https://developers.cloudflare.com/cache/how-to/purge-cache/). |
| **OpenRouter / moderation_v2** | Explicit provider factory, normalized result contract, privacy/provider restrictions, bounded concurrency/retries/cooldown, and real moderation state handling exist. | Freeze provider/model/policy and verify representative approved/rejected/uncertain content under the selected provider. Test exhausted credits, unavailable model, malformed response, 429/5xx, and operator recovery. A provider change needs qualification; avoid assuming policy-equivalent model outputs. [Routing/privacy controls](https://openrouter.ai/blog/insights/ai-data-residency/). |
| **Text moderation / translation** | Local-model settings and a shared event-outbox boundary exist. Current source splits contest translation into regional priority and per-locale fanout; do not report the old starvation defect as untouched. | Verify installed model assets without first-request downloads, model licenses, queue fairness/drain under upload load, revision freshness, partial publication, and recovery. Source changes alone do not certify deployed behavior. |
| **Geoapify** | Server-side adapter, bounded overall HTTP deadline/retry, debounce, caching, and explicit failure behavior exist. | Check credits/rate limits/attribution, actual targeted countries, timeout/429/outage UI, and manual fallback. Query latency has previously approached the configured deadline; do not enlarge it merely to pass. [Geoapify plan rules](https://www.geoapify.com/pricing/). |
| **Nominatim** | Correctly excluded from autocomplete; reverse-only fallback identifies the app. | Public endpoint permits at most 1 request/second for the whole application. Current per-client limits do not enforce that aggregate. Add pacing/cache or choose an endpoint whose contract fits. [Policy](https://operations.osmfoundation.org/policies/nominatim/). |
| **OpenStreetMap tiles / Leaflet** | Shared configurable tile source/attribution and bounded recovery exist; Leaflet assets were moved first-party. | Comply with tile caching/attribution rules; verify provider outage behavior and intended traffic. Public OSM tiles have no SLA. A commercial tile provider is a product/traffic decision, not automatically a missing adapter. [Tile policy](https://operations.osmfoundation.org/policies/tiles/). |
| **Sentry / Axiom / OpenTelemetry** | Existing adapters, redaction and release-context machinery exist. | Verify real release attribution, stored redaction, ingest loss/quota behavior, delivered alerts and an on-call destination. Monitor queue age/failures and provider failures independently of API health. |
| **GA4 / external fonts** | Analytics loader waits for optional analytics consent and rechecks consent after async import. Some scripts load Google Fonts. | Verify network behavior before consent and after withdrawal under actual production configuration; approve privacy disclosures and external-font policy. Self-hosting fonts can reduce dependency, but is not required by a demonstrated failure here. |
| **Google / Apple / Meta OAuth** | Explicit adapters and disabled-provider behavior exist. | Keep disabled routes/buttons coherent if launching OTP-only. If enabling OAuth, qualify real callbacks, state/nonce, email ownership/linking and denial cases; a disabled-provider test does not certify enabled OAuth. |
| **Social share / clipboard / device location** | Canonical links and existing business journeys exist. | Prove actual supported browser/device behavior. A URL assertion does not establish external-app handoff or OS permission behavior. |
| **Paid collaborations / fee display** | The product records compensation and agreement information. No new payment-provider integration is justified by this review. | Keep public promises consistent with actual off-platform payment responsibilities. If checkout/escrow/subscription billing is introduced, it needs its own product, adapter, and settlement/refund coverage. |

### Operational handling to prove, rather than rebuild

The system already has a PostgreSQL outbox, retry/terminal failure states, admin replay tooling, leases, readiness checks, cache/rate-limit adapters, and backup helpers. **Do not add another queue or a new backend just to tick launch boxes.**

Instead exercise process restart during active work, lease expiry/reclaim, duplicate result delivery, terminal failure inspection/replay, and rollback to a compatible release. Define and alert on publication/translation delay. Existing readiness deliberately avoids taking a healthy API out of traffic merely because asynchronous moderation is delayed; preserve that distinction.

The historical local capacity record includes a 2.885-second accepted create-spike p95 against a 2-second budget, with only six accepted writes. It is not evidence of 1,000 successful concurrent creators and not automatically a current target-host defect. Run realistic authenticated arrival-rate, upload/worker, ramp/steady/recovery/soak checks with eligible users and unchanged quotas. [Existing capacity record](tfpphotographers/docs/operations/WEB_PERFORMANCE_AND_CAPACITY_2026_12_04.md).

## 6. 🧭 Public-facing journey reconciliation

This table maps the public-facing feature families to current coverage and the remaining qualification work. It is not a claim that every route and every state was manually rerun in this audit.

| Surface | Existing evidence / coverage | Remaining launch qualification |
|---|---|---|
| Home, navigation, language/region selector | Discovery, responsive navigation, keyboard and RTL cases exist. | Supported Safari/mobile clients; en-US master consistency; slow/provider-unavailable states; final-domain performance. |
| Search and creator directory | Facets, geo/radius, empty results, saved searches and back-navigation cases exist. | Provider quota/latency, large data, user-facing error localization and crawl policy. |
| Public creator profile / portfolio | Avatar/cover, roles, metadata, gallery, rename redirect and report/deletion cases exist. | Provider/CDN parity, final social previews, stale-media retirement and supported browser matrix. |
| Login, signup, onboarding, logout, deletion | Real visible app-issued OTP verification, session reuse/revocation, onboarding and deletion/security cases exist. | Actual SES inbox delivery and blocked OTP semantics; production-mode cookie/CSRF behavior; ambiguous send recovery. |
| Opportunity creation, applications, workspace, gallery | Rich creation, revisions, quotas, non-owner denial, decisions, exact private files and lifecycle cases exist. | Selected provider chain, restart/recovery under load, error localization and Safari file/download behavior. |
| Events, RSVP, galleries | Validation, fees/timezones, natural lifecycle, attendance constraints and gallery cases exist. | Provider failure states, timezone/DST acceptance, accessibility and production traffic. |
| Contests, entries, votes, winner | Submission moderation, single-vote/self-reaction constraints, timeline boundaries, winner and share cases exist. | Selected moderation model/corpus, delivered winner notifications, translated publication latency, final preview/index policy. |
| Quick Requests, private venue/chat, reviews | Invitations, decisions, consent, private access, stale-state and review replay cases exist. | Real provider parity, critical-error localization and supported device behavior. |
| Messaging, blocking, notifications | Multi-user delivery/read state, block isolation, reports and preferences cases exist. | Localized system messages; SES receipts; quiet-hours receipt timing; send ambiguity. Do not assume every chat notification is an email product promise. |
| Reporting, moderation, appeals, admin | Existing enforcement/evidence/recovery and administrator/MFA cases exist, with separate admissions. | Staffed triage and appeal procedure, terminal-job recovery and actual target execution of the privileged selection. Ordinary passes do not imply these were selected. |
| Legal/privacy/grievance, consent, contacts | Request submission/tracking, token isolation and consent cases exist. | Approved operator details, working inbound contact channels, operational response/retention drills and policy approval for launch markets. |
| Referrals and external sharing | Attribution, QR/download, copy/print/share journeys exist. | Exact real-device clipboard/share support and final-domain/deep-link behavior. |
| Error pages, public media, SEO/OG | Controlled errors, metadata and exact-image/public-safety checks exist. | Bounded sitemap generation, environment indexing, actual CDN revoke/readback, external crawler previews and mobile performance. |
| Native apps, if included | Separate native tests and device gates exist. | Their own supported-device, store/signing, permission, deep-link, share/download and release-aggregate proof. Web E2E cannot substitute. |

## 7. 🧪 E2E: add, extend, move, or remove?

### Current ledger

The strict-human guard passes: **44 specs, 127 mapped features, 249 use cases, 66 source-derived routes, 49 API route sources**. Of the 249 business declarations, **242 are `implemented`, 7 are `blocked`**. `implemented` describes the executable source contract, not a passing final-source release slot.

The seven explicit blocked requirements are:

- `WEB-E2E-AUTH-002`: delivered-email login OTP.
- `WEB-E2E-AUTH-008`: delivered OTP bound to the requesting browser challenge.
- `WEB-E2E-AUTH-009`: consumed challenge disappears after successful verification/logout.
- `WEB-E2E-AUTH-010`: change-email/resend cooldown preserves the active code correctly.
- `WEB-E2E-AUTH-011`: incorrect-code attempt lockout.
- `WEB-E2E-AUTH-012`: unknown email verifies delivered OTP and completes onboarding.
- `WEB-E2E-NOTIF-006`: quiet hours delay actual receipt, then the exact notification arrives.

These are existing requirements. **Close their blockers rather than adding duplicate case IDs or claiming console capture proves delivery.** Normal visible OTP currently uses real application code; the compatibility helper name/ledger wording still refers to the older “seed-login bridge.” Update that stale description without changing the authentication contract.

### Recommended coverage changes

| Work | Best testing layer | Add a new human business case? |
|---|---|---|
| Seven delivered-email requirements | Existing recipient-bound target journeys + SES receipts | No; complete existing declarations. |
| SES message rendering, errors, throttle, lost response, feedback authenticity/replay, suppression | Adapter/integration tests and a controlled live-provider check | Only if a genuinely new user-visible flow is introduced. |
| R2 private → AI → B2 public → CDN → revoke/hold/delete | Existing upload/media/private-file/recovery target cases with actual provider bindings | Usually no; qualify the configured combination. |
| Sitemap >50,000 URLs, >50 MB, >5,000 profiles, multi-page failure | Sitemap/unit/integration tests using bounded generated data | No; do not create thousands of UI users to test XML limits. |
| Optimized UAT must stay noindex; real production public pages indexable | Configuration/layout/middleware contracts plus target HTTP smoke | No. |
| Localized system/error email fallback behavior | Email/i18n/API/native contracts, extend current representative language journeys | Extend existing cases where possible. |
| Nominatim aggregate pacing and repeated reverse requests | Adapter/service concurrency tests against controlled HTTP fixtures | No. |
| Safari/iPhone | Add supported runner/project admission, reuse critical existing journeys, then real-device checks | Add execution coverage, not duplicate business definitions. |
| Worker restart/reclaim/replay, backup/media restore, rollback, alert delivery | Existing operator/integration procedures plus disposable staging drills | Keep outside ordinary end-user E2E. |
| Capacity/soak and provider spending limits | Dedicated load/operations acceptance | Keep outside functional E2E. |

### What to remove or reduce

**I found no justified safety-related case deletion.** Retain ownership, stale-session, quota, moderation, exact-byte/download, retained-evidence, CSRF, replay/idempotency, and privacy assertions.

Reduce routine execution cost through a small critical smoke selection and affected-case runs, while keeping the admitted full release matrix. Keep catalog/schema/placeholder tests in lower-level suites; avoid duplicating their entire matrix in browser flows. Several IDs intentionally share one business test because they verify different postconditions—similar names are not proof of redundant cases. Do not weaken evidence, replace real delays, alter admission, or remove a hard provider failure to achieve a green dashboard.

## 8. 🧱 SSOT, duplicates, and clutter

### Architecture that should remain

| Concern | Existing owner / finding |
|---|---|
| Domain DTOs, route/locale/media policies | Shared packages already own substantial cross-platform contracts. Keep generated/platform ports derived from them. |
| Environment/provider selection | `packages/config`, shared provider IDs, factories and restricted per-service configuration exist. Align effective bindings; avoid domain-level SDK conditionals. |
| Upload completion, ownership, evidence | Existing intent/orchestrator/storage boundaries are intentional and covered. Do not create another upload pipeline for SES/R2 work. |
| Storage roles | `createMediaStorageGateway()` separates private sources and public renditions; the misleading historical adapter name is not evidence a second R2 adapter is required. |
| UI tokens/components | Shared product design tokens feed email-safe presentation too. Email inline styles are appropriate for mail clients and should not be forced into browser CSS. |
| Legal content/policy | Shared registry and canonical legal fallback rules exist. Approved policy wording is not disposable hardcoding. |
| Coverage | `use-case-coverage.json` remains the business ledger. Keep derived reports/feature projections derived, not another independently maintained readiness ledger. |
| Async work | Transactional PostgreSQL outbox and existing terminal failures/admin replay are valid architecture. No queue replacement is justified. |

### Grounded cleanup candidates

1. **Centralize notification copy and presentation error mapping.** This addresses actual duplicated/literal user-facing behavior, not just line count.
2. **Centralize SEO crawl policy.** Layout noindex sets, protected-route-derived middleware headers, and repeated robots agent blocks have overlapping policy surfaces. Derive crawlability from one explicit owner, including deployment target; do not conflate crawler rules with authorization.
3. **Keep email registry; split its internal content/layout only as needed.** Resolve actual locale once and reuse shared brand data. No wholesale mail framework migration is needed.
4. **Small repeated API orchestration blocks are optional extraction candidates.** Opportunity/event read routes repeat geo-context resolution; opportunity/event gallery persistence repeats a cleanup-on-persistence-failure wrapper. They already delegate storage cleanup to a shared helper. Extract only the common orchestration, retaining distinct authorization, quotas, scope, final prefixes, and response roles. These are maintenance candidates, not demonstrated live defects.
5. **Break up large modules incrementally when changed.** Examples include `form-helpers.ts` (1,481 lines), `ui-core.ts` (1,243), `admin-dashboard.ts` (1,129), and large admin/moderation modules. Inspect real dependency/call boundaries; keep public facades stable. Large files alone do not prove unused code or justify launch-delaying rewrites.
6. **Fix the nested storage test launcher’s package-manager boundary.** Its script runs a raw `pnpm run test:node` after Vitest. On this machine that reached a mismatched package manager, warned about ignored overrides/patches, and tried to reconcile installation before aborting without a TTY. Run follow-on tests through the same pinned workspace toolchain or direct Node owner. Do not auto-install/update dependencies during a read-only test run.
7. **Reduce stale operational clutter while preserving evidence.** Agent notes/readiness/RCA still prominently describe earlier runs while current code/statuses have advanced. Keep a short current-state section pointing to canonical status/receipts and move old narrative into clearly historical sections. Update stale OTP-bridge wording. Never delete raw failures or replace original outcomes with repaired counts.

### What must not be “deduplicated” blindly

- Native and server catalog loader maps are generated by the same generator for different bundlers; their repeated data is intentional.
- Independent Python/image/product service protocol adapters should not import each other’s private source to reduce line count. Keep shared wire contracts and parity tests.
- Domain-specific authorization, lifecycle, retention/holds, and owner/participant roles must not disappear into a generic CRUD helper.
- Password/recovery compatibility templates and legacy endpoints require a complete caller/export/deployment trace before removal. No safe dead-code deletion was established for them here.

A textual duplicate-window scan was used only for candidate discovery, followed by contextual reads. It is not an AST-wide equivalence or whole-repository dead-code certificate. No broad unused-source purge is recommended.

## 9. ✅ Checks performed in this review

| Check | Observed result |
|---|---|
| Architecture boundary checker | Pass |
| Strict-human source guard | Pass: 44 specs / 249 use cases / 66 source-derived routes |
| Locale structure validator | Pass: 95 language catalogs, 5 regional overrides |
| Email package tests | **29 passed** |
| i18n package tests | **145 passed** |
| Web unit suite, including existing SEO/robots/structured-data checks | **1,060 passed** across 153 files |
| Storage Vitest methods | **66 passed** |
| Backup lifecycle Node methods, run directly through the workspace Node wrapper | **13 passed** |
| Production npm dependency audit | **Failed**: metadata counts 24 high / 13 moderate / 2 low / 0 critical |
| Email fallback reproduction | English content with `html lang="ar-SA"` reproduced |
| Existing local public preview | Home rendered; terms/privacy show pending operator verification |
| UAT public read | Home returned 403; robots response was accessible and managed by the edge. No bypass attempted. |

An initial combined test invocation used the wrong working directory for i18n’s cwd-relative fixtures; it produced ENOENT failures. Correct package-scoped runs passed. The storage package command’s follow-on package-manager failure is recorded above; its Node backup methods subsequently passed directly. Neither issue is presented as an application regression. No type/lint/build certification of a changed application is claimed because no application source changed in this review. No business E2E replay or production restore was run.

## 10. 📋 Practical completion order

1. Fix the dependency gate; implement SES and its provider-specific delivery/feedback semantics.
2. Fix concrete i18n/email metadata and SEO/crawl-policy gaps; make only the small supporting ownership refactors.
3. Complete existing blocked delivered-email checks and run the affected existing business journeys. Add focused lower-level tests for new adapter/SEO/policy behavior.
4. Qualify the chosen R2/B2/Cloudflare/moderation/translation setup, provider budgets, supported Safari/device matrix, and legal/contact operations.
5. Rehearse recovery, alerting, load/soak, and rollback. Record the exact release/configuration and measured limits.
6. Before the 2027 launch, refresh vulnerability/provider-policy checks and review a source-bound release evidence aggregate. Preserve completed passes and failures; rerun based on actual changes and required final matrix rather than repeatedly replaying everything by habit.

**Launch acceptance should be: qualified critical journeys, explicitly closed or accepted gates, recoverable data, observable failures, and a supported release/configuration—not a promise of zero future errors.**

<a id="worldwide-legal-safeguards"></a>

## 11. ⚖️ Worldwide legal and safety safeguards — India-based operator

**Added following the operator's explicit worldwide-launch clarification on 12 December 2026.** This section is a preventive review and a concrete brief for implementation and qualified legal review. It does not certify compliance in every country, establish an entitlement to intermediary protection, or make the platform immune from claims. Appropriate terms, actual safety practices, evidence, business structure, and insurance work together to reduce risk.

### 11.1 What is already present

The platform already has Terms, Privacy, Community Guidelines, Disclaimer, Copyright/DMCA, Grievance, Collaboration, Contest, and AI Transparency pages. The English catalog already addresses user responsibility, independent offline arrangements, content permissions, moderation, appeals, indemnity, and limits on liability. These protections should be reconciled and strengthened, rather than duplicated across new pages.

The normal creator-onboarding schema requires age-18+, terms, privacy, community-guidelines, and public-profile attestations. [`creator-onboarding.repository.ts`](tfpphotographers/apps/api/src/modules/user/repositories/creator-onboarding.repository.ts:94) stores separate server-versioned `PolicyAcceptance` rows in the onboarding transaction. This is real implementation, not merely a policy checkbox in documentation. It remains age attestation, not verified age or identity.

Existing legal cases, private receipt tokens, restricted evidence, administrator MFA, preservation holds, moderation enforcement, account controls, and deadline-warning machinery provide a foundation. They still require staffing, approved procedures, and evidence that the applicable obligations are met.

### 11.2 Additional concrete gaps found

| Finding | Current evidence | Required action |
|---|---|---|
| **Legal draft/live-page drift** | `docs/legal/*.md` are review references; live pages render catalog keys and shared section metadata. The Terms Markdown includes changes/severability and fuller license/claim provisions that the current public Terms section list does not render. Draft/public version dates also differ. | Reconcile every approved clause against the actual rendered page. Keep one authoritative en-US content/version owner and derive review copies or explicitly mark them non-operative. Test Web/native parity. A well-written Markdown file alone does not protect a user-facing agreement. |
| **Unapproved forum in a contest draft** | [`CONTEST_TERMS.md`](tfpphotographers/docs/legal/CONTEST_TERMS.md) names Bengaluru courts, while the operator-wide governing forum remains an unapproved configuration input. | Remove the assumption from the review draft when reconciling it with the approved operator/forum decision. Do not publish a jurisdiction selected by an old template. Regional mandatory rights must remain available. |
| **Returning-user acceptance of material updates is unqualified** | Current-version constants and onboarding acceptance writes exist. Searches of active authentication/middleware/activation paths found no current-policy-version gate for returning users; activation checks role/location. | Define material-change notice, effective-date and renewed-acceptance rules. Preserve old receipts and append new ones. Implement and test the required returning-user flow, while retaining access to privacy rights, legal reporting, and appropriate account-exit controls. Not every privacy notice update requires fresh consent; assess the actual legal basis/change. |
| **Evidence does not fully identify the displayed agreement** | `PolicyAcceptance` records user, policy type/version and acceptance time. They do not themselves archive the exact rendered policy, its content hash, locale/market, and configured operator details. | Retain a versioned approved policy artifact and sufficient lawful acceptance context to reconstruct what was shown. Reuse restricted audit/evidence owners. Do not add unnecessary government IDs, raw payloads, or indefinite tracking. |
| **Acceptance text has no inline policy links** | [`CompactSignupForm.astro`](tfpphotographers/apps/web/src/components/CompactSignupForm.astro:70) uses one required checkbox with plain-text policy names. Legal links elsewhere do not provide an inline link to each named document at this decision point. | Add accessible localized links beside the affirmative control, distinguish terms agreement/privacy-notice acknowledgment from optional processing consent, and verify the actual versions shown before submission. Keep analytics optional. |
| **Contract evidence deletion needs an explicit retention decision** | Account deletion deletes `PolicyAcceptance` rows. Separate investigation/evidence records have other retention/hold owners. | Have counsel approve whether minimal proof must survive for a defined claims/obligation period, under which lawful basis, and how it is secured and erased. Trace whether existing evidence already supplies it. Do not retain everything indefinitely or defeat valid erasure rights merely to avoid possible claims. |
| **Worldwide rights/deadlines are not a country-qualified certificate** | Shared legal-case clocks are category-based, not a complete jurisdiction/authority-order rules engine. A general `Other` request can support manual handling but does not prove every right is fulfilled. | Maintain an applicability/response register, original receipt time, responsible reviewer, effective deadline and audited escalation. Extend the existing case workflow only where needed; do not assume one generic 30-day timer covers all notices or requests. |
| **A copyright policy is not completed safe-harbor commissioning** | Notice/counter-notice and repeat-infringer text exists. An image fingerprint/reupload suspicion mechanism is not a complete copyright notice decision/appeal/registration process. | Qualify notice intake, completeness review, affected-user notice, counter-notice, lawful restoration timing, repeat infringement, records and any required designated-agent registration. Confirm the actual registration and operator eligibility; do not infer them from a page title. |

These findings are separate from the original report's unapproved operator identity, service address, grievance-officer details, provider data-flow review, email delivery, and restoration gates.

### 11.3 Worldwide applicability register — required before an unrestricted launch

An India-based operator can face obligations arising from users, targeting, activity, content, or processing abroad. A language/region picker is not a legal applicability determination or an enforceable geographic restriction. The operator's legal identity remains the same when a user changes language or market. Indian governing-law wording must preserve rights and jurisdiction that mandatory local law protects.

| Scope | Review required | Primary starting point |
|---|---|---|
| **India: user-generated-content intermediary** | Classify the service and assess Section 79 conditions, current IT Rules due diligence, grievance officer/contact publication, notices/orders, urgent content handling, preservation, appeals, and applicable synthetic-media duties. Assess additional obligations if classification/scale changes. No automatic immunity from calling the service an intermediary. | [IT Act](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&filename=a2000-21.pdf&type=actfile), [MeitY consolidated rules](https://www.meity.gov.in/static/uploads/2026/03/0b576f2071694b52e4cd6bb1b6dfab1e.pdf). |
| **India: privacy and 2027 commencement** | Confirm the provisions and dates applying on the actual launch date, notice/consent, rights, security/breach response, children, retention, processor contracts and international processing. The DPDP Rules have phased commencement; do not treat all provisions as having one already-effective date. | [Official DPDP Rules, Rule 1](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf). |
| **India: cyber incidents** | Assess CERT-In coverage; designate an incident contact, synchronize time, retain required logs in the required jurisdiction, and rehearse applicable reporting clocks. Provider log dashboards alone do not establish this. Current directions include six-hour reporting for covered incidents and 180-day rolling ICT logs within India. | [CERT-In directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf), [official FAQ](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf). |
| **EEA: privacy** | Assess GDPR territorial scope for offering services/monitoring, controller/processor roles, lawful bases, rights, security, records, risk assessments, and whether an Article 27 representative is required. Do not assume being small or outside Europe removes the question. | [EDPB territorial-scope guidance](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf), [rights guide](https://www.edpb.europa.eu/sme/be-compliant/respect-individuals-rights_en). |
| **EU: intermediary/platform safety** | Assess DSA scope, hosting/platform classification, relevant small-business exemptions, authority/user points of contact, non-EU representation where required, notice-and-action, decision reasons, complaints and reporting duties. Do not automatically apply every large-platform duty to TFP or assume every small platform is exempt. | [European Commission DSA guidance](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act), [DSA Q&A](https://digital-strategy.ec.europa.eu/en/faqs/digital-services-act-questions-and-answers). |
| **UK** | Assess UK privacy/transfer/representation requirements and Online Safety Act applicability, illegal-content risk, children's access/risk assessment and proportionate age assurance. An “18+ only” checkbox does not itself establish that children cannot access the service. Recheck late-2026/2027 changes at release. | [Ofcom children's-access guidance](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/childrens-access-assessment-duties-under-the-online-safety-act). |
| **United States** | Review copyright safe-harbor conditions and designated-agent requirements where relied on, state privacy-law thresholds, consumer protections, publicity/likeness and child-safety duties, and the boundaries of any intermediary defense. Do not treat a broad liability waiver or another country's agreement as eliminating US claims. | [US Copyright Office Section 512 resources](https://www.copyright.gov/512/), [FTC privacy/security guidance](https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business). |
| **Other offered markets** | Add a country-by-country applicability decision covering privacy, online safety, local contacts/representatives, content notices, age, consumer rules, contests, data transfers/localization and any required service restrictions. Include Australia, Canada, Brazil, Nepal, Singapore and other actual launch audiences. This review does not certify the remaining countries by analogy. | [Australian eSafety regulatory guidance](https://www.esafety.gov.au/sites/default/files/2025-12/OnlineSafetyCodesandStandardsRegulatoryGuidanceDec2025.pdf); obtain the relevant local regulator/statutory sources for each additional market. |

Have Indian technology/privacy counsel lead this review, with relevant local advice for the overseas markets. Document classification, actual applicability, required controls, reviewer, and date. If a country requires controls or representation not yet ready, make an explicit service-availability decision and enforce any necessary limitation; a footer disclaimer is insufficient. This does not authorize a change to current market access.

### 11.4 Policy content to reconcile and approve

The final documents should identify the real operator and fit the actual service. Approve the content below across the canonical en-US master and reviewed translations; do not treat every item as currently missing.

| Document | Required preventive coverage |
|---|---|
| **Terms of Use** | Operator/contact details; affirmative agreement and policy incorporation; eligibility/organization authority; truthful accounts and restriction evasion; user-content rights and a purpose-limited operational license; prohibited conduct; role/relationship boundaries; moderation/enforcement/appeals; service changes, suspension and termination; lawful indemnity and defense procedure; proportionate liability terms with mandatory-rights exceptions; approved governing law/forum; material-change notice; severability, waiver, assignment and survival where appropriate. |
| **Privacy Notice** | Actual data/purpose/lawful-basis map; public profile/indexing visibility; private messages/applications/evidence; people depicted in images; IP/device/location/EXIF treatment; provider recipients and processing locations; international transfers; optional analytics/marketing; retention/deletion/backup/hold rules; rights, identity verification and complaint contacts; children and incident notification. Avoid promising anonymity, total erasure, biometric verification, “no tracking,” or “no third-party sharing” where behavior differs. |
| **Community Guidelines / Acceptable Use** | Harassment, threats, stalking/doxxing, hate, discrimination, scams, extortion, impersonation, fake opportunities, deceptive compensation, spam, malware, scraping, account evasion, IP/privacy infringement, non-consensual intimate imagery/deepfakes, child exploitation/grooming, and other illegal content. Explain reporting, proportionate enforcement and appeals. Define the policy for otherwise lawful images depicting minors; adult account eligibility alone does not settle that separate question. |
| **Disclaimer / Safety guidance** | No assurance of identity, credentials, suitability, legality or offline safety; automated moderation/translation can be wrong; platform role is limited to actual functions; independent due diligence and emergency guidance; public-first meetings, trusted contact and safe transport; no guarantee of work, attendance, payment, storage or availability. Preserve non-excludable rights and the platform's own legal duties. |
| **Collaboration / release notice** | Scope, compensation, expenses, deadlines, editing, credit, usage permissions, releases, cancellation, workplace behavior, permits, insurance, taxes and disputes. App acceptance of a listing is not a model/property release. Obtain applicable subject/rights-holder permissions for intended media use; never treat image upload as unlimited permission from everyone depicted. |
| **Copyright / DMCA** | Required notice information, counter-notices where applicable, privacy implications of forwarding them, decision/reinstatement process, repeat infringement and abuse, designated agent/contact details where required, and separate routing for urgent safety complaints. Do not promise statutory protection before the qualifying conditions are actually met. |
| **Grievance / reporting / appeals** | Named operator/contacts and reviewer backup; accessible reporting by non-members and people depicted; categories/receipt and applicable clocks; urgent abuse escalation; authenticated order handling; decision reasons, appeal routes and permitted confidentiality; record of receipt and actions. Email complaints must enter the same operational workflow with their original receipt time. |
| **AI Transparency** | Actual AI/provider uses, input data, uncertainty, labeling/provenance expectations, prohibited synthetic misuse, human escalation and appeals. No claim that moderation verifies identity, consent, copyright ownership, truth, or legality. Do not add a right to train general models on user media without a separate product/legal assessment and appropriate permission. |
| **Contest-specific rules** | Identified organizer/sponsor, eligible countries/age, dates and timezone, free-entry/fee rules, judging/vote effects, conflicts/ties, prizes/value/delivery/taxes, IP/publicity permissions, cancellation, disputes and mandatory rights. Review contest law before offering prizes across borders. A general “skill-based/free” description does not qualify every worldwide contest automatically. |
| **Cookies/marketing and regional supplements** | Actual optional technologies and withdrawal, sender/preferences/unsubscribe for marketing where applicable, regional mandatory rights and contacts. Transactional login mail and promotional campaigns require separate treatment. Regional supplements should add applicable rights rather than contradict operator identity or the main privacy facts. |

### 11.5 Proposed wording modules — for counsel review and integration

These are concrete working additions for the existing policy owners, not a second publishable policy set. Reconcile them with the existing stronger clauses. Counsel must approve the final wording and any liability cap, indemnity, venue or dispute mechanism for the actual operator and users.

**Role and mandatory rights**

> TFP Photographers provides discovery, communication and content-hosting tools. Unless we expressly enter a separate written agreement, users arrange their own collaborations, payments, releases and offline activities. A moderation result or account status is not a guarantee of identity, ownership, consent, professional suitability or safety. Nothing in these terms excludes rights, remedies, liabilities or platform duties that applicable law does not allow us to exclude.

**Rights, consent and synthetic misuse**

> You may submit content only where you have the rights and lawful permissions required for its upload and intended use, including relevant copyright, privacy, likeness and model/property permissions. You must not submit or request unlawful, exploitative or non-consensual content, impersonate others, or use manipulated or synthetic media to deceive, harass or infringe rights. Ownership of a photograph does not by itself establish permission for every use of an identifiable person's image.

**Operational license**

> You retain the rights you hold in your content. You grant the operator and its contracted service providers the limited permissions reasonably necessary to host, moderate, secure, transform, deliver and display that content for the features you use and to comply with applicable law. Additional advertising, sponsor or promotional use must be covered by clearly disclosed applicable terms or separate permission. Deletion and any necessary retained copies are handled under the published retention and preservation rules.

**Reporting and platform responsibility**

> Users and affected non-users may report suspected illegal content, abuse or rights violations through the published reporting channels. We review notices, may restrict access and preserve relevant records, and provide decisions or appeal routes as required by law. Contact local emergency services for immediate danger. These reporting channels are not a substitute for emergency assistance.

**Material updates**

> We publish the version and effective date of each policy. Where a material change requires notice or renewed agreement, we provide that notice or request agreement before applying the change as required. We retain an appropriate record of the version accepted. Changes do not retroactively expand content permissions without a lawful basis or required permission.

Do not add “you can never sue,” “we have no responsibility in any circumstances,” automatic consent to every future change, an invented damages cap, forced arbitration/class-action waiver, or unrestricted media ownership claims merely for stronger-sounding protection. Their validity and suitability depend on law and facts. A user indemnity also does not ensure a user can pay a claim or cover the platform's own wrongdoing.

### 11.6 Preventive operating controls and evidence

1. **Legal entity and commercial arrangements:** obtain advice on the appropriate Indian operating entity, founder/contractor IP assignments and contracts, authorized signatories, tax/contest obligations and business registrations. Keep the actual operator named consistently in notices, provider contracts and correspondence. Entity choice alone is not a litigation shield.
2. **Risk transfer:** assess cyber/privacy, technology errors-and-omissions and media liability insurance with a broker, including user-content/IP claims, overseas defense costs, territorial exclusions, deductibles, incident vendors and notification conditions. Do not assume a generic policy covers all these risks.
3. **On-call safety operations:** assign trained primary/backup reviewers and an urgent escalation path across time zones. Exercise intimate-image abuse, impersonation, threats, suspected child exploitation, scams and stalking reports. Automated queues do not substitute for applicable human-response obligations.
4. **Child safety:** document age/access risk, proportionate age-assurance decisions and underage-account response. Train authorized staff in secure evidence handling and mandatory reporting, including applicable Indian POCSO obligations. Never ask ordinary users or reviewers to download, circulate or email suspected child-sexual-abuse material as proof. Use approved restricted reporting/preservation channels. [Official POCSO Act, Section 19](https://www.indiacode.nic.in/bitstream/123456789/14753/1/pocso.pdf).
5. **Notices/orders:** verify authenticity, authority, target, scope and deadlines; preserve required evidence; make the necessary removal/disclosure decision through authorized personnel; notify affected users where lawful. Distinguish an ordinary private complaint from a qualifying court/authority order. Do not disclose someone else's data solely because an email claims to be from police or a lawyer.
6. **Copyright operations:** maintain the approved repeat-infringer process and required registration/contact details. Track notices, evidence, notifications, counter-notices and permitted restoration. Do not automatically restore content subject to a separate safety restriction when a copyright counter-notice arrives. [US Copyright Office conditions](https://www.copyright.gov/512/).
7. **Evidence that can support a defense:** preserve the approved policy artifact, lawful acceptance receipt, creator-authored agreement snapshot, relevant notice/decision, exact media identifiers, integrity hashes and action/audit history under restricted access. Preserve original receipt times for email intake. Use purpose-specific retention, active holds and reviewed release; no retroactive fabricated consent or undocumented record edits.
8. **Privacy fulfillment:** maintain a data/purpose/recipient/retention register and procedures for access, correction, deletion, objection, restriction, portability and complaints where applicable. Include non-members whose data/images appear on the platform. Verify authority with proportionate information; retain an auditable outcome. An export must not expose reporters, counterpart private messages or another person's evidence by default.
9. **Provider contracts and transfers:** review SES/AWS, R2/Cloudflare, B2, moderation/inference routes, Axiom, Sentry and other actual recipients for processing terms, subprocessors, locations, incident notice, deletion and exit. When international-transfer safeguards are required, document the actual applicable mechanism and assessment. ZDR flags and “we use encryption” do not replace those arrangements. [EDPB transfer guide](https://www.edpb.europa.eu/sme/be-compliant/international-data-transfers_en).
10. **Incident response:** assign detection, containment, evidence, legal assessment, reporting, provider coordination and user communication owners. Rehearse relevant regulatory clocks separately; do not hardcode one country's deadline into a worldwide incident playbook. Verify required Indian log availability/location and recovery with redacted fixtures.
11. **Claims and public promises:** review badges, moderation labels, SEO descriptions, onboarding text, contest claims, emails and marketing alongside legal pages. Remove unsupported promises such as “verified identity,” “safe creators,” “guaranteed payment,” “all images legally approved,” “zero risk” or “fully compliant worldwide.” Do not rely on a footer to contradict prominent product claims.
12. **Translation/accessibility/change management:** one approved en-US legal master, controlled market supplements, reviewed legal translations, accessible document links and retained historical versions. Do not auto-translate and label unreviewed legal text approved. Reassess the register when countries, paid features, minors policy, AI, data purposes or providers change, and immediately before the 2027 release.

### 11.7 Legal/safety verification to add or extend

| Verification | Required discriminating result | Placement |
|---|---|---|
| Affirmative signup agreement | Unchecked/missing/false consent is rejected in UI and API; each named policy is reachable before submission; stored versions come from the server; analytics remains optional. | Extend existing onboarding/security coverage and focused contracts. |
| Material policy update | Historical receipt remains; required notice/new agreement is shown to returning users; a client cannot forge acceptance of another version; appropriate reporting/privacy/exit controls remain available. | New focused update-flow coverage once the flow is implemented. |
| Exact policy reconstruction | Accepted version resolves to the preserved approved text, locale/market and operator configuration; published Web/native text matches that version. | Registry/renderer/evidence contracts; representative real UI readback. |
| Non-member rights/reporting | A person depicted or affected can report without creating an account or accepting terms; private receipt access remains isolated and abuse-limited. | Extend existing grievance/privacy cases. |
| Urgent illegal-content handling | Exact target is restricted when required, independent/cached public access is retired, unrelated content survives, minimum evidence is protected, and escalation/decision is audited. | Existing moderation/media cases plus operator drill; harmless synthetic fixtures only. |
| Copyright and appeal | Notice/counter-notice completeness, actor notices, repeat history, review and lawful restoration are recorded; unrelated safety holds remain effective. | Focused operator/integration coverage; existing reporting/appeal UI where applicable. |
| Privacy/consent/retention | Rights requests verify the requester; exports isolate other people; withdrawal stops applicable optional processing; eligible erasure includes providers/caches while justified holds and backup limits are accurately handled. | Existing privacy, consent, deletion and storage coverage, extended by actual gaps. |
| Cross-border/incident operations | Each applicable jurisdiction has an approved owner/clock/representative decision; delivered escalation and safe retrieval of required records are demonstrated. | Release/operations evidence, not a green ordinary-browser test. |

Existing legal E2E cases prove important request/receipt and classification behavior. They do not themselves prove legal enforceability, appointed representatives, regulator registration, insurance, timely human action or worldwide compliance.

### 11.8 Legal launch acceptance checklist

- [ ] Real operator/entity/address, officer and contacts approved and published consistently.
- [ ] Country-by-country applicability register reviewed for the intended worldwide offering; required registrations/representatives and availability decisions completed.
- [ ] Canonical en-US policies and rendered pages reconciled; unapproved forum assumption removed; appropriate local-rights supplements reviewed.
- [ ] Actual signup and returning-user material-update acceptance/version evidence qualified.
- [ ] Lawful retention/deletion of agreement, complaint, media and security evidence approved and tested.
- [ ] Copyright, urgent safety, child protection, authority-order, appeal and privacy procedures staffed and rehearsed.
- [ ] Provider contracts/data flows/transfer safeguards and disclosure accuracy reviewed, including SES and R2.
- [ ] Incident response, applicable reporting clocks and required log availability demonstrated.
- [ ] Worldwide contest rules, promotional permissions and public claims reviewed against actual features.
- [ ] Appropriate entity/contracts/insurance decisions recorded; final Indian and relevant overseas legal review completed before publication and launch.

**Historical audit status before implementation:** preventive legal/safety requirements and proposed modules added; public policies, registrations, appointments, insurance, service restrictions and legal approval remain pending. No public policy or application source was changed by this follow-up.


## 12. Implemented launch candidate — 12 December 2026

**Branch:** `codex/launch-readiness-20261212` in `tfpphotographers`. Main implementation: `cd4d44568`; exact acceptance-wording follow-up: `59bc15053`. This is a focused implementation of the nine authorized workstreams. Existing adapters, the notification outbox, the maintenance lifecycle, shared policy/configuration owners and browser harness remain the architecture. No new queue, hosted template system or production service was introduced.

### Implementation status

| Workstream | Implemented | Qualification still required |
|---|---|---|
| Dependencies | Patched affected dependencies and Vitest; legacy React Native/rimraf glob call shapes use a small tested boundary over patched glob. Audit reports **0 critical/high/moderate/low**. | Repeat the audit at release; findings can change. |
| SES | SES v2 adapter, default AWS credential chain, bounded requests, SDK retry disabled, configuration-set tagging, exact regional SNS signature-v2 verification and bounded certificate fetches, signed subscription confirmation, durable permanent-bounce/complaint suppression. Suppression-store failure prevents submission and allows a safe retry. | Actual SES account, sender/DNS, production access, IAM, event destination, quotas and inbox qualification. |
| Retry safety | Notification rows retain provider identity. A provider change, unknown legacy provider or uncertain SES submission requires review. Existing Resend retries remain within its deduplication window. No blind failover. | Drain/reconcile existing pending deliveries before cutover; do not mark uncertain sends delivered without provider evidence. |
| Seven delivered-email cases | All seven existing case IDs now have executable cases in `tests/e2e/human/delivered-email.human.spec.ts`. A finite Gmail reader records actual recipient/time-bound inbox receipts separately from console capture. Cooldown is tested before waiting for SMTP delivery. | **These seven live-provider cases have not been executed.** They belong to `human-target`; ordinary local console runs cannot qualify them. |
| Sitemaps | Index plus bounded static/collection shards, complete pagination beyond the old 5,000-profile cutoff, protocol byte/URL checks, validated pagination and item identities, explicit 503/no-store on upstream failures. SEO tooling traverses index children. | Target-host crawl and Search Console commissioning. |
| Indexing | Indexing requires both a production build and explicit production target. UAT/unknown targets and explicit local production previews are noindex; robots is generated from the same target policy. Container target is explicit. | Verify effective deployed bindings and headers. |
| Legal SSOT | en-US master catalog plus shared document/version metadata. Stronger relevant draft clauses were reconciled into that owner. Nine Markdown copies are generated and checked with `legal:generate` / `legal:check`; interface locale no longer invents operator jurisdiction. | Operator identity, competent forum, reviewed translations where legally required and qualified legal approval remain pending. Code does not provide immunity from claims. |
| Policy updates | Authenticated review/accept routes, Web/native review, inline policy links, protected-write gate, stale-snapshot rejection, historical content-addressed snapshots and minimal acceptance receipts. Snapshots include the exact onboarding/review acceptance wording, displayed from the server on Web/native. Concurrent inserts are atomic. Account closure starts the configured retention period; active holds prevent retirement. Existing scalar consent metadata stays synchronized. | Approve the wording, material-version release procedure and retention period before publication. |
| Maps | Public Nominatim reverse requests share Redis admission and cache across API instances. A store outage fails closed; production without shared coordination does not call the public endpoint. Public autocomplete remains prohibited. | Check effective shared-store binding and provider capacity at commissioning. |
| Tests/tooling | WebKit project and all-browser orchestration/report admission, focused policy/SEO/SES tests, consistent storage launcher, production container forwarding and configuration-doctor checks. Existing authorization and quota assertions remain. | Full final-release browser matrix, privileged/device gates and production-host acceptance are separate. WebKit engine coverage is not physical Safari/iPhone certification. |

### Verified results

| Executed check | Result |
|---|---:|
| API suite excluding the independently isolated outbox file | **269 files / 1,687 tests passed**, no skipped tests |
| PostgreSQL outbox suite on its admitted clean task database | **5 passed** |
| Web unit suite | **1,069 passed** |
| Native unit suite | **816 passed** |
| i18n suite | **145 passed** |
| Shared contracts | **322 passed** |
| Email package, including real RSA verification and actual SDK retry behavior | **41 passed** |
| Storage and backup suites | **66 + 13 passed** |
| Configuration package | **129 passed** |
| Focused browser integration: Chromium, Firefox and WebKit | **9/9 passed**, zero retries; includes responsive legal pages, running sitemap/API, visible app-issued TEST OTP, returning-policy acceptance and a protected preference write |
| Architecture checks | **47 passed** |
| Human harness/orchestration checks | **125 passed** |
| Strict human source guard | **45 specs, 249 implemented definitions, 67 Web sources and 51 API route sources admitted** |

Source admission is not runtime certification. The browser integration used dedicated local TEST actors and console OTP, and does not prove email delivery. The policy snapshot hash also passes a PostgreSQL JSONB round-trip check using the existing canonical evidence-hash owner. The earlier failing attempts remain private; they were not relabelled as passing. Valid business API fixtures now explicitly include current acceptance; policy-negative fixtures remain unaccepted. The suite also exposed stale moderation-v2 mocks, gallery argument/missing-query mocks and worker-target metadata; those fixtures were repaired while retaining actual assertions and worker execution.

The final acceptance-wording follow-up passed the four PostgreSQL policy checks, three native interaction checks, shared build, Web/native type checks, API/Web builds, lint, legal-copy consistency and a fresh **9/9** browser run. The broader suites above ran before that small follow-up; they were not replayed or represented as a new full-source run.

Private execution evidence is under `/tmp/tfp-launch-browser-private` (final passing browser attempt06) and `/tmp/tfp-launch-*.log`. These temporary paths are diagnostic receipts, not a durable production certificate. Existing ordinary/UAT DBs, browser profiles and evidence were preserved. Only task-owned local databases received additive migrations; no reset, provider purchase, scheduled monitor, production deployment or production route activation occurred. Task-owned launch previews were stopped after verification.

### Required rollout steps

1. Apply all three additive migrations before the new API/worker: `20261212150000_email_feedback`, `20261212151000_policy_snapshots`, `20261212152000_email_delivery_provider`. Keep existing history and data.
2. Publish the approved operator details, forum and policy wording from the en-US master; select the approved retention period. A material policy change must bump the owning version. Generate/check the review copies.
3. Commission SES using the maintained provider inventory. Configure the event destination to the exact dedicated SNS topic with signature version 2. Runtime needs send permission for the intended identity/configuration set; prefer a workload role. Optional environment credentials are forwarded only to API/worker containers.
4. Reconcile nonterminal legacy/provider-mismatched notification rows before switching providers. Suppression is shared across real transports. A complaint is never automatically cleared by a later delivery or bounce.
5. Use run-owned registered recipient accounts, one unused signup address and a dedicated inbox for the seven delivered-email cases. Start `scripts/qa/read-email-inbox.mjs` with `E2E_GMAIL_ACCESS_TOKEN` (read-only), `E2E_INBOX_RECEIPTS_FILE` and `E2E_EMAIL_RECEIPT_REQUEST_FILE`; keep all files private. Provide `E2E_DELIVERED_EMAIL_ACCOUNTS_FILE`, mapping each of the seven case IDs to its own `{email, displayName}`. The reader is finite; it does not alter mail. Execute the selected `human-target` lane through the existing target runner and retain the actual receipt/report evidence.
6. Run the full release candidate matrix on the intended target, including WebKit on a normally trusted endpoint. The private Chromium/Firefox tunnel certificate mechanism is explicitly unsupported for WebKit; certificate verification is retained.

The focused local policy upgrade lane is reproducible through `scripts/qa/prepare-launch-policy-fixtures.mts`, `playwright.launch-readiness.config.ts` and `scripts/qa/run-launch-readiness-e2e.sh`. It requires an explicitly isolated loopback `tfp_launch_browser_test_*` database, console delivery, private actor/capture/report bindings and already running previews. It does not reset a database or substitute for strict human / delivered-email certification.

**Remaining release blockers:** live SES/inbox qualification for the seven cases; approved legal/operator inputs; final target/browser/device/host gates already listed in the maintained readiness checklist. There is no claim of 100% full-platform E2E or public-launch approval from these scoped passes.

### Mailbox configuration follow-up — 12 December 2026

Public address defaults are centralized in `packages/shared/src/email-addresses.ts`.
The existing environment variables override them for API/Web and native builds.
Transactional messages now inherit a default `EMAIL_REPLY_TO` (configured support
when blank), while explicit message overrides and retry/provider identity survive.
Header/address validation uses safe error identifiers. Nominatim identification
uses the same configured support address. Native public contacts consume Expo
build configuration; the DMCA directory uses the legal recipient. Five obsolete
translated address keys were removed from all 95 language catalogs.

The [provider inventory mailbox table](tfpphotographers/docs/operations/PROVIDER_AND_SERVICE_INVENTORY.md#mailboxes-and-address-ownership--12-december-2026)
lists one sending identity and five monitored receiving aliases. They are planned
addresses, not newly created mailboxes. No receiving-mail provider or production
binding was changed. No new schema, queue, inbox service or recurring task was added.

Validation: email 42, configuration 129, shared 324, i18n 145, Web 1,069 and native
817 tests passed; architecture 47 and doctor 17 passed. Web/native types, API/Web
builds, E2E types, changed-file lint and legal-copy consistency pass. Targeted API
email/feedback/delivery checks passed; the policy file first timed out under the
concurrent workload, then passed all four unchanged tests in isolation. The earlier
native run also exposed a test-only Expo mock issue, corrected before its full pass.
Final browser evidence under `/tmp/tfp-launch-browser-private/mail-config03` has
3/3 C/F/WebKit passes with alternate support/privacy contacts in en-US and Hindi,
including screenshots inspected at phone width. Initial browser import/selector
failures remain in the preceding private attempts. Desktop browser access was
unavailable; this is automated browser and screenshot evidence, not a manual
native-device or live inbox-delivery certificate.

## 13. Four-commit verification and E2E follow-up — 13 December 2026

Fix commit: `c83fe8aa7` on `codex/launch-readiness-20261212`.

Reviewed `25f2c54f5`, `cd4d44568`, `59bc15053` and `d59806724`, including direct
callers/configuration, migrations, policy evidence, mail routing/feedback/retries,
SEO pagination/indexing, Nominatim coordination and browser tooling. No replacement
architecture or new production service is proposed. Fresh dependency audit: zero
critical/high/moderate/low findings.

Four confirmed gaps received narrow fixes:

1. Web policy navigation intercepted public privacy/grievance/contact/terms and
   first-time onboarding. Red-before-green middleware checks reproduced five
   incorrect 303 responses. Returning-user review now gates protected navigation
   and login; first-time creators use their existing current-snapshot onboarding
   agreement. Native reporting/onboarding routes also remain accessible.
2. Shared ordinary/saved-session E2E authentication did not complete a required
   returning-user policy form. One visible-UI helper now validates the displayed
   hash and affirmative control, submits it and waits for the intended destination.
   Existing signup helpers assert current hash and inline links. Delivered-email
   cases reuse the same helper; no API/session bypass or new business case ID.
3. Combined certification still scheduled six slots despite four-browser ledger
   requirements. It now schedules eight local/UAT slots. WebKit UAT uses normal
   public HTTPS trust, with health admission; private API verification remains.
   Chromium/Firefox retain their existing browser transport. No TLS bypass added.
4. A certificate response body interruption escaped as an invalid SNS message.
   A failing stream test reproduced this. It now maps to verification-unavailable
   and the existing 503 response, while tampering and oversize rejection remain.

Validation: Web **1,075**, native **821**, email **43**, focused API **13**, source
policy guard **91**, launcher/target checks **58** and architecture **47** pass.
Types, builds, lint, shell syntax and legal-copy consistency pass. The isolated
C/F/WebKit browser lane passes **12/12**, including new signup, returning acceptance,
public legal access, sitemap and configured contact links. Evidence is under
`/tmp/tfp-launch-browser-private/review13`; original red checks are retained in
`/tmp/tfp-four-review-*-before.log`. The focused browser lane uses console OTP and
dedicated local TEST data. It does not prove external delivery or a full ordinary,
UAT, physical-device or production-host matrix. Existing ordinary/UAT profiles,
data and evidence were not reset; no deployment or full business replay occurred.

### Supported start commands

Run from `tfpphotographers`, after checking that no conflicting run owns the ports
or profiles:

```bash
# One local Chromium child. This deliberately resets the admitted local TEST DB.
bash scripts/pnpm-node20.sh test:e2e

# One UAT Chromium child. Creates run-scoped records; does not reset UAT.
bash scripts/pnpm-node20.sh test:e2e:human:uat

# Four local browser children, each with an isolated local TEST reset.
bash scripts/pnpm-node20.sh test:e2e:human:all-browsers
```

A single child or local-only run cannot certify the full local/target browser
product. For diagnostic execution, `E2E_SKIP_RELEASE_VERIFY=true` suppresses only
the aggregate certificate check; test assertions, reporting and failures remain.
UAT requires the intended migrated release, working SSH/environment bindings,
provider capacity/quota readiness and private OTP/inbox inputs. The seven real
email cases additionally require their controlled accounts and actual inbox
receipts. Current UAT source/provider readiness has not been commissioned by this
review. Full combined certification is `bash scripts/qa/run-human-web-certification.sh`
after its prerequisites pass; it requires matching deployed UAT HEAD and the live
proof inputs. It performs isolated local resets, so do not use it as a read-only
status command. `bash scripts/pnpm-node20.sh qa:e2e:status` is read-only.

## 14. Configurable quotas and requested fresh Chromium run — 13 December 2026

The operator stopped the two setup-only local attempts and requested a fresh
latest-main build, one local Chromium TEST reset to admin only, fresh UI-authenticated
profiles and all **167 ordinary Chromium blocks**, without retaining those two
attempts' results. Neither stopped attempt executed a business test. UAT and
production are outside this reset; no local DB/storage backup is requested.

The **249 business use cases** are contracts mapped into human UI journeys across
45 files. Current exact collection maps the 167 ordinary blocks to **221 business
contracts across 39 files**. A block can verify multiple contracts, so 167 is an
execution-block count. The 11 privileged/device
gates and seven real delivered-email cases are outside this ordinary selection.
Definitions and collection do not establish runtime passes or external delivery.

Creation limits and traffic capacity remain configurable through their existing
environment owners. The local harness now preserves configured limits. Local/UAT
FREE allowances are 8/month and 4/active; UAT's actual process values were checked
read-only. Local global rate capacity remains 100,000. Production was not changed.
See the [capacity and reset semantics](tfpphotographers/docs/operations/PROVIDER_AND_SERVICE_INVENTORY.md#e2e-capacity-and-creation-allowance--13-december-2026)
for the exact configuration, monthly UTC boundary and production-test restrictions.

Shared en-US quota copy now supplies the configured usage, exact renewal time,
active-slot action and deletion semantics. Web/API policy caches cannot retain
the old monthly allowance across the reset boundary. The existing quota journeys
assert renewal copy and retain enforcement, stale-form denial and persistence checks.
PostgreSQL checks verify month rollover leaves active usage intact. The focused
C/F/WebKit lane passes 12/12, including the phone-width exhausted-allowance screen.

Verification before the fresh run: Web 1,075, native 821, shared 329, i18n 145,
strict-human guard 91 and architecture 47 pass; API/Web builds, Web/native/E2E types,
changed-file lint and legal-copy checks pass. The broad API run passed 1,687/1,688;
the remaining telemetry timeout inherited the larger development traffic allowance.
Its test now sets a small isolated limiter value without changing application
quotas. Corrected telemetry/cache checks pass 9/9; independently isolated outbox
checks pass 5/5. All 212 strict-human architecture/launcher checks pass. Startup and admin provisioning are not
business passes; use the canonical status/watch command for actual progress.

Actual restart: product main `adbeed8c9` passed a full rebuild before the single
reset. Provider and DB capacity admission pass. At 03:03:18 UTC the baseline was
verified as 1 admin / 0 business / 0 media / 0 moderation. Controller 50651 owns
fresh UI authentication and the 167-block selection; the API process confirms
the configured 8/4 allowances and unchanged 100,000 global limit. No ordinary
business pass is inferred from those prerequisites. Read current progress with
`bash scripts/pnpm-node20.sh qa:e2e:watch`; the private source-bound status is
`/private/tmp/tfp-local-chromium-main-fresh-20261213-7j7eh36b/status.json`.

### Stopped source-drift run and corrected isolation

The above attempt subsequently stopped at 0 passed / 40 failed / 127 not completed.
This is not 40 independent application regressions: 91 language catalogs changed
during the first journey, invalidating the frozen inputs. Restoring their committed
bytes in memory exactly reproduces the run's original input hash; the working-tree
translations were not altered. The source guard stays enforced. Main `2a17a657e`
preserves the exact safe error through persistence verification; subprocess/contract
25, harness 212, guard 91, E2E types and lint pass.

The operator authorized repair and a complete restart. The new controller rebuilds
a separate clean checkout of main, checks providers/capacity, performs the scoped
local admin-only reset, authenticates fresh profiles normally and selects the same
167 ordinary Chromium blocks. Quotas remain configurable and unchanged. It stops
at a failure for diagnosis rather than cascading through an invalid run. Current
status: `/private/tmp/tfp-chromium-rca-restart-20261213-u5b7hli1/status.json`.
Read the [canonical RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#local-chromium-source-drift-and-requested-restart--13-december-2026)
and canonical status/watch output for actual progress; no full pass is inferred.

### Genuine regional-translation failure found after isolation

The corrected isolated run passed 36 blocks, then failed creator publishing because
Hindi content never appeared within the unchanged 180-second deadline. No Hindi
job existed: canonicalization stored India-authored English content as en_US / US,
using the master catalog's country as author geography. Main `1c68578cc` retains
en-US as master while preserving the actual region and honoring the stored source
locale in translation plans. Same-language country aliases no longer create
redundant translation jobs. The fix is shared by opportunities/events/contests;
no new queue, schema, provider, quota bypass or weaker E2E assertion.

Four regressions were reproduced before the fix. The exact failed real-UI journey
then passed 1/1 in 55.7 seconds, zero retries/skips, on preserved local data. Stored
metadata en_US / IN and the completed primary hi_IN request confirm actual routing;
Computer Use verified the rendered Hindi page. API 1,692 + isolated outbox 5, Web
1,075, native 821, shared 330, i18n 145, harness 212 and guard 91 pass. A fresh full
167-block restart on committed main is required; 36 passing blocks plus a focused
pass are not combined into an all-pass certificate. See the [canonical RCA](tfpphotographers/docs/operations/HUMAN_E2E_FAILURE_RCA_2026_12_07.md#master-locale-geography-and-missing-translation-jobs--13-december-2026).
