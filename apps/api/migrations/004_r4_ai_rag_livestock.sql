-- Uzhavar Uravu (TN-IFN) R4 Migration: Livestock Register & Grounded AI Corpus (pgvector)
CREATE SCHEMA IF NOT EXISTS livestock;
CREATE SCHEMA IF NOT EXISTS intelligence;

CREATE TABLE IF NOT EXISTS livestock.animals (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id          UUID NOT NULL REFERENCES identity.users(id),
  species           VARCHAR(40) NOT NULL, -- cattle|buffalo|goat|sheep|poultry
  breed             VARCHAR(80),
  head_count        INTEGER NOT NULL DEFAULT 1,
  last_vaccinated   DATE,
  next_due_date     DATE,
  insured           BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS intelligence.ai_requests (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES identity.users(id),
  sanitized_query TEXT NOT NULL,
  pii_redacted    BOOLEAN NOT NULL DEFAULT FALSE,
  refused         BOOLEAN NOT NULL DEFAULT FALSE,
  citations_json  JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
