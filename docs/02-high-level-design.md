# Uzhavar Uravu | உழவர் உறவு — High-Level Design (HLD)

> **Product**: Tamil Nadu Integrated Farmers Network (**Uzhavar Uravu | உழவர் உறவு**)  
> **Architecture Style**: Modular Monolith (FastAPI) + Offline-Capable Mobile-First React 19 PWA  
> **Companion Docs**: [01-implementation-plan-and-ai-sdlc.md](./01-implementation-plan-and-ai-sdlc.md) · [03-low-level-design.md](./03-low-level-design.md)

---

## 1. System Context Diagram (C4 Level 1)

```mermaid
flowchart TB
  subgraph Users["Primary Actors"]
    F["Farmers, Tenant Farmers,<br/>Women SHGs & Livestock Owners"]
    FPO["FPO / Cooperative Admins<br/>& Community Leaders"]
    MOD["Village Coordinators &<br/>Block/District Moderators"]
    VER["Scheme Editors, Verifiers<br/>& Agri/Vet Experts"]
    OFF["Authorised Govt Officers<br/>& NGO/Legal Volunteers"]
  end

  SYS["Uzhavar Uravu Platform<br/>(React 19 Bilingual PWA + FastAPI Modular Monolith)"]

  subgraph External["External Systems & Official Data Adapters"]
    AG["AGMARKNET / data.gov.in<br/>(Daily Market Prices)"]
    WX["TNAU / DAMU / IMD<br/>(Block Weather Bulletins)"]
    GOV["TN Agrisnet / GOs / myScheme<br/>(Monitored Scheme Sources)"]
    BH["Bhashini (MeitY)<br/>(Tamil ASR / TTS / Translation)"]
    SMS["TRAI DLT SMS & Push<br/>(OTP & Critical Alerts)"]
    LGD["LGD Directory<br/>(State/District/Block/Village Master)"]
  end

  F -->|Tamil/English PWA, Voice Notes| SYS
  FPO -->|Member Roster, Bulk Lots R3| SYS
  MOD -->|Verification, Moderation, Triage| SYS
  VER -->|Two-Step Scheme Publish, Advisories| SYS
  OFF -->|Scoped Grievance Updates| SYS

  SYS -->|Scheduled Adapter Pull / Manual Fallback| AG
  SYS -->|Scheduled Adapter Pull / Manual Fallback| WX
  SYS -->|Hash Change Detection + Human Review| GOV
  SYS -->|On-Demand Translation & Voice| BH
  SYS -->|OTP & Event Notifications| SMS
  SYS -->|Quarterly Geo Sync| LGD
```

---

## 2. Container & Modular Monolith Architecture (C4 Level 2)

```mermaid
flowchart TB
  subgraph Client["Client Tier (GitHub Pages / CDN)"]
    PWA["React 19 + TS + Vite 6 + Tailwind v4 PWA<br/>(360px Mobile-First, ta-IN / en-IN, Service Worker + IndexedDB)"]
  end

  subgraph Edge["Edge / Ingress"]
    GW["Reverse Proxy / WAF<br/>(TLS 1.3, Rate Limiting, Security Headers)"]
  end

  subgraph App["FastAPI Modular Monolith (Python 3.12)"]
    direction LR
    M1["Identity, Consent<br/>& Geo Modules"]
    M2["Directory, Orgs,<br/>Communities & Feed"]
    M3["Realtime Chat<br/>(Native WebSocket)"]
    M4["Schemes, Rules Engine,<br/>Weather & Prices"]
    M5["Grievances, Relief,<br/>Livestock & Mutual Aid"]
    M6["Admin, Moderation,<br/>Audit & AI Gateway"]
  end

  subgraph Async["Background Workers (Celery / ARQ)"]
    W1["Data Ingestion<br/>(AGMARKNET / DAMU / GO Hash)"]
    W2["Notification & SLA<br/>Escalation Worker"]
    W3["Media ClamAV Scan &<br/>DPDP Erasure Worker"]
  end

  subgraph Data["Data & Storage Tier"]
    PG[("PostgreSQL 16<br/>+ PostGIS + pg_trgm<br/>+ pgvector (R4)")]
    RD[("Redis 7<br/>Sessions, Rate Limits,<br/>WS Pub/Sub, Queue")]
    S3[("S3 / MinIO<br/>Encrypted Media &<br/>Signed Evidence URLs")]
  end

  PWA -->|HTTPS REST /api/v1 & WSS /ws/v1| GW
  GW --> App
  App --> PG
  App --> RD
  App --> S3
  RD --> Async
  Async --> PG
  Async --> S3
```

