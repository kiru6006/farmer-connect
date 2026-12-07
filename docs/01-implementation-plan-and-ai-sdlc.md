# Uzhavar Uravu | உழவர் உறவு — Master Implementation Plan & AI-SDLC

> **Product**: Tamil Nadu Integrated Farmers Network (**Uzhavar Uravu | உழவர் உறவு**)  
> **Canonical Sources**: [farmer-brd.md](../farmer-brd.md) (12-Domain Full Ecosystem BRD/FRS) & [Farmer-BRD-v1.0.md](../Farmer-BRD-v1.0.md) (Release-Gated Pilot BRD v1.0)  
> **Companion Architecture Docs**: [02-high-level-design.md](./02-high-level-design.md) · [03-low-level-design.md](./03-low-level-design.md) · [IMPLEMENTATION_STATUS.md](./IMPLEMENTATION_STATUS.md)  
> **Live Web App (GitHub Pages)**: https://kiru6006.github.io/farmer-connect/

---

## 1. Executive Approach & BRD Consolidation Strategy

Uzhavar Uravu bridges two complementary specifications into a single phased execution blueprint:

1. **Vision & 12-Domain Ecosystem (`farmer-brd.md`)**: Full farmer lifecycle — Directory, Communities, Social Feed & Chat, Marketplace, Government Schemes, Rights & Grievances, Disaster & Relief, Water Conservation, Farm Management, Livestock Services, Mutual Assistance, and Knowledge/Finance.
2. **Release-Gated Pilot Discipline (`Farmer-BRD-v1.0.md`)**: Trust-first sequencing starting in **Dharmapuri & Krishnagiri pilot blocks** (50 villages, 5,000 farmers, 20 verified FPOs) before expanding statewide and pan-India.

### Locked Architecture & Design Decisions (ADR-001 to ADR-009)

| ADR | Topic | Locked Decision | Rationale |
|---|---|---|---|
| **ADR-001** | **Frontend Stack** | **React 19 + TypeScript 5.7 + Vite 6 + Tailwind CSS v4 + Lucide React + Recharts** (360px Mobile-First PWA) | Unified with `mla-portfolio` platform stack; fast static GitHub Pages deployment (`base: './'`), minimal runtime overhead on budget Android devices. |
| **ADR-002** | **Color Theme & Typography** | **Deep Crimson / Rose (`#881337` / `rose-900`), Slate Surfaces (`slate-50`/`slate-900`), Amber (`amber-100`/`amber-900`), Emerald (`emerald-700`), Teal (`teal-700`)** + `'Noto Sans Tamil', 'Inter'` | Visual consistency with `mla-portfolio` civic ecosystem; high WCAG 2.2 AA contrast under outdoor sunlight. |
| **ADR-003** | **Backend Stack** | **Python 3.12 + FastAPI + Pydantic v2 + SQLAlchemy 2.0 (async) + Alembic** | Single backend language across REST APIs, deterministic rules engine, ETL ingestion, and AI/RAG pipelines. |
| **ADR-004** | **Database & Realtime** | **PostgreSQL 16 + PostGIS + `pg_trgm` + `pgvector` (R4)** + **Redis** (sessions, rate-limit, WebSocket pub/sub, ARQ/Celery broker) | Modular monolith with schema-level domain isolation; native FastAPI WebSocket fan-out without Socket.IO overhead. |
| **ADR-005** | **Authentication** | **In-house 6-digit Phone OTP + Rotating JWT + Admin TOTP MFA** (R1–R2); evaluate Keycloak at R3+ | Avoids IdP ops burden during pilot while enforcing MFA for all staff/moderators. |
| **ADR-006** | **Scheme Eligibility** | **100% Deterministic Rules Engine**; LLM restricted to Tamil explanation & translation only | Eliminates hallucinated eligibility claims and farmer financial/legal harm. |
| **ADR-007** | **Scheme Publishing** | **Two-Step Editorial Workflow (Editor → Verifier)** with immutable versioned snapshots & source URL hash | Zero unverified or stale schemes; 100% source traceability. |
| **ADR-008** | **Marketplace Gating** | **Read-only AGMARKNET prices in R1–R2**; FPO-lot listings without payments in R3 | Builds trust graph and FPO density before introducing commercial transactions. |
| **ADR-009** | **Privacy & Aadhaar** | **Never store Aadhaar numbers**; optional e-Sevai CAN / Farmer ID encrypted + keyed HMAC lookup; phone numbers private by default | DPDP Act 2023 data minimisation; protects farmers from spam and political profiling. |

