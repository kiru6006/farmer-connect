-- Uzhavar Uravu (TN-IFN) R3 Migration: FPO Marketplace Wedge (No Payments) & Water/Farm Registry
CREATE SCHEMA IF NOT EXISTS marketplace;
CREATE SCHEMA IF NOT EXISTS irrigation;
CREATE SCHEMA IF NOT EXISTS cultivation;

CREATE TABLE IF NOT EXISTS marketplace.fpo_listings (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_org_id      UUID NOT NULL,
  category           VARCHAR(40) NOT NULL, -- produce_lot|nursery|certified_seeds
  title_en           VARCHAR(200) NOT NULL,
  title_ta           VARCHAR(200) NOT NULL,
  quantity_kg        NUMERIC(14,3) NOT NULL,
  indicative_price   NUMERIC(14,2) NOT NULL,
  licence_number     VARCHAR(80),          -- Mandatory for nursery/certified_seeds
  district_id        UUID NOT NULL REFERENCES geography.geo_units(id),
  verified_seller    BOOLEAN NOT NULL DEFAULT FALSE,
  status             VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS irrigation.water_resources (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en         VARCHAR(200) NOT NULL,
  name_ta         VARCHAR(200) NOT NULL,
  resource_type   VARCHAR(40) NOT NULL,    -- tank|check_dam|canal|lake
  district_id     UUID NOT NULL REFERENCES geography.geo_units(id),
  storage_percent SMALLINT CHECK (storage_percent BETWEEN 0 AND 100),
  needs_desilting BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cultivation.crop_seasons (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id      UUID NOT NULL REFERENCES farmer.farmer_profiles(id),
  crop_name      VARCHAR(100) NOT NULL,
  season_name    VARCHAR(60) NOT NULL,
  acres          NUMERIC(12,3) NOT NULL,
  sowing_date    DATE NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
