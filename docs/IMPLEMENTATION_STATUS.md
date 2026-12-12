# Uzhavar Uravu | உழவர் உறவு — Implementation Status & Release Tracker

> **Canonical Sources**: [farmer-brd.md](../farmer-brd.md) · [Farmer-BRD-v1.0.md](../Farmer-BRD-v1.0.md)  
> **Architecture Docs**: [01-implementation-plan-and-ai-sdlc.md](./01-implementation-plan-and-ai-sdlc.md) · [02-high-level-design.md](./02-high-level-design.md) · [03-low-level-design.md](./03-low-level-design.md)  
> **Live GitHub Pages App**: https://kiru6006.github.io/farmer-connect/  
> **Last Updated**: 2026-12-08

---

## 1. Release & Work Package Status Matrix

| Release / WP | Scope | Status | Evidence / Notes |
|---|---|---|---|
| **R0 — Architecture & Plan** | Consolidated Implementation Plan, AI-SDLC, HLD (C4), LLD (PostgreSQL DDL, REST/WS Contracts, State Machines), Stack & Color Theme Lock (`mla-portfolio` parity) | **DONE** | `docs/01-*`, `docs/02-*`, `docs/03-*` |
| **R0 — GitHub Pages Interactive PWA** | React 19 + TS + Vite 6 + Tailwind v4 + Lucide + Recharts bilingual (`ta`/`en`) PWA with `mla-portfolio` Crimson/Rose (`#881337`) + Slate/Amber/Emerald/Teal theme, deterministic scheme matcher, loss estimator, directory, communities, grievances & architecture explorer | **DONE** | `apps/web/`, `.github/workflows/deploy-pages.yml` |
| **R1 — Backend Pilot MVP** | FastAPI modular monolith (`auth/otp`, `consents`, `geo/units`, `directory`, `schemes` two-step verify + deterministic matcher, `prices`, `weather`, `grievances` idempotency, `/ws/v1/chat`), PostGIS SQL migration `001_initial_r1.sql`, Docker Compose stack, Bilingual Chat & DPDP Consent PWA module | **DONE** | `apps/api/`, `infra/docker-compose.yml`, Pytest + Vitest passing |
| **R2 — Relief, Grievance & Mutual Aid** | Append-only grievance timeline/escalation API, disaster incident loss estimator API, free mutual assistance board API & UI, moderation queue + audit log, print petition PDF, migration `002_r2_relief_aid_moderation.sql` | **DONE** | `apps/api/src/modules/r2_router.py`, Pytest + Vitest passing |
| **R3 — FPO Commerce Wedge** | FPO-lot listings API & UI (no payments, mandatory nursery/seed licence validation), buyer enquiries, water conservation & irrigation registry, migration `003_r3_fpo_marketplace_water.sql` | **DONE** | `apps/api/src/modules/r3_router.py`, Pytest + Vitest passing |
| **R4 — Mobile Wrapper & Tamil RAG AI** | Grounded Tamil AI Gateway (`/api/v1/ai/ask`) with PII redaction, verified corpus citations & hard vet/pesticide refusals, AI-SDLC Eval Harness (`evals/run_ai_eval.py`), Livestock Register & Vet Directory API/UI, migration `004_r4_ai_rag_livestock.sql` | **DONE** | `apps/api/src/modules/r4_router.py`, `evals/run_ai_eval.py`, Pytest + Vitest passing |
| **R5 — Multi-State Expansion** | State-scoped configuration API (`/api/v1/states`, `/api/v1/states/{code}/config`) for TN/KA/AP/TS with LGD state codes & language packs (`ta`/`kn`/`te`), CI AI-SDLC eval gate integrated in `.github/workflows/ci.yml` | **DONE** | `apps/api/src/modules/r5_router.py`, full R0–R5 regression passing |
| **v3.1 — Employment & Livelihood Connect (E1–E4)** | SQLAlchemy DB-backed CRUD (`/api/v1/employment/*`) + PostgreSQL migration `005_employment_connect.sql`, 19 configurable categories + qualifications/designations/skills + 5 Dharmapuri ACs (`057`–`061`), "Employment / வேலைவாய்ப்பு" nav with "I Need a Job" & "I Have a Job", practical-skill registration without degree/CV, optional PDF/DOCX CV, rule-based matching (no AI auto-rejection), worker-group capacity allocation, RBAC consented talent search, fraud moderation, MLA Employment Dashboard (live KPIs & Recharts — zero fabricated listings) | **DONE** | `apps/api/src/modules/employment_router.py`, `apps/web/src/features/employment/`, Pytest + Vitest passing |
| **DOC-25 — Farmer Legal Services & Compensation Connect (L1–L4)** | Spec `docs/DOC-25-FARMER-LEGAL-CONNECT.md`, PostgreSQL migration `006_legal_services_connect.sql`, SQLAlchemy CRUD (`/api/v1/legal/*`), 28 configurable legal categories, non-commercial ethics-compliant contributor registration + Bar Council verification gate + student/volunteer restrictions, strict case/document confidentiality (`403`), conflict-of-interest gate, versioned compensation registry, Decimal review calculator, enactment-aware Land Acquisition (RFCTLARR 2013 / NH Act 1956 / TN Highways 2001), Collective Matters, NALSA `15100` Legal Aid referrals, Legal Knowledge Centre, grounded Legal AI guardrails, clearly labelled synthetic demo dataset, aggregate admin metrics | **DONE** | `apps/api/src/modules/legal_router.py`, `apps/web/src/features/legal/`, Pytest + Vitest passing |
| **DOC-26 — Uzhavar Exchange & Agricultural Expert Network (X1–X4)** | Spec `docs/DOC-26-UZHAVAR-EXCHANGE.md`, PostgreSQL migration `007_uzhavar_exchange.sql`, SQLAlchemy CRUD (`/api/v1/exchange/*`), 12 community feed post types, Tamil/English voice-first posting + TTS read-back + confirmation gate, dual Revenue/Local-Govt TN LGD geo master, partial produce allocation & official price separation, shared transport overbooking lock (`409`), multi-specialisation experts (separate community vs professional verification), Q&A + follow-ups, seed & nursery directory (free vs paid), clearly labelled Section 22 DEMO baseline, aggregate analytics | **DONE** | `apps/api/src/modules/exchange_router.py`, `apps/web/src/features/exchange/`, Pytest + Vitest passing |
| **Farmer Services Network (S1–S4)** | PostgreSQL migration `008_farmer_services_network.sql`, SQLAlchemy CRUD (`/api/v1/services/*`), all 17 categories (A–Q), bilingual Tamil/English synonym search (`ஜேசிபி`/`ஆழ்துளை கிணறு`/`கால்நடை மருத்துவர்`/`அறுவடை இயந்திரம்`/`தென்னை கன்றுகள்`), Tamil voice-first `"பேசி சேவை கேளுங்கள்"` with TTS read-back & 3 confirmation buttons, conditional request engine, provider onboarding + 6 distinct verification levels, quotation comparison → confirmed booking lifecycle, emergency vet & borewell groundwater warnings, clearly labelled DEMO DATA providers, admin demand intelligence | **DONE** | `apps/api/src/modules/services_router.py`, `apps/web/src/features/services/`, Pytest + Vitest passing |
| **Navigation Reorganisation & Social Feed Redesign (N1–N3)** | Replaced 13-item crowded navbar with 6 clean sections (`Feed`, `Market`, `Services`, `Community`, `My Farm`, `More`) + 5-item 360px mobile bottom bar, Facebook-style Farmer Community Feed as default landing page with unified 8-action composer (text/photo/Tamil voice + TTS), 9 filter chips, location scope (`Village/Taluk/District/TN`), global Search/Notifications/Messages/Profile header, ubiquitous floating `Ask Uzhavar AI` drawer, role-gated Technical/SDLC docs, 100% legacy feature preservation via `SectionHubs` & `navigationMap` | **DONE** | `Navbar.tsx`, `FarmerFeedModule.tsx`, `SectionHubs.tsx`, `navigation.test.ts`, full regression green |

