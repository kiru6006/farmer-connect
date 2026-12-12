# Uzhavar Uravu — Multi-Level Expert Review

Date: 2026-12-12 · Scope: architecture, design, code, tests, docs. Security + cloud deploy out of scope (demo app, GitHub Pages only).

Codebase: ~17k LOC. Web 4 deps (react, react-dom, lucide, recharts) — lean. API FastAPI in-memory stores. 8 Vitest files / 28 tests, 10 Pytest files / 30 tests.

Verdict: features broad, foundation fragmented. Each phase bolted new store + master + router + module without merging into shared core. Biggest win = consolidation, not new features.

Severity: 🔴 fix first · 🟡 should fix · 🔵 nice.

---

## 1. Architect

| # | Sev | Finding | Fix |
|---|---|---|---|
| A1 | 🔴 | Frontend never calls FastAPI. 4 React Context stores hold own seed data in `localStorage`; backend has parallel seed data in `*_db.py`. Two sources of truth, drift guaranteed. | Pick one for demo: frontend-only (delete API from Pages story) or thin `api/` client with localStorage fallback. Document choice in HLD. |
| A2 | 🔴 | Geo data duplicated 3×: [geo_db.py](../apps/api/src/modules/geo_db.py), [tnGeoMaster.ts](../apps/web/src/data/tnGeoMaster.ts), plus hardcoded Dharmapuri/Krishnagiri strings in `pilotData.ts`, `employmentMaster.ts`, `exchangeMaster.ts`, `useServicesStore`, `useLegalStore`, `useExchangeStore`. | Single JSON `data/geo/tn_geo.json` imported by both Python (`json.load`) and TS (`import ... with { type: 'json' }`). Stores reference `districtId`, not names. |
| A3 | 🔴 | Two location models coexist: `DistrictKey = 'ALL'\|'DHARMAPURI'\|'KRISHNAGIRI'` in [domain.ts](../apps/web/src/types/domain.ts) + `GeoSelectionValue` (38 districts). Feed still branches `district === 'KRISHNAGIRI'`. Spec: "all modules consume central master" — not met. | Replace `DistrictKey` with `districtId: string` from geo master. Migrate stores' `district: string` → `geo: GeoSelectionValue`. |
| A4 | 🟡 | Provider pyramid in [App.tsx](../apps/web/src/App.tsx) (5 nested contexts). Any store change re-renders whole tree. | Single `zustand` store with slices, or at least combine into `DataProvider`. Spec mentions Zustand anyway. |
| A5 | 🟡 | Backend routers named by release (`r2_router`…`r5_router`) not domain. | Rename to domain (`relief_router`, `fpo_router`, `ai_router`). |
| A6 | 🟡 | Post model split: `ExchangeFeedPost` (feed), `ServiceRequest`, `AgriQuery`, `Job` — feed re-assembles 6 sources into `UnifiedFeedCard` in component body. | Move to `selectors/feedSelector.ts` (pure fn, testable). One `Post` base type with `kind` discriminator. |
| A7 | 🔵 | Two voice parsers (`voiceParser.ts`, `serviceVoiceParser.ts`) + speech code in `RichTextEditor` + `UzhavarExchangeModule`. | One `lib/voice.ts`: `recognize()`, `speak()`, `parseIntent(domain)`. |

## 2. Designer / UX

| # | Sev | Finding | Fix |
|---|---|---|---|
| D1 | 🟡 | Card markup `rounded-2xl border border-slate-200 bg-white p-4` repeated **92×**. Buttons, chips, badges similarly copy-pasted. | `components/ui/`: `Card`, `Button` (variant primary/secondary/danger), `Chip`, `Badge`, `Field`. ~30% JSX drop. |
| D2 | 🟡 | Bilingual via inline `lang === 'ta' ? '…' : '…'` everywhere (hundreds). No missing-translation detection. | `i18n/ta.ts`, `i18n/en.ts` + `t(key)` hook. Type keys so missing = compile error. |
| D3 | 🟡 | CreatePostModal: 9 categories × hand-written field blocks. Also inline styles for errors repeated per field. | Config-driven fields: `fields: [{key, type, required, unit?}]` in `POST_CATEGORIES`; one `<DynamicField>`. Validator derives from same config → kills `validatePostDraft` if-chain. |
| D4 | 🔵 | Mixed English-only strings in Tamil mode (MyFarm "Saved Drafts", "Confirm Delete", validation messages, MediaUploader errors). | Covered by D2. |
| D5 | 🔵 | Rich text uses custom markdown subset; user sees `**` syntax in textarea. Acceptable for demo; note it. | Keep; add hint line "**bold** · - list". |

