# Safe Incremental Refactor Plan (from EXPERT_REVIEW.md)

Approach: **Zero-regression strangler refactor**. Every phase touches isolated files, preserves all public prop/store contracts, passes `tsc -b` + `vitest run` + `vite build` + `pytest`, and commits cleanly before next phase.

## Phases

| Phase | Items | Goal | Safety Guard |
|---|---|---|---|
| 1. Bug Fixes & Safety | B1, B2, B3, B4, B5, B6, C3, C7 | Fix multi-file upload stale closure, modal reset wipe, sync publish close, module-level taluk sort, ISO seed timestamps, storage quota warning, backend `utc_now` reuse | Existing 28 Vitest + 30 Pytest must stay 100% green |
| 2. Core Deduplication | C1, C2, C4, C5, C6, U1 | Extract `usePersistentState`, `newId`, `draftToPostPayload`, `DEFAULT_DISTRICT`/`createDefaultGeo`, flat geo search index; remove `ComposerAction` indirection; add draft delete confirm | Identical localStorage keys so existing user data never lost |
| 3. UI Primitives & Notifications | D1, Spec §13.6 | Add `components/ui/Primitives.tsx` (`Card`, `Button`, `Badge`, `Chip`); add `pushNotification` to `useAppStore` and fire on post publish | Additive only; adopt incrementally |
| 4. Bundle Split & Proximity | T6, Spec §12 | Lazy-load sub-modules inside `SectionHubs.tsx` (fix 650 kB chunk warning); wire `haversineKm` proximity sorting for service discovery | Verify Vite chunk sizes & Suspense fallbacks |
| 5. Safety Tests & Audit | T4, B1-B6 tests | Add `refactorSafety.test.ts` + fixtures; verify full frontend + backend suites and production build | 0 TS errors, 0 failing tests |
