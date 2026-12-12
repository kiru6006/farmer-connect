# Uzhavar Uravu — TN Geographic Master & Create Post Modal Implementation Report

Date: 2026-12-12

## Part A: Tamil Nadu Geographic Master Data Completeness Report

> **Strict Accuracy Disclosure:** Official counts for bulk sub-district rural/urban entities are NOT invented. Only verified imported records are counted below. Per specification Section 20, the geographic master is marked **PARTIAL (Pilot + 38-District Foundation Complete; Bulk LGD/TN RDPR CSV Import Pending for Non-Pilot Districts)**.

| Geographic Entity | Expected / Official Count | Imported Count | Tamil Names Available | English Names Available | Official Codes Available | Validation |
|---|---:|---:|---:|---:|---:|---|
| Districts | 38 (TN Revenue Admin / LGD) | 38 | 38 | 38 | 38 (LGD) | Complete & Verified |
| Revenue Divisions | Pending bulk TN Revenue dataset | 4 (Dharmapuri & Krishnagiri) | 4 | 4 | Partial | Pilot Complete / Bulk Pending |
| Taluks | Pending bulk TN Revenue dataset | 51 (All 7 Dharmapuri, All 8 Krishnagiri + 36 HQ Taluks) | 51 | 51 | 51 | Pilot Complete / Bulk Pending |
| Firkas | Pending bulk TN Revenue dataset | 0 | 0 | 0 | 0 | Schema Ready / Import Pending |
| Revenue Villages | Pending bulk TN Revenue dataset | 0 | 0 | 0 | 0 | Schema Ready / Import Pending |
| Development Blocks | Pending bulk TN RDPR dataset | 15 (All 10 Dharmapuri + 5 Krishnagiri) | 15 | 15 | 15 (LGD) | Pilot Complete / Bulk Pending |
| Village Panchayats | Pending bulk TN RDPR / LGD CSV | 10 (Pilot seed) | 10 | 10 | 10 (LGD) | Pilot Seed / Bulk Import Pending |
| Habitations | Pending bulk TN RDPR dataset | 4 (Pilot seed) | 4 | 4 | 0 | Pilot Seed / Bulk Import Pending |
| Municipal Corporations | Pending bulk TN SFC / LGD dataset | 2 (Greater Chennai, Hosur) | 2 | 2 | 2 (LGD) | Seed / Bulk Pending |
| Municipalities | Pending bulk TN SFC / LGD dataset | 1 (Dharmapuri) | 1 | 1 | 1 (LGD) | Seed / Bulk Pending |
| Town Panchayats | Pending bulk TN SFC / LGD dataset | 2 (Palacode, Karimangalam) | 2 | 2 | 2 (LGD) | Seed / Bulk Pending |
| Urban Wards | Pending bulk ULB dataset | 0 | 0 | 0 | 0 | Schema Ready / Import Pending |

### Architectural Guarantees Enforced
- **Dual Hierarchy Strictly Separated:** Revenue Administration (`geo_districts` → `geo_revenue_divisions` → `geo_taluks` → `geo_firkas` → `geo_revenue_villages`) is stored separately from Rural Local Government (`geo_districts` → `geo_development_blocks` → `geo_village_panchayats` → `geo_habitations`).
- **Urban Local Bodies Separate:** `geo_urban_local_bodies` (`MUNICIPAL_CORPORATION`, `MUNICIPALITY`, `TOWN_PANCHAYAT`) are never classified as Village Panchayats.
- **Cross-Hierarchy Mapping:** Validated non-1:1 mappings stored in `geo_location_mappings` (e.g., `Morappur` Development Block → `Harur` Revenue Taluk).
- **Bilingual + Alias Search:** English, Tamil Unicode, and spelling variants (`Trichy`/`திருச்சி` → `TN-D-TIRUCHIRAPPALLI`, `தர்மபுரி`/`தருமபுரி` → `TN-D-DHARMAPURI`) resolve to canonical IDs without duplicates.
- **Privacy:** GPS is optional, rounded to approximate area publicly, and flags district mismatches (> 90 km) without silently overwriting manual selection.
- **Repeatable Validator:** `apps/api/scripts/validate_geo_master.py` checks duplicate LGD codes, orphan parent references, and bilingual completeness without silently discarding rejected rows.

---

## Part B: Popup Create Post Modal Implementation Report

### 1. Components Reused
- `useExchangeStore.tsx` (extended in-place for drafts, editing, media, geo, and deletion)
- `useServicesStore.tsx` (`createServiceReq` for Need a Service)
- `LocationMapPreview.tsx` (`formatPostDateTime` + upgraded `resolveApproxCoords`)
- `voiceParser.ts` (`parseFarmerVoiceTranscript`, `speakTamilReadback`)

### 2. New Components & Files Created
- `apps/api/migrations/009_tn_geographic_master.sql`
- `apps/api/src/modules/geo_db.py`, `apps/api/src/modules/geo_router.py`
- `apps/api/scripts/validate_geo_master.py`
- `apps/api/tests/test_geo_api.py`
- `apps/web/src/data/tnGeoMaster.ts`
- `apps/web/src/components/LocationSelector.tsx`
- `apps/web/src/components/CreatePostModal/postComposerConfig.ts`
- `apps/web/src/components/CreatePostModal/RichTextEditor.tsx`
- `apps/web/src/components/CreatePostModal/MediaUploader.tsx`
- `apps/web/src/components/CreatePostModal/CreatePostModal.tsx`
- `apps/web/src/__tests__/geoMaster.test.ts`
- `apps/web/src/__tests__/postComposer.test.ts`

### 3. Existing Components Modified
- `apps/api/src/main.py` (mounted `/api/v1/geo/*` router)
- `apps/web/src/components/LocationMapPreview.tsx` (upgraded to resolve all 38 TN districts + taluks from `tnGeoMaster.ts`)
- `apps/web/src/store/useExchangeStore.tsx` (added `status`, `categoryKey`, `media`, `specs`, `geo`, `scheduleDateTime`, `updatePost`, `publishDraft`, `deletePost`)
- `apps/web/src/features/feed/FarmerFeedModule.tsx` (replaced inline form with popup `CreatePostModal`, safe rich text rendering, and media display)
- `apps/web/src/features/hubs/SectionHubs.tsx` (added My Posts & Drafts editor/publisher/delete-with-confirmation in `MyFarmHub`, plus Admin TN Geo Completeness summary in `MoreHub`)

### 4. Post Categories Supported (9/9)
1. Sell Produce (`sell_produce`)
2. Buy Products (`buy_products`)
3. Sell Farm Products (`sell_farm_products`)
4. Offer a Service (`offer_service`)
5. Need a Service (`need_service`)
6. Employment (`employment`)
7. Transport (`transport`)
8. Ask an Expert (`ask_expert`)
9. Community (`community`)

### 5. Rich Text, Media & UX Capabilities
- **Safe Rich Text Editor:** Bold, Italic, Bullet lists, Numbered lists, Highlight, Links, Undo/Redo, Quick-Insert Templates, Tamil/English Voice Dictation, Character Count — rendered into React elements directly with zero `dangerouslySetInnerHTML`.
- **Media Uploader:** Multi-photo (`JPG/PNG/WEBP <= 5 MB`), video (`MP4/WEBM <= 25 MB`), drag-and-drop, mobile camera capture, reorder, remove, captions, and explicit error messages.
- **Drafts, Validation & Safety:** Inline field-level validation, Live Feed-Card Preview, Save as Draft, Continue Editing, Publish Draft, Edit Published Post, Delete with Confirmation, Unsaved Changes Close Warning, and Double-Click Publish Guard.