---

## 2. Technology Stack Confirmation (Aligned with `mla-portfolio`)

| Layer | Technology | Version / Notes |
|---|---|---|
| **Web Frontend** | React + TypeScript + Vite | React 19, TS 5.7, Vite 6 (`base: './'` for GitHub Pages) |
| **Styling & Icons** | Tailwind CSS v4 + Lucide React | `@tailwindcss/vite`, mobile-first 360px layout, bottom nav |
| **Data Visualisation** | Recharts | Lightweight responsive charts for Admin & Pilot KPIs |
| **Fonts & i18n** | `Noto Sans Tamil` + `Inter` | Runtime `ta-IN` (default) / `en-IN` switcher, zero reload |
| **Offline & PWA** | Web App Manifest + Service Worker + IndexedDB | Cached advisories, schemes, and queued offline drafts |
| **Backend API** | FastAPI + Uvicorn + Pydantic v2 | Python 3.12, OpenAPI 3.1 contract generation, RFC 9457 errors |
| **Data Persistence** | PostgreSQL 16 + PostGIS + `pg_trgm` | Domain schemas (`identity`, `geography`, `farmer`, `welfare`, `grievance`, etc.) |
| **Cache, WS & Jobs** | Redis 7 + Celery/ARQ workers | WebSocket pub/sub, OTP rate limits, ingestion, SLA escalation |
| **Object Storage** | S3-compatible / MinIO | Presigned URLs, ClamAV scan worker, EXIF stripping |
| **AI & Language** | Bhashini (Tamil ASR/TTS/MT) + Provider-Agnostic LLM Adapter + `pgvector` (R4) | Strict PII redaction & grounded citation guardrails |
| **CI/CD & Hosting** | GitHub Actions + GitHub Pages (Web) + Docker Compose / India Cloud Region (API) | Automated lint, Vitest, Pytest, security scans, Pages deploy |

### Color Theme Specification (Inherited from `mla-portfolio`)

| Semantic Token | Tailwind Class / Hex | Usage |
|---|---|---|
| **Primary Brand** | `bg-rose-900` / `#881337` | Primary CTAs, active nav states, brand header accent, theme-color |
| **Deep Header Strip** | `bg-rose-950` + `text-amber-200` | Pilot scope notice strip & high-emphasis banners |
| **Brand Soft Surface** | `bg-rose-50` + `border-rose-200` | Selected district/block pill, highlighted cards |
| **Page Canvas** | `bg-slate-50` (`#f8fafc`) | Global app background |
| **Card Surface** | `bg-white` + `border-slate-200` | Content cards, tables, modals |
| **Primary / Muted Text** | `text-slate-900` / `text-slate-600` / `text-slate-500` | High-contrast Tamil & English copy |
| **Verified / Success** | `bg-emerald-50` / `text-emerald-700` / `bg-emerald-700` | Verified farmers (V2–V4), verified schemes, resolved cases |
| **Warning / SLA / Pending** | `bg-amber-50` / `bg-amber-100` / `text-amber-900` / `border-amber-300` | Deadlines, offline queue, estimate disclaimers, pending reviews |
| **Advisory / Water / Info** | `bg-teal-50` / `text-teal-700` / `text-teal-800` | DAMU weather advisories, irrigation & water conservation |

---

## 3. Phased Implementation Roadmap (R0 → R5)

