# Uzhavar Uravu | உழவர் உறவு — Low-Level Design (LLD)

> **Product**: Tamil Nadu Integrated Farmers Network (**Uzhavar Uravu | உழவர் உறவு**)  
> **Stack**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 · Python 3.12 + FastAPI + PostgreSQL 16 (PostGIS / `pg_trgm` / `pgvector`) + Redis 7  
> **Companion Docs**: [01-implementation-plan-and-ai-sdlc.md](./01-implementation-plan-and-ai-sdlc.md) · [02-high-level-design.md](./02-high-level-design.md)

---

## 1. Monorepo & Codebase Structure

```text
farmer-connect/
├── .github/
│   └── workflows/
│       ├── ci.yml                              # Web build + Vitest + API lint/test
│       └── deploy-pages.yml                    # GitHub Pages deploy for apps/web
├── apps/
│   ├── web/                                    # React 19 + TS + Vite 6 + Tailwind v4 PWA
│   │   ├── public/
│   │   │   ├── icon.svg                        # #881337 Crimson + #f59e0b Amber emblem
│   │   │   ├── manifest.webmanifest            # PWA manifest (theme_color: #881337)
│   │   │   └── sw.js                           # Offline cache & fallback service worker
│   │   ├── src/
│   │   │   ├── components/                     # Navbar, BottomNav, Badges, Modals
│   │   │   ├── data/                           # Synthetic pilot seed (Dharmapuri/Krishnagiri)
│   │   │   ├── features/
│   │   │   │   ├── home/                       # My Farm Home (Weather, Deadlines, Prices)
│   │   │   │   ├── directory/                  # Privacy-first Farmer Directory & Verification
│   │   │   │   ├── communities/                # Communities, FPOs & Bilingual Feed
│   │   │   │   ├── schemes/                    # Scheme Hub & Deterministic Eligibility Checker
│   │   │   │   ├── grievances/                 # Grievance Pipeline & Crop Loss Estimator
│   │   │   │   └── architecture/               # Interactive Plan, AI-SDLC, HLD & LLD Explorer
│   │   │   ├── store/                          # AppContext (lang ta/en, role, district/block)
│   │   │   ├── types/                          # Strict domain TypeScript interfaces
│   │   │   ├── __tests__/                      # Vitest unit & deterministic rule tests
│   │   │   ├── App.tsx
│   │   │   ├── index.css                       # @import "tailwindcss"; Noto Sans Tamil + Inter
│   │   │   └── main.tsx
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts                      # base: './' for GitHub Pages
│   └── api/                                    # FastAPI Modular Monolith (R1 Backend Blueprint)
│       ├── alembic/                            # Versioned PostgreSQL migrations
│       ├── src/
│       │   ├── core/                           # Config, JWT/TOTP auth, RBAC, RFC9457 errors
│       │   ├── modules/
│       │   │   ├── identity/                   # OTP, sessions, consent ledger
│       │   │   ├── geography/                  # LGD geo_units hierarchy
│       │   │   ├── farmer/                     # Profiles, farms, crops, connections
│       │   │   ├── community/                  # Orgs, communities, posts, polls
│       │   │   ├── messaging/                  # WS gateway, Redis pub/sub, partitioned msgs
│       │   │   ├── welfare/                    # Schemes, immutable versions, deterministic engine
│       │   │   ├── market_weather/             # AGMARKNET & DAMU adapters
│       │   │   ├── grievance_relief/           # Grievances, endorsements, disaster incidents
│       │   │   ├── livestock_help/             # Livestock register, vet directory, mutual aid
│       │   │   ├── governance/                 # Moderation queue, append-only audit log
│       │   │   └── intelligence/               # AI Gateway, Bhashini adapter, RAG (R4)
│       │   └── main.py
│       └── pyproject.toml
├── docs/
│   ├── 01-implementation-plan-and-ai-sdlc.md
│   ├── 02-high-level-design.md
│   ├── 03-low-level-design.md
│   └── IMPLEMENTATION_STATUS.md
├── farmer-brd.md                               # Source 12-Domain BRD/FRS
├── Farmer-BRD-v1.0.md                          # Source Release-Gated Pilot BRD v1.0
└── README.md
```