### Why Modular Monolith First?
- **Operational simplicity**: Single deployment unit, ACID transactions across domains (e.g., grievance event + audit log + transactional outbox), lower cloud cost for pilot.
- **Clear extraction seams**: Every domain owns its PostgreSQL schema and service interface. Messaging (`messaging`) and Notifications (`notification`) can be extracted into standalone services at R3/R4 if WebSocket or fan-out load warrants it.

---

## 3. Core Architectural Pillars

### 3.1 React 19 Mobile-First Bilingual PWA (`mla-portfolio` Stack & Theme)
- **360px Mobile-First**: Designed for low-cost Android devices on 3G/4G rural networks; large ≥48px tap targets, sticky bottom navigation, lazy-loaded feature chunks.
- **Tamil-First (`ta-IN`)**: Runtime language toggle with zero page reload, `'Noto Sans Tamil', 'Inter'` font stack, voice-note attachments for low-literacy users.
- **Unified Visual System**: Deep Crimson/Rose (`#881337` / `rose-900`) primary actions, `rose-950` pilot scope strip, `slate-50` canvas, `emerald-700` verification indicators, `amber-100`/`amber-900` warnings & disclaimers, `teal-700` weather/water badges.
- **Offline Resilience**: Service worker caches static shell, latest DAMU weather bulletin, saved schemes, and directory bookmarks; IndexedDB queues draft grievances and messages with `Idempotency-Key` replay on reconnect.

### 3.2 Geographic Master Architecture (LGD-Aligned)
- Hierarchical `geography.geo_units` anchored on **Local Government Directory (LGD)** codes:
  - `State` → `District` → (`Taluk` and `Block` as **parallel siblings under District**, never mis-nested) → `Village Panchayat` → `Village / Habitation`.
- All domain records carry `state_id` and `geo_unit_id` from Day 1 so Pan-India expansion (R5) adds rows rather than schema migrations.
- **Location Privacy**: Public directory and incident maps expose **Village/Block granularity only**; exact GPS coordinates (`PostGIS POINT`) are opt-in and restricted to authorised relief/grievance reviewers.

### 3.3 Trust-Verified Farmer Graph & Verification Tiers
- **V0 (Draft)**: Assisted onboarding created by Village Coordinator; claimable via farmer OTP within 30 days.
- **V1 (OTP Verified)**: Self-registered via 6-digit phone OTP; restricted directory visibility.
- **V2 (Block/FPO Verified)**: Identity/local farming status confirmed by Block Moderator or verified FPO Secretary.
- **V3 (Institutional / Expert Verified)**: Verified Agri Scientist, Veterinarian, Legal Volunteer, or Official Account with department proof.
- **Zero Political Profiling**: Community memberships and collective grievance endorsements are strictly isolated; no political scoring or third-party data sharing.

### 3.4 Deterministic Scheme Eligibility & Two-Step Publishing
```mermaid
sequenceDiagram
  participant SRC as Official GO / Portal
  participant ED as Scheme Editor
  participant VER as Scheme Verifier
  participant DB as PostgreSQL (welfare)
  participant ENG as Deterministic Rules Engine
  participant UI as Farmer PWA

  SRC->>ED: New/Updated GO detected (URL + SHA-256 hash)
  ED->>DB: Create draft scheme_version + JSON eligibility rules + golden fixtures
  ED->>VER: Submit for verification
  VER->>DB: Verify source link, effective dates, run 100% fixture tests
  VER->>DB: Publish immutable scheme_version (status=PUBLISHED)
  UI->>ENG: Check eligibility (farmer profile snapshot)
  ENG->>DB: Evaluate AND/OR/Exclusion rules
  ENG-->>UI: Status + Rule Trace + Missing Fields + Source Link + Disclaimer
```

