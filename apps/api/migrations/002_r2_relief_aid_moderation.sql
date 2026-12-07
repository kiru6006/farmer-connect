-- Uzhavar Uravu (TN-IFN) R2 Migration: Disaster Incidents, Mutual Assistance & Moderation Queue
CREATE SCHEMA IF NOT EXISTS disaster;
CREATE SCHEMA IF NOT EXISTS assistance;

CREATE TABLE IF NOT EXISTS disaster.incidents (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reported_by         UUID NOT NULL REFERENCES identity.users(id),
  incident_type       VARCHAR(50) NOT NULL, -- wildlife|drought|flood|cyclone|pest
  geo_unit_id         UUID NOT NULL REFERENCES geography.geo_units(id),
  crop_or_animal      VARCHAR(120) NOT NULL,
  affected_acres      NUMERIC(12,3),
  damage_percent      SMALLINT CHECK (damage_percent BETWEEN 0 AND 100),
  estimated_loss_inr  NUMERIC(16,2),
  status              VARCHAR(30) NOT NULL DEFAULT 'REPORTED',
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS assistance.help_posts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  posted_by   UUID NOT NULL REFERENCES identity.users(id),
  post_type   VARCHAR(20) NOT NULL CHECK (post_type IN ('OFFER','REQUEST')),
  category    VARCHAR(40) NOT NULL, -- seeds|equipment|labour|fodder|transport
  title_ta    VARCHAR(200) NOT NULL,
  title_en    VARCHAR(200) NOT NULL,
  geo_unit_id UUID NOT NULL REFERENCES geography.geo_units(id),
  is_free     BOOLEAN NOT NULL DEFAULT TRUE,
  status      VARCHAR(20) NOT NULL DEFAULT 'OPEN',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS governance.moderation_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_type VARCHAR(40) NOT NULL,
  target_id   VARCHAR(80) NOT NULL,
  reason      TEXT NOT NULL,
  status      VARCHAR(20) NOT NULL DEFAULT 'OPEN',
  resolved_by UUID REFERENCES identity.users(id),
  outcome     VARCHAR(40),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