---

## 2. Database Schema (PostgreSQL 16 + PostGIS + `pg_trgm`)

All tables use `UUID` primary keys (`gen_random_uuid()`), `TIMESTAMPTZ` stored in UTC, `NUMERIC(14,2)`/`NUMERIC(12,3)` for monetary/area values (never `FLOAT`), and schema-level isolation.

### 2.1 Identity, Consent & Geography (`identity`, `geography`)

```sql
CREATE SCHEMA IF NOT EXISTS identity;
CREATE SCHEMA IF NOT EXISTS geography;

CREATE TABLE identity.users (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_hash        BYTEA UNIQUE NOT NULL,           -- HMAC-SHA256 keyed lookup
  phone_enc         BYTEA NOT NULL,                  -- KMS envelope encrypted
  can_id_hash       BYTEA UNIQUE,                    -- Optional e-Sevai CAN / Farmer ID (never Aadhaar)
  can_id_enc        BYTEA,
  preferred_lang    VARCHAR(10) NOT NULL DEFAULT 'ta',
  totp_secret_enc   BYTEA,                           -- Mandatory for staff/admin roles
  status            VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at        TIMESTAMPTZ
);

CREATE TABLE identity.consents (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES identity.users(id),
  purpose           VARCHAR(50) NOT NULL,            -- directory|contact|scheme_match|location|grievance|research
  policy_version    VARCHAR(20) NOT NULL,
  granted           BOOLEAN NOT NULL,
  recorded_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_consents_user_purpose ON identity.consents (user_id, purpose, recorded_at DESC);

CREATE TABLE geography.geo_units (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  state_id          UUID,                            -- Pan-India state scope key
  level             VARCHAR(20) NOT NULL CHECK (level IN ('STATE','DISTRICT','TALUK','BLOCK','PANCHAYAT','VILLAGE')),
  lgd_code          VARCHAR(30) UNIQUE NOT NULL,
  name_en           VARCHAR(200) NOT NULL,
  name_ta           VARCHAR(200) NOT NULL,
  parent_id         UUID REFERENCES geography.geo_units(id),
  enabled_for_pilot BOOLEAN NOT NULL DEFAULT FALSE,
  centroid          GEOGRAPHY(POINT, 4326)
);
CREATE INDEX idx_geo_units_parent ON geography.geo_units (parent_id, level);
CREATE INDEX idx_geo_units_trgm ON geography.geo_units USING GIN (name_en gin_trgm_ops);
```

### 2.2 Farmer Profiles, Communities & Partitioned Messaging (`farmer`, `community`, `messaging`)

```sql
CREATE SCHEMA IF NOT EXISTS farmer;
CREATE SCHEMA IF NOT EXISTS community;
CREATE SCHEMA IF NOT EXISTS messaging;

CREATE TABLE farmer.farmer_profiles (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID UNIQUE NOT NULL REFERENCES identity.users(id),
  display_name       VARCHAR(150) NOT NULL,
  farmer_category    VARCHAR(40) NOT NULL,           -- marginal|small|medium|large|tenant|worker|livestock|shg
  farming_type       VARCHAR(40),                    -- rainfed|irrigated|organic|mixed
  land_band          VARCHAR(30),                    -- landless|under_2.5|2.5_to_5|above_5
  water_source       VARCHAR(40),                    -- borewell|canal|tank|rainfed|drip
  district_id        UUID NOT NULL REFERENCES geography.geo_units(id),
  block_id           UUID NOT NULL REFERENCES geography.geo_units(id),
  village_id         UUID REFERENCES geography.geo_units(id),
  verification_level SMALLINT NOT NULL DEFAULT 1 CHECK (verification_level BETWEEN 0 AND 4),
  profile_visibility VARCHAR(20) NOT NULL DEFAULT 'RESTRICTED',
  contact_visibility VARCHAR(20) NOT NULL DEFAULT 'PRIVATE',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE community.communities (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  state_id            UUID NOT NULL REFERENCES geography.geo_units(id),
  geography_id        UUID REFERENCES geography.geo_units(id),
  name_ta             VARCHAR(250) NOT NULL,
  name_en             VARCHAR(250) NOT NULL,
  community_type      VARCHAR(40) NOT NULL,          -- water|crop|fpo|livestock|women_shg|youth
  visibility          VARCHAR(20) NOT NULL DEFAULT 'PUBLIC',
  verification_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
  created_by          UUID NOT NULL REFERENCES identity.users(id),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE messaging.messages (
  id                  UUID NOT NULL DEFAULT gen_random_uuid(),
  conversation_id     UUID NOT NULL,
  sender_id           UUID NOT NULL REFERENCES identity.users(id),
  msg_type            VARCHAR(20) NOT NULL,          -- text|voice_note|image|document
  body                TEXT,
  original_lang       VARCHAR(10) DEFAULT 'ta',
  client_msg_id       UUID NOT NULL,                 -- Idempotency key
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id, created_at),
  UNIQUE (conversation_id, client_msg_id, created_at)
) PARTITION BY RANGE (created_at);
```

