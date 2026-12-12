-- Uzhavar Uravu (DOC-26-UZHAVAR-EXCHANGE) Migration: Uzhavar Exchange & Agricultural Expert Network
CREATE SCHEMA IF NOT EXISTS exchange;

CREATE TABLE IF NOT EXISTS exchange.location_master (
  lgd_code       VARCHAR(30) PRIMARY KEY,
  hierarchy_type VARCHAR(20) NOT NULL CHECK (hierarchy_type IN ('REVENUE','LOCAL_GOVT')),
  level          VARCHAR(30) NOT NULL, -- STATE|DISTRICT|TALUK|FIRKA|REVENUE_VILLAGE|BLOCK|PANCHAYAT|HABITATION
  parent_lgd     VARCHAR(30),
  name_en        VARCHAR(140) NOT NULL,
  name_ta        VARCHAR(140) NOT NULL
);

CREATE TABLE IF NOT EXISTS exchange.exchange_posts (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_type           VARCHAR(40) NOT NULL,
  owner_id            VARCHAR(80) NOT NULL,
  owner_name          VARCHAR(150) NOT NULL,
  title               VARCHAR(220) NOT NULL,
  summary             TEXT NOT NULL,
  crop_or_item        VARCHAR(120),
  quantity            NUMERIC(14,3),
  unit                VARCHAR(30),
  expected_price_inr  NUMERIC(14,2),
  is_official_price   BOOLEAN NOT NULL DEFAULT FALSE,
  district            VARCHAR(80) NOT NULL,
  taluk_or_block      VARCHAR(80) NOT NULL,
  village_approx      VARCHAR(120) NOT NULL,
  exact_pickup_priv   TEXT,                 -- Never exposed publicly; shared only after consent
  voice_transcript    TEXT,
  voice_confirmed     BOOLEAN NOT NULL DEFAULT FALSE,
  is_demo             BOOLEAN NOT NULL DEFAULT FALSE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.produce_listings (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_name          VARCHAR(150) NOT NULL,
  crop_name           VARCHAR(120) NOT NULL,
  variety             VARCHAR(100),
  total_quantity      NUMERIC(14,3) NOT NULL CHECK (total_quantity > 0),
  available_quantity  NUMERIC(14,3) NOT NULL CHECK (available_quantity >= 0),
  unit                VARCHAR(30) NOT NULL DEFAULT 'kg',
  grade               VARCHAR(40),
  expected_price_inr  NUMERIC(14,2),
  negotiable          BOOLEAN NOT NULL DEFAULT TRUE,
  district            VARCHAR(80) NOT NULL,
  taluk               VARCHAR(80) NOT NULL,
  village_approx      VARCHAR(120) NOT NULL,
  is_demo             BOOLEAN NOT NULL DEFAULT FALSE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.buyer_requirements (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_name         VARCHAR(150) NOT NULL,
  crop_name          VARCHAR(120) NOT NULL,
  required_quantity  NUMERIC(14,3) NOT NULL CHECK (required_quantity > 0),
  unit               VARCHAR(30) NOT NULL DEFAULT 'kg',
  target_price_inr   NUMERIC(14,2),
  district           VARCHAR(80) NOT NULL,
  is_demo            BOOLEAN NOT NULL DEFAULT FALSE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.transport_offerings (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_name         VARCHAR(150) NOT NULL,
  vehicle_type          VARCHAR(80) NOT NULL,
  origin_district       VARCHAR(80) NOT NULL,
  destination_market    VARCHAR(120) NOT NULL,
  total_capacity_kg     NUMERIC(14,2) NOT NULL CHECK (total_capacity_kg > 0),
  available_capacity_kg NUMERIC(14,2) NOT NULL CHECK (available_capacity_kg >= 0),
  est_cost_per_kg_inr   NUMERIC(10,2) NOT NULL DEFAULT 2.50,
  departure_date        DATE NOT NULL,
  provider_verified     BOOLEAN NOT NULL DEFAULT FALSE,
  is_demo               BOOLEAN NOT NULL DEFAULT FALSE,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.transport_allocations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  offering_id   UUID NOT NULL REFERENCES exchange.transport_offerings(id),
  farmer_name   VARCHAR(150) NOT NULL,
  crop_name     VARCHAR(100) NOT NULL,
  weight_kg     NUMERIC(14,2) NOT NULL CHECK (weight_kg > 0),
  est_share_inr NUMERIC(14,2) NOT NULL,
  status        VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.expert_profiles (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name              VARCHAR(150) NOT NULL,
  district               VARCHAR(80) NOT NULL,
  specialisations_json   JSONB NOT NULL DEFAULT '[]'::jsonb,
  service_mode           VARCHAR(20) NOT NULL DEFAULT 'FREE' CHECK (service_mode IN ('FREE','PAID','HYBRID')),
  community_verified     BOOLEAN NOT NULL DEFAULT FALSE,
  professional_verified  BOOLEAN NOT NULL DEFAULT FALSE,
  credential_ref         VARCHAR(100),
  is_demo                BOOLEAN NOT NULL DEFAULT FALSE,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.farmer_queries (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_name VARCHAR(150) NOT NULL,
  district    VARCHAR(80) NOT NULL,
  crop_name   VARCHAR(100) NOT NULL,
  question    TEXT NOT NULL,
  status      VARCHAR(20) NOT NULL DEFAULT 'OPEN',
  is_demo     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.expert_responses (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  query_id    UUID NOT NULL REFERENCES exchange.farmer_queries(id),
  author_name VARCHAR(150) NOT NULL,
  is_followup BOOLEAN NOT NULL DEFAULT FALSE,
  body        TEXT NOT NULL,
  source_ref  TEXT,
  is_demo     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exchange.seed_nursery_offerings (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_name  VARCHAR(150) NOT NULL,
  item_type      VARCHAR(30) NOT NULL CHECK (item_type IN ('SEED','NURSERY','PLANT_SERVICE')),
  crop_or_plant  VARCHAR(120) NOT NULL,
  district       VARCHAR(80) NOT NULL,
  service_mode   VARCHAR(20) NOT NULL DEFAULT 'PAID' CHECK (service_mode IN ('FREE','PAID')),
  licence_ref    VARCHAR(100),
  is_demo        BOOLEAN NOT NULL DEFAULT FALSE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
