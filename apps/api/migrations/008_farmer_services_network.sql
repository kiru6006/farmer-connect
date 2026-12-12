-- Uzhavar Uravu Farmer Services Network Migration (17 Categories A-Q, Quotes, Bookings & Verification)
CREATE SCHEMA IF NOT EXISTS services;

CREATE TABLE IF NOT EXISTS services.service_categories (
  code         VARCHAR(40) PRIMARY KEY,
  group_letter CHAR(1) NOT NULL,
  name_en      VARCHAR(140) NOT NULL,
  name_ta      VARCHAR(140) NOT NULL,
  purpose_en   VARCHAR(220) NOT NULL,
  purpose_ta   VARCHAR(220) NOT NULL,
  is_active    BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS services.service_providers (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                 VARCHAR(180) NOT NULL,
  provider_type        VARCHAR(50) NOT NULL,
  category_code        VARCHAR(40) NOT NULL REFERENCES services.service_categories(code),
  subcategories_json   JSONB NOT NULL DEFAULT '[]'::jsonb,
  district             VARCHAR(80) NOT NULL,
  taluk                VARCHAR(80) NOT NULL,
  village              VARCHAR(120) NOT NULL,
  farm_visit_available BOOLEAN NOT NULL DEFAULT TRUE,
  emergency_available  BOOLEAN NOT NULL DEFAULT FALSE,
  is_free_service      BOOLEAN NOT NULL DEFAULT FALSE,
  pricing_summary      VARCHAR(140) NOT NULL,
  verification_level   VARCHAR(40) NOT NULL DEFAULT 'BASIC_PROFILE', -- BASIC_PROFILE|IDENTITY_VERIFIED|BUSINESS_VERIFIED|PROFESSIONAL_VERIFIED|INSTITUTION_VERIFIED|COMMUNITY_CONTRIBUTOR
  credential_ref       VARCHAR(100),
  tamil_supported      BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo_data         BOOLEAN NOT NULL DEFAULT FALSE,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services.service_requests (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_code       VARCHAR(40) UNIQUE NOT NULL,
  farmer_name        VARCHAR(150) NOT NULL,
  category_code      VARCHAR(40) NOT NULL REFERENCES services.service_categories(code),
  subcategory        VARCHAR(120) NOT NULL,
  description        TEXT NOT NULL,
  district           VARCHAR(80) NOT NULL,
  taluk              VARCHAR(80) NOT NULL,
  village            VARCHAR(120) NOT NULL,
  details_json       JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_emergency       BOOLEAN NOT NULL DEFAULT FALSE,
  voice_transcript   TEXT,
  voice_confirmed    BOOLEAN NOT NULL DEFAULT FALSE,
  accepted_quote_id  UUID,
  status             VARCHAR(30) NOT NULL DEFAULT 'SUBMITTED',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services.service_request_quotes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id      UUID NOT NULL REFERENCES services.service_requests(id),
  provider_id     UUID NOT NULL REFERENCES services.service_providers(id),
  provider_name   VARCHAR(180) NOT NULL,
  amount_inr      NUMERIC(14,2) NOT NULL,
  pricing_basis   VARCHAR(80) NOT NULL,
  available_date  DATE NOT NULL,
  notes           TEXT,
  status          VARCHAR(20) NOT NULL DEFAULT 'PENDING', -- PENDING|ACCEPTED|REJECTED
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services.service_booking_status_history (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id  UUID NOT NULL REFERENCES services.service_requests(id),
  from_status VARCHAR(30),
  to_status   VARCHAR(30) NOT NULL,
  actor_role  VARCHAR(40) NOT NULL,
  note        TEXT,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services.service_disputes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id  UUID REFERENCES services.service_requests(id),
  provider_id UUID REFERENCES services.service_providers(id),
  reported_by VARCHAR(150) NOT NULL,
  reason      TEXT NOT NULL,
  status      VARCHAR(20) NOT NULL DEFAULT 'OPEN',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
