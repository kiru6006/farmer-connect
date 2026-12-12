-- Migration 009: Complete Tamil Nadu Geographic Master Data (Dual Hierarchy + Urban Local Bodies)
-- Preserves strict separation between:
--   A. Revenue Administration: District -> Revenue Division -> Taluk -> Firka -> Revenue Village
--   B. Rural Local Government: District -> Development Block -> Village Panchayat -> Habitation
--   C. Urban Local Bodies:     District -> Urban Local Body (Corp/Municipality/Town Panchayat) -> Ward
-- Non-1:1 cross-references are stored exclusively in geo_location_mappings.

CREATE TABLE IF NOT EXISTS geo_data_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    department VARCHAR(200) NOT NULL,
    dataset_name VARCHAR(250) NOT NULL,
    source_file_ref VARCHAR(500),
    retrieval_date DATE NOT NULL,
    effective_date DATE,
    version VARCHAR(60) NOT NULL DEFAULT '1.0',
    imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    validation_status VARCHAR(40) NOT NULL DEFAULT 'VERIFIED'
);

CREATE TABLE IF NOT EXISTS geo_import_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id UUID REFERENCES geo_data_sources(id),
    entity_type VARCHAR(60) NOT NULL,
    records_total INTEGER NOT NULL DEFAULT 0,
    records_imported INTEGER NOT NULL DEFAULT 0,
    records_rejected INTEGER NOT NULL DEFAULT 0,
    status VARCHAR(30) NOT NULL DEFAULT 'COMPLETED',
    rejected_report JSONB NOT NULL DEFAULT '[]'::jsonb,
    imported_by VARCHAR(120) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    rolled_back_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS geo_districts (
    id VARCHAR(64) PRIMARY KEY,
    lgd_code VARCHAR(32) UNIQUE,
    name_en VARCHAR(120) NOT NULL,
    name_ta VARCHAR(160) NOT NULL,
    approx_lat NUMERIC(9, 6),
    approx_lng NUMERIC(9, 6),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    source_id UUID REFERENCES geo_data_sources(id),
    last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS geo_revenue_divisions (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    official_code VARCHAR(32),
    name_en VARCHAR(140) NOT NULL,
    name_ta VARCHAR(180) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS geo_taluks (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    revenue_division_id VARCHAR(64) REFERENCES geo_revenue_divisions(id),
    official_code VARCHAR(32),
    name_en VARCHAR(140) NOT NULL,
    name_ta VARCHAR(180) NOT NULL,
    approx_lat NUMERIC(9, 6),
    approx_lng NUMERIC(9, 6),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    source VARCHAR(200) NOT NULL DEFAULT 'TN Revenue Administration / LGD',
    last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS geo_firkas (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    taluk_id VARCHAR(64) NOT NULL REFERENCES geo_taluks(id),
    official_code VARCHAR(32),
    name_en VARCHAR(140) NOT NULL,
    name_ta VARCHAR(180) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS geo_revenue_villages (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    taluk_id VARCHAR(64) NOT NULL REFERENCES geo_taluks(id),
    firka_id VARCHAR(64) REFERENCES geo_firkas(id),
    official_code VARCHAR(32),
    name_en VARCHAR(160) NOT NULL,
    name_ta VARCHAR(200) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS geo_development_blocks (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    lgd_code VARCHAR(32),
    name_en VARCHAR(140) NOT NULL,
    name_ta VARCHAR(180) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    source VARCHAR(200) NOT NULL DEFAULT 'TN RDPR / LGD',
    last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS geo_village_panchayats (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    block_id VARCHAR(64) NOT NULL REFERENCES geo_development_blocks(id),
    lgd_code VARCHAR(32),
    name_en VARCHAR(160) NOT NULL,
    name_ta VARCHAR(200) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    source_dataset VARCHAR(200) NOT NULL DEFAULT 'TN RDPR / LGD',
    last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS geo_habitations (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    block_id VARCHAR(64) NOT NULL REFERENCES geo_development_blocks(id),
    panchayat_id VARCHAR(64) NOT NULL REFERENCES geo_village_panchayats(id),
    official_code VARCHAR(32),
    name_en VARCHAR(160) NOT NULL,
    name_ta VARCHAR(200) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS geo_urban_local_bodies (
    id VARCHAR(64) PRIMARY KEY,
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    ulb_type VARCHAR(40) NOT NULL CHECK (ulb_type IN ('MUNICIPAL_CORPORATION', 'MUNICIPALITY', 'TOWN_PANCHAYAT')),
    lgd_code VARCHAR(32),
    name_en VARCHAR(160) NOT NULL,
    name_ta VARCHAR(200) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS geo_wards (
    id VARCHAR(64) PRIMARY KEY,
    ulb_id VARCHAR(64) NOT NULL REFERENCES geo_urban_local_bodies(id),
    ward_number VARCHAR(20) NOT NULL,
    name_en VARCHAR(160),
    name_ta VARCHAR(200),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

-- Non-1:1 validated cross-hierarchy mapping (never forces taluk == block)
CREATE TABLE IF NOT EXISTS geo_location_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    district_id VARCHAR(64) NOT NULL REFERENCES geo_districts(id),
    taluk_id VARCHAR(64) REFERENCES geo_taluks(id),
    revenue_village_id VARCHAR(64) REFERENCES geo_revenue_villages(id),
    block_id VARCHAR(64) REFERENCES geo_development_blocks(id),
    panchayat_id VARCHAR(64) REFERENCES geo_village_panchayats(id),
    mapping_source VARCHAR(160) NOT NULL,
    verified BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS geo_location_aliases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type VARCHAR(40) NOT NULL,
    entity_id VARCHAR(64) NOT NULL,
    alias_text VARCHAR(200) NOT NULL,
    lang VARCHAR(10) NOT NULL DEFAULT 'en'
);

CREATE INDEX IF NOT EXISTS idx_geo_taluks_district ON geo_taluks(district_id);
CREATE INDEX IF NOT EXISTS idx_geo_blocks_district ON geo_development_blocks(district_id);
CREATE INDEX IF NOT EXISTS idx_geo_panchayats_block ON geo_village_panchayats(block_id);
CREATE INDEX IF NOT EXISTS idx_geo_panchayats_district ON geo_village_panchayats(district_id);
CREATE INDEX IF NOT EXISTS idx_geo_habitations_panchayat ON geo_habitations(panchayat_id);
CREATE INDEX IF NOT EXISTS idx_geo_ulb_district ON geo_urban_local_bodies(district_id);
CREATE INDEX IF NOT EXISTS idx_geo_aliases_text ON geo_location_aliases(LOWER(alias_text));