---

## 2. Pre-Pilot Legal & Governance Checklist (DPDP Act 2023)

- [ ] Partner MoU signed for Dharmapuri & Krishnagiri pilot blocks (data controller & moderator stipend roles)
- [ ] Bilingual Privacy Notice (Tamil & English) approved by legal counsel
- [ ] Granular consent flows & withdrawal SLA reviewed
- [ ] Grievance Officer appointed and contact published
- [ ] Data Protection Impact Assessment (DPIA) completed and signed
- [ ] TRAI DLT sender ID and OTP/alert SMS templates registered
- [ ] Terms of Use with explicit "Not a government portal / Not official approval" disclaimer published

---

## 3. Blocked / External Official Data Dependencies (Never Fabricated)

| Dependency | Status | Policy / Fallback |
|---|---|---|
| **AGMARKNET via `data.gov.in` API Key** | **PENDING REGISTRATION** | Demo UI displays synthetic sample prices clearly tagged as demo data; production requires official API key with mandatory source & arrival date display |
| **TNAU / DAMU Block Agromet Bulletins** | **PENDING PARTNER ACCESS** | Adapter supports scheduled fetch or audited manual partner upload |
| **LGD Official Geo Master Export** | **PENDING SYNC** | Pilot seed covers sample Dharmapuri & Krishnagiri blocks; production requires verified LGD crosswalk |
| **Bhashini (MeitY) Tamil ASR/TTS/MT API** | **PENDING QUOTA APPROVAL** | Behind translation/speech adapter; evaluate quality on Tamil agri glossary before R4 |
| **TN Agrisnet / GO Scheme Corpus** | **PENDING EDITORIAL CURATION** | Zero unverified schemes published; two-step Editor→Verifier gate mandatory |