### 3.5 Controlled 5-Workflow AI Architecture (Safety-First)
Instead of unconstrained autonomous agents, AI is gated behind a central **AI Gateway** (Auth → Consent Check → PII Stripping → Rate Limit → Grounded Execution → Safety Verification):

| Workflow | Release | Mechanism | Mandatory Guardrail |
|---|---|---|---|
| **1. Bilingual Translation** | R1 | Bhashini / evaluated MT adapter | Original source text always preserved & toggleable |
| **2. Scheme Explainer** | R1/R4 | Deterministic rule trace + Tamil simplification | LLM **never** decides eligibility; cites `scheme_version_id` |
| **3. Grievance & Petition Assistant** | R2 | Category classifier + structured template fill | Farmer must review/edit; cites only supplied evidence |
| **4. Official News & GO Monitor** | R1 | Source allowlist + SHA-256 diff + draft summary | Drafts only; human verifier required to publish |
| **5. Grounded Tamil Voice RAG** | R4 | `pgvector` over verified schemes/DAMU/TNAU/ICAR corpus | Refuses out-of-corpus queries; hard refusal on medical/vet/pesticide dosage |

### 3.6 Realtime Messaging & Transactional Outbox
- **Chat**: Client requests 60-second WebSocket ticket over HTTPS → connects to `/ws/v1/chat` → messages persist to partitioned `messaging.messages` first (idempotent via `client_msg_id`), then fan out via Redis pub/sub.
- **Domain Events**: Internal events (`FarmerRegistered`, `SchemePublished`, `GrievanceSubmitted`, `WeatherAlertReceived`, `PrivacyDeletionRequested`) are written to a **transactional outbox** table inside the same DB transaction and dispatched by background workers.

---

## 4. Security, Privacy & DPDP Act 2023 Architecture

| Layer | Controls |
|---|---|
| **Identity & Access** | Phone OTP (rate-limited: 3/10min, 10/day), short-lived JWT + rotating refresh token with reuse detection, mandatory TOTP MFA for all admins/moderators, RBAC + Geographic Scope (`district_id`/`block_id`) enforced server-side. |
| **Data Protection** | TLS 1.3 in transit; PostgreSQL & S3 encryption at rest; KMS envelope encryption for `phone_enc` and optional `can_id_enc`; keyed HMAC (`phone_hash`) for lookups; **zero Aadhaar storage**. |
| **Consent & Data Principal Rights** | Granular append-only consent ledger (Directory, Contact Requests, Scheme Matching, Location, Grievance Sharing); self-service JSON export and retention-aware account erasure worker. |
| **Media & Content Safety** | Presigned uploads with strict MIME/size allowlist, async ClamAV malware scan before serving, EXIF metadata stripped on public views, short-lived signed URLs for private grievance/relief evidence. |
| **Auditability** | Append-only `governance.audit_logs` (no `UPDATE`/`DELETE` DB grants) capturing actor, scope, before/after state, and reason for all admin, verification, and moderation actions. |

---

## 5. Deployment & Scaling Topology

| Environment | Hosting | Data Policy | Purpose |
|---|---|---|---|
| **Local Dev** | Docker Compose (Postgres 16 + PostGIS, Redis 7, MinIO, Mock SMS) | Synthetic seed data only | Developer workflow & integration tests |
| **GitHub Pages (Live Demo / Docs)** | GitHub Actions → `kiru6006.github.io/farmer-connect/` | Synthetic Dharmapuri/Krishnagiri demo dataset | Stakeholder walkthroughs, UI/UX & architecture review |
| **Staging** | India Cloud Region (Single-node API + Managed Postgres/Redis) | Anonymised / synthetic data | Release candidate QA, k6 load & pen testing |
| **Pilot Prod (R1–R2)** | India Cloud Region (2x stateless FastAPI instances + Managed Postgres + Redis + S3) | Live pilot data under partner MoU | Dharmapuri & Krishnagiri 50-village pilot |
| **State Scale (R3–R5)** | Multi-AZ India Cloud, Postgres read replicas, dedicated WS/worker pools | Full DPDP & DPIA governance | Statewide Tamil Nadu & multi-state rollout |