### 2.3 Welfare Schemes, Deterministic Rules & Grievances (`welfare`, `grievance`, `governance`)

```sql
CREATE SCHEMA IF NOT EXISTS welfare;
CREATE SCHEMA IF NOT EXISTS grievance;
CREATE SCHEMA IF NOT EXISTS governance;

CREATE TABLE welfare.source_documents (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doc_type       VARCHAR(30) NOT NULL,               -- GO|CIRCULAR|PORTAL|API
  source_url     TEXT NOT NULL,
  content_sha256 CHAR(64) NOT NULL,
  issuing_dept   VARCHAR(150) NOT NULL,
  fetched_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE welfare.scheme_versions (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scheme_id          UUID NOT NULL,
  version_number     INTEGER NOT NULL,
  state_id           UUID NOT NULL REFERENCES geography.geo_units(id),
  name_ta            TEXT NOT NULL,
  name_en            TEXT NOT NULL,
  source_document_id UUID NOT NULL REFERENCES welfare.source_documents(id),
  benefits_json      JSONB NOT NULL,
  application_url    TEXT NOT NULL,
  effective_from     DATE NOT NULL,
  effective_to       DATE,
  publication_status VARCHAR(20) NOT NULL CHECK (publication_status IN ('DRAFT','IN_REVIEW','PUBLISHED','ARCHIVED')),
  edited_by          UUID NOT NULL REFERENCES identity.users(id),
  verified_by        UUID REFERENCES identity.users(id),
  verified_at        TIMESTAMPTZ,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_two_step_verify CHECK (publication_status <> 'PUBLISHED' OR (verified_by IS NOT NULL AND verified_by <> edited_by))
);

CREATE TABLE welfare.eligibility_rules (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scheme_version_id UUID NOT NULL REFERENCES welfare.scheme_versions(id),
  rule_group        VARCHAR(20) NOT NULL DEFAULT 'ALL', -- ALL (AND) | ANY (OR) | EXCLUDE
  field_key         VARCHAR(60) NOT NULL,               -- farmer_category|land_band|water_source|district_id
  operator          VARCHAR(20) NOT NULL,               -- eq|in|not_in|lte|gte
  expected_value    JSONB NOT NULL,
  reason_en         TEXT NOT NULL,
  reason_ta         TEXT NOT NULL
);

CREATE TABLE grievance.grievances (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_number         VARCHAR(40) UNIQUE NOT NULL,
  reported_by         UUID NOT NULL REFERENCES identity.users(id),
  category            VARCHAR(60) NOT NULL,
  title               VARCHAR(250) NOT NULL,
  description         TEXT NOT NULL,
  geo_unit_id         UUID NOT NULL REFERENCES geography.geo_units(id),
  affected_area_acres NUMERIC(12,3),
  estimated_loss_inr  NUMERIC(16,2),                  -- Explicitly farmer-estimated, never approved compensation
  status              VARCHAR(30) NOT NULL DEFAULT 'SUBMITTED',
  official_ref_no     VARCHAR(120),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE grievance.grievance_events (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grievance_id UUID NOT NULL REFERENCES grievance.grievances(id),
  event_type   VARCHAR(40) NOT NULL,
  actor_id     UUID NOT NULL REFERENCES identity.users(id),
  note         TEXT,
  ref_no       VARCHAR(120),
  occurred_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE governance.audit_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id    UUID NOT NULL,
  action      VARCHAR(80) NOT NULL,
  entity_type VARCHAR(60) NOT NULL,
  entity_id   UUID NOT NULL,
  scope_geo   UUID,
  before_json JSONB,
  after_json  JSONB,
  reason      TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- Operational DB role: REVOKE UPDATE, DELETE ON governance.audit_logs FROM app_role;
```