| Release | Name | Target Window | Core Modules & Deliverables | Exit Gate |
|---|---|---|---|---|
| **R0** | **Foundations & Architecture** | Weeks 1–3 | Monorepo scaffold, GitHub Pages PWA shell, LGD geo seed (Dharmapuri/Krishnagiri), DPDP legal checklist, scheme source inventory, API/DB design | Owner sign-off on BRD, HLD, LLD & ADRs |
| **R1** | **Pilot MVP** | Weeks 4–16 | **M01–M10 Core**: Phone OTP + Consent, LGD Geo, Farmer Directory (V1–V3), Organisations & Communities, 1:1 & Group Chat (WS + voice notes), Daily Feed, Scheme Hub + Deterministic Matcher + Two-Step Publish, DAMU Weather Bulletin, AGMARKNET Read-Only Prices, Basic Grievance + Petition PDF, Fodder/Vaccination Board, Admin Hierarchy + Audit | ≥60% pilot targets at Week 8; 0 critical security findings; 100% scheme source traceability |
| **R2** | **Relief, Grievance & Mutual Aid** | Weeks 17–24 | Full 10-stage Grievance SLA pipeline, Collective Demand Endorsements, Disaster/Incident Evidence & Rule-Based Loss Estimator, Mutual Assistance Board (free seeds/equipment/labour), Moderation Queue, Push/SMS Alerts, Masked Telephony, Voice-Guided Tamil Onboarding | Median grievance triage < 3 working days in pilot blocks |
| **R3** | **FPO Commerce Wedge & Water/Farm** | Weeks 25–32 | FPO-Lot Marketplace Listings (no payments), Buyer Requirements & Enquiries, Verified Seller Badges, Nursery/Seed Licence fields, Water Conservation Registry & Farm Crop-Season Logs, Statistical Price Summary | 20 verified FPOs active; listing fraud handled within SLA |
| **R4** | **Mobile Wrapper & Grounded Tamil AI** | Weeks 33–40 | Native Mobile Wrapper (Capacitor/PWA), FCM Push, Offline IndexedDB Hardening, Grounded Tamil Voice Assistant (RAG over `pgvector` verified corpus), Full Livestock Register, Expert-Referred Crop Screening | ≥90% retrieval relevance on 200-question Tamil gold set; 0 unsafe advice |
| **R5** | **Multi-State India Expansion** | Weeks 41+ | State-scoped configuration, Telugu & Kannada language packs, multi-state LGD & scheme packs, optional Keycloak SSO | Partner onboarding in neighbouring state |

### Sprint-Wise Breakdown for R1 Pilot MVP (Sprints 0–6)

- **Sprint 0 (Weeks 1–2)**: Monorepo setup, CI/CD, GitHub Pages React 19 shell, PostgreSQL/PostGIS Docker stack, LGD seed loader, bilingual `ta`/`en` store.
- **Sprint 1 (Weeks 3–4)**: Identity (OTP, JWT rotation, TOTP MFA), granular DPDP Consent ledger, Geography cascading selector, Farmer Profile & Assisted Onboarding.
- **Sprint 2 (Weeks 5–6)**: Searchable Farmer Directory (privacy-first), Connection Requests, Organisations (FPO/SHG/WUA), Communities, Membership Workflows.
- **Sprint 3 (Weeks 7–8)**: Native FastAPI WebSocket + Redis pub/sub Chat (1:1 & Group, text + voice note, idempotent `client_msg_id`), Daily Feed (`Local` / `Following` / `Official`).
- **Sprint 4 (Weeks 9–10)**: Scheme Hub, Immutable `scheme_versions`, Two-Step Editor→Verifier Publish workflow, Deterministic Eligibility Rules Engine + Golden Fixture Tests.
- **Sprint 5 (Weeks 11–12)**: AGMARKNET Price Ingestion & Read-Only Display (with mandatory source/date), DAMU/TNAU Weather Bulletins, Basic Grievance + Petition PDF export.
- **Sprint 6 (Weeks 13–16)**: Livestock Vaccination & Fodder Board, Admin Moderation & Append-Only Audit Logs, Playwright E2E (EN + TA), `axe-core` WCAG 2.2 AA audit, k6 load testing, pilot launch prep.

---

## 4. AI-Augmented SDLC (AI-SDLC) Framework

Every feature flows through a six-stage, spec-driven AI-SDLC designed to combine rapid AI-assisted delivery with strict agricultural safety and legal compliance.

```mermaid
flowchart LR
  S1["1. Spec-Driven<br/>Design (SDD)"] --> S2["2. AI-Assisted<br/>Implementation"]
  S2 --> S3["3. Automated Tests<br/>& AI Eval Harness"]
  S3 --> S4["4. Security, DPDP<br/>& Safety Gates"]
  S4 --> S5["5. CI/CD Deploy<br/>& Observability"]
  S5 --> S6["6. Field Feedback<br/>& PromptOps Loop"]
  S6 --> S1
```

