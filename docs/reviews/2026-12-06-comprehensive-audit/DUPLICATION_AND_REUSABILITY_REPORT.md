# Duplication and Reusability Report

## Duplicate Code and Consolidation Matrix

| ID | Duplicate Implementations | Locations | Existing Shared Alternative | Recommended Consolidation | Estimated Reduction |
|---|---|---|---|---|---|
| `DUP-001` | Local `deny()` HTTP error helper | `tfpphotographers/apps/api/src/modules/quick-request/quick-request.routes.ts:79-81` | `sendError()` in `apps/api/src/utils/http-errors.ts` | Replace `deny(reply, ...)` calls with `sendError(reply, ...)` | ~10 lines + uniform error contract |
| `DUP-002` | Repeated N+1 `publicEntityMedia` avatar/collage resolution loops | `message.routes.ts:40-55,82-98`, `search.query.ts:56`, `event-read-routes.ts:111`, `contest-read-routes.ts:93`, `opportunity-read-routes.ts:193`, `user-activity-routes.ts:138` | `MediaDeliveryQuery` (`media-delivery-query.ts`) | Add `publicEntityMediaBatch()` to `MediaDeliveryQuery` and reuse across all 6 list endpoints | ~60 lines + eliminates 2×N queries |
| `DUP-003` | Duplicated fallback secret expression in session plugins | `tfpphotographers/apps/api/src/plugins/session-security.ts:28-29,36-37` | Single helper in `session-security.ts` | Extract `resolveRuntimeSecret(primary, secondary)` helper | ~6 lines |
| `DUP-004` | Modal/dialog close-button markup across 9+ Astro dialogs | `ConfirmDialog.astro:12`, `ReportModal.astro:38`, `CountryModal.astro:29`, `AuthModal.astro:29`, `AdminOverlayLayout.astro:15`, `ContestSubmissionLightbox.astro:32`, `AdminDialogs.astro` | None (shared `ModalShell.astro` / `ModalCloseButton.astro` recommended) | Introduce `ModalCloseButton.astro` (and `ModalShell.astro` for standard dialogs) | ~120 lines + consistent 44px touch target |

---

## Reusable Component Opportunities

| ID | Current Components | Locations | Similarities | Meaningful Differences | Recommended Shared Component |
|---|---|---|---|---|---|
| `UI-001` | `ConfirmDialog.astro`, `ReportModal.astro`, `CountryModal.astro`, `AuthModal.astro`, `CreateHubModal.astro` | `tfpphotographers/apps/web/src/components/*.astro` | `<dialog data-modal aria-modal="true">`, backdrop `[data-close-modal]`, close `<button>` with `<Icon name="close">` | Distinct inner form/body content and modal IDs | `ModalShell.astro` (wrapper with backdrop, close button, title slot) |
| `UI-002` | Raw `<button>` elements (50+ occurrences) | `SiteHeader.astro`, `AdminPanels.astro`, `ReusableGallery.astro`, `CreateHubModal.astro`, `submissions/[submissionId].astro` | Action/toggle/nav buttons | Icon-only close/nav triggers vs primary/secondary CTA buttons | Use `Button.astro` for standard actions; `IconButton.astro` / `ModalCloseButton.astro` for icon-only controls |
| `UI-003` | `events/[slug].astro`, `contests/[slug].astro`, `opportunities/[slug].astro`, `profile/[username].astro` | `tfpphotographers/apps/web/src/pages/*` | Already reuse `DetailSplitHero`, `DetailInfoGrid`, `DetailTabNav`, `ReusableGallery` | Domain-specific API loaders and action forms | Extract SSR data loaders & view-model mappers into `apps/web/src/features/<domain>/` |

*(Note: `ContestSubmissionsGallery.astro` was inspected and confirmed to already delegate to `ReusableGallery.astro` and `DetailMediaEmptyState.astro` — not duplicated.)*
