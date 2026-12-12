-- Uzhavar Uravu (DOC-25-FARMER-LEGAL-CONNECT) Migration: Farmer Legal Services & Compensation Connect
CREATE SCHEMA IF NOT EXISTS legal;

CREATE TABLE IF NOT EXISTS legal.legal_categories (
  code       VARCHAR(50) PRIMARY KEY,
  name_en    VARCHAR(140) NOT NULL,
  name_ta    VARCHAR(140) NOT NULL,
  is_active  BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS legal.legal_contributors (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name                VARCHAR(150) NOT NULL,
  contributor_type         VARCHAR(40) NOT NULL, -- practising_advocate|agri_family_advocate|law_graduate|llm_graduate|law_student|paralegal_volunteer|legal_academic|surveyor|valuation_professional|general_volunteer
  district                 VARCHAR(80) NOT NULL,
  languages                VARCHAR(80) NOT NULL DEFAULT 'ta,en',
  availability             VARCHAR(80) NOT NULL,
  permitted_contribution   TEXT NOT NULL,
  agri_family_background   BOOLEAN NOT NULL DEFAULT FALSE,
  bar_enrolment_ref        VARCHAR(80),          -- Encrypted/verified separately; never fabricated
  verification_status      VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (verification_status IN ('PENDING','VERIFIED','REJECTED')),
  can_practise_as_advocate BOOLEAN NOT NULL DEFAULT FALSE,
  ethics_consent           BOOLEAN NOT NULL DEFAULT TRUE,
  is_synthetic_demo        BOOLEAN NOT NULL DEFAULT FALSE,
  created_at               TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legal.legal_requests (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_code              VARCHAR(40) UNIQUE NOT NULL,
  farmer_id              VARCHAR(80) NOT NULL,
  farmer_name            VARCHAR(150) NOT NULL,
  district               VARCHAR(80) NOT NULL,
  taluk                  VARCHAR(80) NOT NULL,
  block                  VARCHAR(80) NOT NULL,
  village                VARCHAR(120) NOT NULL,
  category_code          VARCHAR(50) NOT NULL REFERENCES legal.legal_categories(code),
  description            TEXT NOT NULL,
  incident_date          DATE,
  responsible_dept       VARCHAR(140),
  compensation_claimed   NUMERIC(16,2),
  compensation_received  NUMERIC(16,2),
  official_reference     VARCHAR(120),
  urgency                VARCHAR(20) NOT NULL DEFAULT 'NORMAL' CHECK (urgency IN ('LOW','NORMAL','HIGH','URGENT')),
  assistance_required    VARCHAR(120) NOT NULL,
  legal_aid_preferred    BOOLEAN NOT NULL DEFAULT FALSE,
  doc_sharing_consent    BOOLEAN NOT NULL DEFAULT FALSE,
  linked_grievance_id    VARCHAR(60),
  assigned_advocate_id   UUID REFERENCES legal.legal_contributors(id),
  conflict_check_passed  BOOLEAN NOT NULL DEFAULT FALSE,
  verified_deadline      DATE,
  status                 VARCHAR(30) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN','CONFLICT_CHECK','ASSIGNED','IN_PROGRESS','RESOLVED','CLOSED')),
  outcome_summary        TEXT,
  is_synthetic_demo      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legal.land_acquisition_cases (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  legal_request_id         UUID REFERENCES legal.legal_requests(id),
  project_name             VARCHAR(200) NOT NULL,
  acquiring_authority      VARCHAR(180) NOT NULL,
  applicable_enactment     VARCHAR(80) NOT NULL, -- RFCTLARR_2013|NH_ACT_1956|TN_HIGHWAYS_2001|TN_STATE_ENACTMENT
  notification_ref         VARCHAR(120),
  district                 VARCHAR(80) NOT NULL,
  survey_number            VARCHAR(80) NOT NULL,
  total_extent_acres       NUMERIC(12,3) NOT NULL,
  acquired_extent_acres    NUMERIC(12,3) NOT NULL,
  remaining_usability      VARCHAR(120),
  land_classification      VARCHAR(80),
  market_valuation_inr     NUMERIC(16,2),
  assets_crops_trees_inr   NUMERIC(16,2),
  wells_buildings_inr      NUMERIC(16,2),
  compensation_award_inr   NUMERIC(16,2),
  compensation_received    NUMERIC(16,2),
  rehabilitation_benefits  TEXT,
  remedy_stage             VARCHAR(80),          -- objection|hearing|reference|arbitration
  advocate_verified_due    DATE,
  is_synthetic_demo        BOOLEAN NOT NULL DEFAULT FALSE,
  created_at               TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legal.compensation_registry_versions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registry_code     VARCHAR(50) NOT NULL,
  version_number    INTEGER NOT NULL DEFAULT 1,
  category_code     VARCHAR(50) NOT NULL,
  title_en          VARCHAR(200) NOT NULL,
  title_ta          VARCHAR(200) NOT NULL,
  policy_stage      VARCHAR(30) NOT NULL CHECK (policy_stage IN ('ANNOUNCEMENT','NOTIFIED_POLICY','SANCTIONED','PAID')),
  official_go_ref   VARCHAR(140) NOT NULL,
  department        VARCHAR(140) NOT NULL,
  rate_summary_en   TEXT NOT NULL,
  rate_summary_ta   TEXT NOT NULL,
  effective_from    DATE NOT NULL,
  source_url        TEXT NOT NULL,
  verified_status   VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (verified_status IN ('PENDING','VERIFIED')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legal.collective_matters (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en           VARCHAR(200) NOT NULL,
  title_ta           VARCHAR(200) NOT NULL,
  project_name       VARCHAR(200) NOT NULL,
  district           VARCHAR(80) NOT NULL,
  affected_villages  TEXT NOT NULL,
  participant_count  INTEGER NOT NULL DEFAULT 1,
  is_synthetic_demo  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legal.legal_aid_referrals (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  legal_request_id  UUID REFERENCES legal.legal_requests(id),
  authority_level   VARCHAR(30) NOT NULL CHECK (authority_level IN ('NALSA','TNSLSA','DLSA','TLSC')),
  district          VARCHAR(80) NOT NULL,
  helpline          VARCHAR(20) NOT NULL DEFAULT '15100',
  eligibility_basis VARCHAR(180) NOT NULL,
  status            VARCHAR(20) NOT NULL DEFAULT 'REFERRED',
  is_synthetic_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legal.legal_case_documents (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  legal_request_id UUID NOT NULL REFERENCES legal.legal_requests(id),
  file_name        VARCHAR(200) NOT NULL,
  doc_type         VARCHAR(60) NOT NULL,
  uploaded_by      VARCHAR(100) NOT NULL,
  consent_granted  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legal.legal_case_timeline (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  legal_request_id UUID NOT NULL REFERENCES legal.legal_requests(id),
  event_type       VARCHAR(50) NOT NULL,
  actor_role       VARCHAR(40) NOT NULL,
  note             TEXT NOT NULL,
  occurred_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