---

## 3. Core Lifecycle State Machines

### 3.1 Grievance & Collective Demand State Machine

```mermaid
stateDiagram-v2
  [*] --> SUBMITTED: Farmer raises issue (Idempotency-Key)
  SUBMITTED --> UNDER_TRIAGE: Block Moderator picks up (< 3d SLA)
  UNDER_TRIAGE --> NEEDS_EVIDENCE: Missing docs / geo check
  NEEDS_EVIDENCE --> UNDER_TRIAGE: Farmer uploads evidence
  UNDER_TRIAGE --> PETITION_READY: Petition PDF & official ref logged
  PETITION_READY --> IN_PROGRESS: Dept officer / partner follow-up
  IN_PROGRESS --> ESCALATED: SLA breached -> District Coordinator
  ESCALATED --> IN_PROGRESS: Escalation action logged
  IN_PROGRESS --> RESOLVED: Resolution proof attached
  RESOLVED --> CLOSED: Farmer confirms or 14-day auto-close
  RESOLVED --> REOPENED: Farmer disputes within 14 days
  REOPENED --> UNDER_TRIAGE
```

### 3.2 Two-Step Scheme Publication State Machine
- `DRAFT` (Editor creates version + source URL + SHA-256 + rules + golden fixtures) → `IN_REVIEW` (CI/backend verifies 100% golden fixtures pass) → `PUBLISHED` (Distinct Verifier approves; `verified_by != edited_by` enforced at DB constraint) → `ARCHIVED` (Superseded by newer version or expired `effective_to`).

---

## 4. Key REST & WebSocket API Contracts (`/api/v1`)

| Domain | Method & Path | Headers / Rules | Purpose |
|---|---|---|---|
| **Auth** | `POST /api/v1/auth/otp/request` | Rate limit: 3/10m, 10/day | Send 6-digit DLT SMS OTP |
| **Auth** | `POST /api/v1/auth/otp/verify` | Max 5 attempts, 5m TTL | Issue JWT + rotating refresh token |
| **Profile** | `PUT /api/v1/me/profile` | Auth JWT | Update bilingual profile & farm attributes |
| **Consent** | `POST /api/v1/me/consents` | Auth JWT | Append-only consent grant/withdraw |
| **Directory** | `GET /api/v1/directory/search` | `?district_id=&block_id=&crop=&cursor=` | Privacy-scoped farmer directory search |
| **Schemes** | `POST /api/v1/me/scheme-matches` | Auth JWT | Server-side deterministic rules evaluation |
| **Schemes Admin** | `POST /api/v1/admin/schemes/versions/{id}/verify` | `ROLE_SCHEME_VERIFIER` + TOTP | Two-step immutable scheme publication |
| **Prices** | `GET /api/v1/prices` | `?commodity=&market=&from=&to=` | Read-only AGMARKNET prices + source/date |
| **Weather** | `GET /api/v1/weather/blocks/{geo_id}/current` | Public / Cached | Latest verified DAMU/TNAU block bulletin |
| **Grievances** | `POST /api/v1/grievances` | `Idempotency-Key` required | Create grievance + initial event |
| **Grievances** | `POST /api/v1/grievances/{id}/endorse` | `Idempotency-Key` required | Add collective farmer endorsement |
| **Chat WS** | `WSS /ws/v1/chat?ticket={60s_ticket}` | Short-lived ticket (no JWT in URL) | Realtime `message.send`, `message.ack`, backfill |

### Sample Contract: Deterministic Scheme Eligibility Check

