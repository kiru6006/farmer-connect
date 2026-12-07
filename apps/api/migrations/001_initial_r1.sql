-- Uzhavar Uravu (TN-IFN) R1 Initial Schema (PostgreSQL 16 + PostGIS + pg_trgm)
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE SCHEMA IF NOT EXISTS identity;
CREATE SCHEMA IF NOT EXISTS geography;
CREATE SCHEMA IF NOT EXISTS farmer;
CREATE SCHEMA IF NOT EXISTS community;
CREATE SCHEMA IF NOT EXISTS messaging;
CREATE SCHEMA IF NOT EXISTS welfare;
CREATE SCHEMA IF NOT EXISTS grievance;
CREATE SCHEMA IF NOT EXISTS governance;

CREATE TABLE IF NOT EXISTS identity.users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_hash      BYTEA UNIQUE NOT NULL,
  phone_enc       BYTEA NOT NULL,
  can_id_hash     BYTEA UNIQUE,
  can_id_enc      BYTEA,
  preferred_lang  VARCHAR(10) NOT NULL DEFAULT 'ta',
  totp_secret_enc BYTEA,
  status          VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at      TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS identity.consents (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES identity.users(id),
  purpose        VARCHAR(50) NOT NULL,
  policy_version VARCHAR(20) NOT NULL,
  granted        BOOLEAN NOT NULL,
  recorded_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS geography.geo_units (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  state_code        VARCHAR(10) NOT NULL DEFAULT 'TN',
  level             VARCHAR(20) NOT NULL CHECK (level IN ('STATE','DISTRICT','TALUK','BLOCK','PANCHAYAT','VILLAGE')),
  lgd_code          VARCHAR(30) UNIQUE NOT NULL,
  name_en           VARCHAR(200) NOT NULL,
  name_ta           VARCHAR(200) NOT NULL,
  parent_id         UUID REFERENCES geography.geo_units(id),
  enabled_for_pilot BOOLEAN NOT NULL DEFAULT FALSE,
  centroid          GEOGRAPHY(POINT, 4326)
);

CREATE TABLE IF NOT EXISTS farmer.farmer_profiles (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID UNIQUE NOT NULL REFERENCES identity.users(id),
  display_name       VARCHAR(150) NOT NULL,
  farmer_category    VARCHAR(40) NOT NULL,
  land_band          VARCHAR(30),
  water_source       VARCHAR(40),
  district_id        UUID NOT NULL REFERENCES geography.geo_units(id),
  block_id           UUID NOT NULL REFERENCES geography.geo_units(id),
  verification_level SMALLINT NOT NULL DEFAULT 1 CHECK (verification_level BETWEEN 0 AND 4),
  profile_visibility VARCHAR(20) NOT NULL DEFAULT 'RESTRICTED',
  contact_visibility VARCHAR(20) NOT NULL DEFAULT 'PRIVATE',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS welfare.source_documents (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doc_type       VARCHAR(30) NOT NULL,
  source_url     TEXT NOT NULL,
  content_sha256 CHAR(64) NOT NULL,
  issuing_dept   VARCHAR(150) NOT NULL,
  fetched_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS welfare.scheme_versions (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scheme_code        VARCHAR(40) NOT NULL,
  version_number     INTEGER NOT NULL,
  state_code         VARCHAR(10) NOT NULL DEFAULT 'TN',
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

CREATE TABLE IF NOT EXISTS grievance.grievances (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_number         VARCHAR(40) UNIQUE NOT NULL,
  reported_by         UUID NOT NULL REFERENCES identity.users(id),
  category            VARCHAR(60) NOT NULL,
  title               VARCHAR(250) NOT NULL,
  description         TEXT NOT NULL,
  geo_unit_id         UUID NOT NULL REFERENCES geography.geo_units(id),
  estimated_loss_inr  NUMERIC(16,2),
  status              VARCHAR(30) NOT NULL DEFAULT 'SUBMITTED',
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS governance.audit_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id    UUID NOT NULL,
  action      VARCHAR(80) NOT NULL,
  entity_type VARCHAR(60) NOT NULL,
  entity_id   UUID NOT NULL,
  before_json JSONB,
  after_json  JSONB,
  reason      TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