## 3. Developer (code quality)

### Duplicate code
| # | Sev | Where | Fix |
|---|---|---|---|
| C1 | 🔴 | localStorage load/save pattern identical in 4 stores (`loadServices`, `loadLegal`, `loadInitial`, `loadExchange` + `useEffect setItem`). | `usePersistentState<T>(key, initial)` hook — ~60 LOC removed. |
| C2 | 🔴 | `addPost` payload builder copy-pasted **4×** (Feed draft, Feed publish, MyFarm draft-new, MyFarm publish-new) + 2 `updatePost` variants. | `draftToPost(draft, status)` in `postComposerConfig.ts`. MyFarm + Feed call one `savePost(draft, status, editingId?)`. |
| C3 | 🟡 | Default `specs` object literal duplicated in `buildInitialDraft` + `handleCategorySwitch`. | `const DEFAULT_SPECS`. |
| C4 | 🟡 | `TN_38_DISTRICTS.find(d => d.id === 'TN-D-DHARMAPURI')!` repeated (Feed, MyFarm, Modal, tests). | `DEFAULT_DISTRICT` export + `defaultGeo()` helper. |
| C5 | 🟡 | `searchGeoLocations` has 5 near-identical loops (district/panchayat/habitation/taluk/ulb). Python `search()` same. | Build flat index once `[{type, rec, haystack}]`, single loop. |
| C6 | 🟡 | `Date.now().toString(36)` ID gen 21×. | `lib/id.ts newId(prefix)`. |
| C7 | 🟡 | `_utc_now` in `geo_db.py` duplicates `core/store.utc_now`. | Import existing. |
| C8 | 🔵 | Preview chip builder in CreatePostModal = if-chain parallel to validator. | Derive from field config (D3). |

### Unused / unwanted code
| # | Sev | Item | Action |
|---|---|---|---|
| U1 | 🟡 | Feed `ComposerAction` type + `ACTION_TO_CATEGORY` map: indirection now that buttons open modal. | `COMPOSER_BUTTONS` hold `category: PostCategoryKey` directly. Delete type + map. |
| U2 | 🟡 | `resolveApproxCoords` text-matching on free strings after geo master exists. | Use `geo.approxLat/Lng` when present; keep text fallback only for legacy demo posts. |
| U3 | 🟡 | `HomeModule` (old dashboard) only reachable via `more/home_brief`; overlaps Feed weather/price blocks. | Extract weather+price widgets, delete rest. |
| U4 | 🟡 | Legacy tab mapping (`resolveLegacyTab`, `PortalTab` legacy ids) — no URL routing exists, so no deep links to preserve. | Delete unless hash routing added. |
| U5 | 🟡 | `docs/feeds.md`, `feeds1.md`, `feed-01.md`, `feed-03.md`, `service-brd.md` = raw prompt/BRD dumps beside design docs. | Move to `docs/requirements/` or archive. |
| U6 | 🔵 | `geo_import_history`, `geo_data_sources`, firka/revenue-village/ward tables: schema with zero data/code paths. | OK as spec placeholder; mark "not wired" in LLD. |
| U7 | 🔵 | `contactPref` in draft — set, never shown or edited. | Remove or add UI. |
| U8 | 🔵 | MediaUploader `MAX_*`/`ALLOWED_*` consts fine; but `processFiles` stale-closure bug (see B1) suggests unused-in-practice multi-file path. | Fix B1. |

### Bugs found
| # | Sev | Bug | Fix |
|---|---|---|---|
| B1 | 🔴 | `MediaUploader.processFiles`: each FileReader `onload` calls `onChange([...items, newItem])` with stale `items` → selecting 3 files keeps only last. | Collect via `Promise.all`, single `onChange([...items, ...newItems])`. |
| B2 | 🟡 | `CreatePostModal` `useEffect` resets draft on `district` change while open → wipes typing if user changes role/district. Also `editingDraft` object identity change resets. | Reset only on `open` false→true transition. |
| B3 | 🟡 | Publish `setTimeout(...,120)` to close — arbitrary; guard already via `isSubmitting`. | Close synchronously. |
| B4 | 🟡 | Media stored as base64 `dataUrl` in localStorage → 5 MB quota hit after 1–2 photos; save silently swallowed (`catch {}`). | Store blob in IndexedDB or `URL.createObjectURL` (session-only) + show quota error toast. |
| B5 | 🟡 | `addPost` `createdAt` changed from `YYYY-MM-DD` to ISO; old seeded posts still date-only → `formatPostDateTime` injects fake `14:30`. | Normalise seeds to ISO. |
| B6 | 🔵 | `resolveApproxCoords` sorts full taluk list on every call (per card render). | Memo sorted list at module scope. |
| B7 | 🔵 | GPS mismatch only checks district centroid at 90 km — Chennai-size districts fine, Nilgiris edges false-negative. Demo OK. | Note in docs. |

