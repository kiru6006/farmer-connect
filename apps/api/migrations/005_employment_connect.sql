-- Uzhavar Uravu (TN-IFN) BRD v3.1 Migration: Employment & Livelihood Connect
CREATE SCHEMA IF NOT EXISTS employment;

-- Independent Configurable Master Data
CREATE TABLE IF NOT EXISTS employment.employment_categories (
  code        VARCHAR(40) PRIMARY KEY,
  name_en     VARCHAR(120) NOT NULL,
  name_ta     VARCHAR(120) NOT NULL,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS employment.qualification_master (
  code        VARCHAR(40) PRIMARY KEY,
  name_en     VARCHAR(120) NOT NULL,
  name_ta     VARCHAR(120) NOT NULL,
  level_order SMALLINT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS employment.designation_master (
  code          VARCHAR(50) PRIMARY KEY,
  category_code VARCHAR(40) NOT NULL REFERENCES employment.employment_categories(code),
  name_en       VARCHAR(120) NOT NULL,
  name_ta       VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS employment.skill_master (
  code          VARCHAR(50) PRIMARY KEY,
  category_code VARCHAR(40) NOT NULL REFERENCES employment.employment_categories(code),
  name_en       VARCHAR(120) NOT NULL,
  name_ta       VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS employment.constituency_master (
  ac_code       VARCHAR(10) PRIMARY KEY,
  district_code VARCHAR(20) NOT NULL DEFAULT 'TN-DPI',
  name_en       VARCHAR(120) NOT NULL,
  name_ta       VARCHAR(120) NOT NULL
);

-- Core Transactional Tables
CREATE TABLE IF NOT EXISTS employment.job_seeker_profiles (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name              VARCHAR(150) NOT NULL,
  mobile_enc             TEXT NOT NULL,
  mobile_masked          VARCHAR(20) NOT NULL,
  district               VARCHAR(80) NOT NULL DEFAULT 'Dharmapuri',
  constituency_code      VARCHAR(10) NOT NULL REFERENCES employment.constituency_master(ac_code),
  panchayat              VARCHAR(120) NOT NULL,
  village                VARCHAR(120) NOT NULL,
  highest_qualification  VARCHAR(40), -- NULL allowed for practical-skills-only workers
  specialisation         VARCHAR(120),
  primary_skill          VARCHAR(80) NOT NULL,
  secondary_skills_json  JSONB NOT NULL DEFAULT '[]'::jsonb,
  experience_type        VARCHAR(20) NOT NULL CHECK (experience_type IN ('FRESHER','EXPERIENCED')),
  experience_years       SMALLINT NOT NULL DEFAULT 0,
  current_designation    VARCHAR(120),
  expected_designation   VARCHAR(120),
  current_salary_inr     NUMERIC(12,2),
  expected_salary_inr    NUMERIC(12,2),
  preferred_location     VARCHAR(150) NOT NULL,
  employment_type        VARCHAR(40) NOT NULL, -- full_time|part_time|daily_wage|seasonal|internship|apprenticeship|remote
  availability           VARCHAR(60) NOT NULL,
  notice_period_days     SMALLINT NOT NULL DEFAULT 0,
  cv_file_name           VARCHAR(200),
  cv_mime_type           VARCHAR(80),
  cv_storage_key         TEXT,
  is_visible             BOOLEAN NOT NULL DEFAULT TRUE,
  contact_consent        BOOLEAN NOT NULL DEFAULT FALSE,
  age_confirmed_18_plus  BOOLEAN NOT NULL DEFAULT TRUE,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employment.employers (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_name            VARCHAR(200) NOT NULL,
  org_type            VARCHAR(60) NOT NULL, -- farmer|fpo|shg|college|business|industry|ngo|govt
  contact_name        VARCHAR(150) NOT NULL,
  contact_mobile_enc  TEXT NOT NULL,
  contact_email       VARCHAR(150),
  constituency_code   VARCHAR(10) NOT NULL REFERENCES employment.constituency_master(ac_code),
  verification_status VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (verification_status IN ('PENDING','VERIFIED','REJECTED')),
  verified_by         VARCHAR(80),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employment.job_postings (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id            UUID NOT NULL REFERENCES employment.employers(id),
  category_code          VARCHAR(40) NOT NULL REFERENCES employment.employment_categories(code),
  designation            VARCHAR(150) NOT NULL,
  required_qualification VARCHAR(40),
  specialisation         VARCHAR(120),
  primary_skill          VARCHAR(80) NOT NULL,
  secondary_skills_json  JSONB NOT NULL DEFAULT '[]'::jsonb,
  required_exp_years     SMALLINT NOT NULL DEFAULT 0,
  vacancies_count        INTEGER NOT NULL CHECK (vacancies_count > 0),
  salary_min_inr         NUMERIC(12,2),
  salary_max_inr         NUMERIC(12,2),
  salary_period          VARCHAR(20) NOT NULL DEFAULT 'monthly', -- daily|monthly|project|negotiable
  work_location          VARCHAR(150) NOT NULL,
  location_scope         VARCHAR(20) NOT NULL DEFAULT 'DISTRICT' CHECK (location_scope IN ('LOCAL','DISTRICT','INTERSTATE','REMOTE')),
  constituency_code      VARCHAR(10) NOT NULL REFERENCES employment.constituency_master(ac_code),
  employment_type        VARCHAR(40) NOT NULL,
  application_deadline   DATE NOT NULL,
  description            TEXT NOT NULL,
  moderation_status      VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (moderation_status IN ('PENDING','PUBLISHED','REJECTED','EXPIRED','CLOSED')),
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employment.job_applications (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id         UUID NOT NULL REFERENCES employment.job_postings(id),
  seeker_id      UUID NOT NULL REFERENCES employment.job_seeker_profiles(id),
  status         VARCHAR(20) NOT NULL DEFAULT 'SUBMITTED' CHECK (status IN ('SUBMITTED','SHORTLISTED','INTERVIEW','OFFERED','JOINED','WITHDRAWN')),
  note           TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (job_id, seeker_id)
);

CREATE TABLE IF NOT EXISTS employment.application_status_history (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES employment.job_applications(id),
  from_status    VARCHAR(20),
  to_status      VARCHAR(20) NOT NULL,
  actor_role     VARCHAR(40) NOT NULL,
  note           TEXT,
  occurred_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employment.worker_groups (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_name        VARCHAR(180) NOT NULL,
  coordinator_name  VARCHAR(150) NOT NULL,
  constituency_code VARCHAR(10) NOT NULL REFERENCES employment.constituency_master(ac_code),
  primary_skill     VARCHAR(80) NOT NULL,
  total_workers     INTEGER NOT NULL CHECK (total_workers > 0),
  available_workers INTEGER NOT NULL CHECK (available_workers >= 0),
  daily_wage_inr    NUMERIC(10,2),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employment.workforce_allocations (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_group_id   UUID NOT NULL REFERENCES employment.worker_groups(id),
  requested_by      VARCHAR(150) NOT NULL,
  allocated_workers INTEGER NOT NULL CHECK (allocated_workers > 0),
  work_date         DATE NOT NULL,
  status            VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED' CHECK (status IN ('CONFIRMED','CANCELLED','COMPLETED')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employment.employment_reports (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_type VARCHAR(20) NOT NULL CHECK (target_type IN ('JOB','EMPLOYER')),
  target_id   UUID NOT NULL,
  reported_by VARCHAR(120) NOT NULL,
  reason      TEXT NOT NULL,
  status      VARCHAR(20) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN','INVESTIGATING','RESOLVED')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employment.employment_audit_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_role  VARCHAR(40) NOT NULL,
  actor_id    VARCHAR(100) NOT NULL,
  action      VARCHAR(80) NOT NULL,
  entity_type VARCHAR(40) NOT NULL,
  entity_id   VARCHAR(80) NOT NULL,
  detail      TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