### Stage 1: Spec-Driven Development (SDD)
- Every PR maps to stable FR IDs (`AUTH-01`, `SCH-02`, `GRV-01`, etc.) and ADRs.
- Schema changes require an Alembic migration + OpenAPI 3.1 diff review before UI coding begins.
- No speculative features: release scope gates (`R1`–`R5`) block unapproved scope creep.

### Stage 2: AI-Assisted Implementation & Engineering Standards
- Coding agents operate under repository rules: strict TypeScript (`tsc -b`), Python `ruff` + `mypy`, decimal arithmetic for money/areas, UTC timestamps, and zero hardcoded PII or fabricated official data.
- Bilingual parity enforced: every UI label added in English must include verified Tamil (`ta-IN`) copy in the same commit.

### Stage 3: Automated Verification & AI Eval Harness
- **Deterministic Tests**: Pytest + `testcontainers` (Postgres/PostGIS), Vitest for React components, golden-file fixtures for 100% of scheme eligibility rules.
- **AI Eval Suite (`evals/`)**:
  - **200-question Tamil Gold Set** (schemes, weather, grievance drafting, refusals).
  - **Mandatory Eval Gates**:
    - Published scheme source traceability: **100%**
    - Deterministic eligibility rule fixture pass rate: **100%**
    - Unsupported eligibility claims or dosage/vet diagnoses: **0**
    - Retrieval relevance on curated corpus: **≥ 90%**
    - PII leakage in prompt/response redaction tests: **0**

### Stage 4: Security, Privacy & Governance Gates (CI/CD)
- Automated CI checks: `Semgrep` (SAST), `Gitleaks` (secrets), `pip-audit` & `npm audit`, `axe-core` accessibility, OpenAPI breaking-change check.
- Two-person review required for RBAC changes, scheme rule changes, and data erasure jobs.

### Stage 5: Deployment, Observability & FinOps
- Trunk-based development on `main`; GitHub Pages auto-deploys `apps/web` on push.
- OpenTelemetry traces across API/workers/DB, JSON structured logs with PII redaction, Prometheus/Grafana dashboards, and per-OTP / per-LLM-token FinOps cost alerts.

### Stage 6: Continuous Field Learning Loop (MLOps / PromptOps)
- Weekly review of Dharmapuri/Krishnagiri block moderator feedback, failed Tamil voice transcriptions, and "not found" RAG queries.
- Prompt versions, translation glossaries, and scheme fixtures are version-controlled in Git and re-evaluated before promotion.

---

## 5. Lean Pilot Pod Team Structure

| Role | Count | Core Ownership |
|---|---|---|
| **Tech Lead / Solutions Architect** | 1 | Modular monolith boundaries, PostgreSQL/PostGIS schema, ADRs, security reviews |
| **Frontend Engineer (React 19 PWA)** | 1–2 | 360px mobile-first UI, Tamil/English UX, offline IndexedDB, WCAG 2.2 AA |
| **Backend & Data Engineer (FastAPI)** | 1–2 | Domain APIs, WebSocket chat, eligibility engine, AGMARKNET/DAMU ingestion |
| **AI / QA Automation Engineer** | 1 | AI eval harness, Bhashini integration, Playwright E2E, k6 load & security gates |
| **Agri Domain & Content Verifier** | 1 | GO/scheme curation, Tamil terminology QA, FPO/KVK onboarding liaison |

---

## 6. Top Risks & Mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| **Cold start / empty directory** | High | Block-focused launch (Dharmapuri/Krishnagiri) with partner FPO assisted onboarding camps |
| **Stale or inaccurate scheme data** | Critical | Immutable `scheme_versions`, two-step Editor→Verifier publish, source URL SHA-256 change detection |
| **Hallucinated eligibility / unsafe agri advice** | Critical | Deterministic rules engine for eligibility; hard refusal + expert/vet referral for diagnosis & pesticides |
| **Phone spam & privacy misuse** | High | Phone numbers private by default; consent-based connection requests; masked telephony in R2; no bulk export |
| **Political capture of communities** | High | Neutral non-partisan templates, civic code, zero political profiling, auditable moderation |
| **Low literacy & poor rural connectivity** | High | Tamil-first UI, voice notes, large 48px touch targets, offline cached feed/schemes & queued drafts |
| **Official data feed unavailability** | Medium | Adapter pattern with audited manual partner upload fallback (never fabricate live data) |