**Request** (`POST /api/v1/me/scheme-matches`):
```json
{
  "farmer_category": "small",
  "land_band": "under_2.5",
  "water_source": "borewell",
  "district_code": "TN-DPI",
  "has_livestock": true,
  "is_women_shg": false
}
```

**Response** (`200 OK`):
```json
{
  "evaluated_at": "2026-12-08T01:30:00Z",
  "disclaimer_en": "Informational match only — not government approval. Verify with your Block Agriculture Office.",
  "disclaimer_ta": "தகவல் பொருத்தம் மட்டுமே — அரசு ஒப்புதல் அல்ல. வட்டார வேளாண் அலுவலகத்தில் உறுதிப்படுத்தவும்.",
  "matches": [
    {
      "scheme_code": "TN-PMKSY-MI",
      "scheme_version_id": "9f12c4e0-7c1b-4c6f-a1b2-202612080001",
      "status": "ELIGIBLE",
      "source_url": "https://www.tnagrisnet.tn.gov.in/",
      "verified_on": "2026-12-01",
      "rule_trace": [
        "PASS: land_band IN ['under_2.5', '2.5_to_5']",
        "PASS: water_source IN ['borewell', 'open_well']"
      ],
      "missing_fields": []
    }
  ]
}
```

### Standard Error Format (RFC 9457 `application/problem+json`)
```json
{
  "type": "https://uzhavaruravu.org/errors/consent-required",
  "title": "Consent required for contact request",
  "status": 403,
  "code": "CON_001",
  "message_en": "Enable contact request consent in Privacy Settings to proceed.",
  "message_ta": "தொடர தனியுரிமை அமைப்புகளில் தொடர்பு கோரிக்கை ஒப்புதலை இயக்கவும்.",
  "request_id": "req_01JFD89ABC"
}
```

---

## 5. React 19 Frontend Low-Level Design (`mla-portfolio` Pattern)

### 5.1 State & Component Architecture
- **Context Store (`store/useAppStore.tsx`)**: Holds `lang ('ta' | 'en')`, `activeTab`, `activeDistrict` (`Dharmapuri` / `Krishnagiri`), `activeBlock`, `activeRole` (`Farmer` / `FPO Secretary` / `Block Moderator` / `Scheme Verifier`), and `isOffline`.
- **Code Splitting**: Feature modules (`DirectoryModule`, `CommunitiesModule`, `SchemesModule`, `GrievancesModule`, `ArchitectureModule`) loaded cleanly with mobile-first sticky header + 360px bottom nav.
- **Deterministic Frontend Helpers**: Scheme eligibility evaluator and crop loss estimator live in pure TypeScript modules (`lib/eligibility.ts`, `lib/lossCalculator.ts`) covered by Vitest unit tests.

### 5.2 Design Tokens (`mla-portfolio` Parity)
- `index.html`: `<meta name="theme-color" content="#881337" />`, Google Fonts `Inter` + `Noto Sans Tamil`.
- `index.css`: `@import "tailwindcss";` with `overflow-x: hidden;` and `font-family: 'Noto Sans Tamil', 'Inter', system-ui, sans-serif;`.
- Surface hierarchy: `bg-slate-50` page → `bg-white border border-slate-200 rounded-2xl` cards → `bg-rose-900 text-white` primary actions → `bg-rose-950 text-amber-200` pilot notice banner.

---

## 6. Background Worker Queues & AI Gateway Specs

| Queue (Redis / Celery) | Tasks | SLA / Retry Policy |
|---|---|---|
| `ingest` | `pull_agmarknet_prices`, `check_go_source_hashes`, `ingest_damu_bulletin` | Exponential backoff (3 retries); alert after 2 consecutive failures |
| `notifications` | `send_otp_sms`, `dispatch_weather_alert`, `send_vaccination_reminder` | OTP priority queue (<5s); quiet hours 21:00–06:00 IST for non-emergency |
| `governance` | `check_grievance_sla`, `scan_uploaded_media_clamav`, `execute_dpdp_erasure` | Hourly SLA sweep; erasure completes within DPDP statutory SLA |
| `ai_rag` (R4) | `index_verified_scheme_chunks`, `run_nightly_tamil_eval` | Only `PUBLISHED` verified corpus indexed; zero user posts in vector store |