### Size hotspots
`CreatePostModal.tsx` 796, `FarmerFeedModule.tsx` 778, `employment_router.py` 769, `SectionHubs.tsx` 607 (5 hubs + composer logic in one file). Split: `hubs/MyFarmHub.tsx` etc.; Feed → `FeedComposer`, `FeedCard`, `feedSelector`; Modal → per-config fields (D3) drops ~350 LOC.

## 4. Implementation vs spec

| Spec item | Status | Gap |
|---|---|---|
| 38 districts bilingual | ✅ | — |
| Full taluk/block/panchayat import | ❌ Partial | Only 2 districts; 36 have fake "HQ taluk" = district name. Labelled as seed — but real gaps hidden in selector (user sees 1 taluk for Madurai). Show "data pending" in UI. |
| All modules use central master (§11) | ❌ | Employment, Legal, Services, Exchange forms still free-text / old district enum. Biggest spec miss. |
| Service discovery by proximity (§12) | ❌ | `haversineKm` exists, unused by Services matching. |
| CreatePostModal 9 categories, preview, drafts, media | ✅ | B1, B4 |
| Edit published / delete confirm | ✅ | Drafts delete has no confirm (published does) — inconsistent. |
| Notifications on publish (§13.6) | ❌ | Not triggered. |

## 5. QA / Testing

| # | Sev | Finding | Fix |
|---|---|---|---|
| T1 | 🔴 | Zero component tests. All Vitest = pure fns. Modal, feed, MyFarm draft flow untested — exactly where B1/B2 live. | Add `@testing-library/react` + jsdom; test: open modal → fill → publish → card in feed; draft → MyFarm → publish; multi-file upload. |
| T2 | 🟡 | Backend tests hit seed data only; 1–4 tests per router, 202 endpoints/functions. Mostly happy-path. | Parametrised negative tests (404, validation 422) per router. |
| T3 | 🟡 | No e2e. Pages is the product. | 1 Playwright smoke on built `dist/` (load, switch lang, open modal, publish). |
| T4 | 🟡 | Tests duplicate fixtures (`TN_38_DISTRICTS.find(...)!`, sample drafts). | `__tests__/fixtures.ts`. |
| T5 | 🔵 | No coverage report in CI. | `vitest --coverage` + `pytest --cov`, threshold later. |
| T6 | 🔵 | `vite build` warns `SectionHubs` chunk 650 kB — recharts + all modules eagerly imported by hubs. | `lazy()` per sub-module inside hubs. |

## 6. Docs

- 🟡 `IMPLEMENTATION_STATUS.md` + `TN_GEO_AND_COMPOSER_REPORT.md` + DOC-25/26 overlap status info. One status file, link others.
- 🟡 HLD/LLD describe PostgreSQL-backed API as live path; actual Pages demo = localStorage only. Update to reflect A1.
- 🔵 README lacks "how data flows in demo" section.

---

## Priority plan (smallest changes, biggest gain)

1. **B1** multi-file upload bug — 10 LOC.
2. **C1** `usePersistentState` + **C2** `draftToPost` — remove ~150 LOC duplication.
3. **A2/A3** single geo JSON + drop `DistrictKey`; migrate stores to `districtId`.
4. **D1** `ui/` primitives (Card/Button/Chip) — mechanical, large LOC drop.
5. **D3** config-driven composer fields — Modal −350 LOC, validator/preview derived.
6. **T1** RTL component tests for composer + feed.
7. **U3/U4/U5** delete HomeModule leftovers, legacy tab map, move prompt docs.
8. **A4** collapse contexts into one Zustand store (optional; touch after 1–7).

Expected: ~17k → ~13k LOC, same features, one source of truth for geo + posts, regressions caught by component tests.
