from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import Boolean, DateTime, Float, Integer, String, Text, create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

DATABASE_URL = os.getenv("EMPLOYMENT_DATABASE_URL", "sqlite:///./employment_connect.db")

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, future=True, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False, expire_on_commit=False)


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _uuid() -> str:
    return str(uuid4())


class Base(DeclarativeBase):
    pass


class EmploymentCategoryModel(Base):
    __tablename__ = "employment_categories"
    code: Mapped[str] = mapped_column(String(40), primary_key=True)
    name_en: Mapped[str] = mapped_column(String(120), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(120), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)


class QualificationMasterModel(Base):
    __tablename__ = "qualification_master"
    code: Mapped[str] = mapped_column(String(40), primary_key=True)
    name_en: Mapped[str] = mapped_column(String(120), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(120), nullable=False)
    level_order: Mapped[int] = mapped_column(Integer, default=0)


class DesignationMasterModel(Base):
    __tablename__ = "designation_master"
    code: Mapped[str] = mapped_column(String(50), primary_key=True)
    category_code: Mapped[str] = mapped_column(String(40), nullable=False)
    name_en: Mapped[str] = mapped_column(String(120), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(120), nullable=False)


class SkillMasterModel(Base):
    __tablename__ = "skill_master"
    code: Mapped[str] = mapped_column(String(50), primary_key=True)
    category_code: Mapped[str] = mapped_column(String(40), nullable=False)
    name_en: Mapped[str] = mapped_column(String(120), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(120), nullable=False)


class ConstituencyMasterModel(Base):
    __tablename__ = "constituency_master"
    ac_code: Mapped[str] = mapped_column(String(10), primary_key=True)
    district_code: Mapped[str] = mapped_column(String(20), default="TN-DPI")
    name_en: Mapped[str] = mapped_column(String(120), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(120), nullable=False)


class JobSeekerModel(Base):
    __tablename__ = "job_seeker_profiles"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    full_name: Mapped[str] = mapped_column(String(150), nullable=False)
    mobile_private: Mapped[str] = mapped_column(String(40), nullable=False)
    mobile_masked: Mapped[str] = mapped_column(String(20), nullable=False)
    district: Mapped[str] = mapped_column(String(80), default="Dharmapuri")
    constituency_code: Mapped[str] = mapped_column(String(10), nullable=False)
    panchayat: Mapped[str] = mapped_column(String(120), nullable=False)
    village: Mapped[str] = mapped_column(String(120), nullable=False)
    highest_qualification: Mapped[str | None] = mapped_column(String(40), nullable=True)
    specialisation: Mapped[str | None] = mapped_column(String(120), nullable=True)
    primary_skill: Mapped[str] = mapped_column(String(80), nullable=False)
    secondary_skills_json: Mapped[str] = mapped_column(Text, default="[]")
    experience_type: Mapped[str] = mapped_column(String(20), nullable=False)
    experience_years: Mapped[int] = mapped_column(Integer, default=0)
    current_designation: Mapped[str | None] = mapped_column(String(120), nullable=True)
    expected_designation: Mapped[str | None] = mapped_column(String(120), nullable=True)
    current_salary_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    expected_salary_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    preferred_location: Mapped[str] = mapped_column(String(150), nullable=False)
    employment_type: Mapped[str] = mapped_column(String(40), nullable=False)
    availability: Mapped[str] = mapped_column(String(60), nullable=False)
    notice_period_days: Mapped[int] = mapped_column(Integer, default=0)
    cv_file_name: Mapped[str | None] = mapped_column(String(200), nullable=True)
    cv_mime_type: Mapped[str | None] = mapped_column(String(80), nullable=True)
    is_visible: Mapped[bool] = mapped_column(Boolean, default=True)
    contact_consent: Mapped[bool] = mapped_column(Boolean, default=False)
    age_confirmed_18_plus: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class EmployerModel(Base):
    __tablename__ = "employers"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    org_name: Mapped[str] = mapped_column(String(200), nullable=False)
    org_type: Mapped[str] = mapped_column(String(60), nullable=False)
    contact_name: Mapped[str] = mapped_column(String(150), nullable=False)
    contact_mobile_private: Mapped[str] = mapped_column(String(40), nullable=False)
    contact_email: Mapped[str | None] = mapped_column(String(150), nullable=True)
    constituency_code: Mapped[str] = mapped_column(String(10), nullable=False)
    verification_status: Mapped[str] = mapped_column(String(20), default="PENDING")
    verified_by: Mapped[str | None] = mapped_column(String(80), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class JobPostingModel(Base):
    __tablename__ = "job_postings"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    employer_id: Mapped[str] = mapped_column(String(36), nullable=False)
    category_code: Mapped[str] = mapped_column(String(40), nullable=False)
    designation: Mapped[str] = mapped_column(String(150), nullable=False)
    required_qualification: Mapped[str | None] = mapped_column(String(40), nullable=True)
    specialisation: Mapped[str | None] = mapped_column(String(120), nullable=True)
    primary_skill: Mapped[str] = mapped_column(String(80), nullable=False)
    secondary_skills_json: Mapped[str] = mapped_column(Text, default="[]")
    required_exp_years: Mapped[int] = mapped_column(Integer, default=0)
    vacancies_count: Mapped[int] = mapped_column(Integer, default=1)
    salary_min_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    salary_max_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    salary_period: Mapped[str] = mapped_column(String(20), default="monthly")
    work_location: Mapped[str] = mapped_column(String(150), nullable=False)
    location_scope: Mapped[str] = mapped_column(String(20), default="DISTRICT")
    constituency_code: Mapped[str] = mapped_column(String(10), nullable=False)
    employment_type: Mapped[str] = mapped_column(String(40), nullable=False)
    application_deadline: Mapped[str] = mapped_column(String(20), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    moderation_status: Mapped[str] = mapped_column(String(20), default="PENDING")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class JobApplicationModel(Base):
    __tablename__ = "job_applications"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    job_id: Mapped[str] = mapped_column(String(36), nullable=False)
    seeker_id: Mapped[str] = mapped_column(String(36), nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="SUBMITTED")
    note: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ApplicationStatusHistoryModel(Base):
    __tablename__ = "application_status_history"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    application_id: Mapped[str] = mapped_column(String(36), nullable=False)
    from_status: Mapped[str | None] = mapped_column(String(20), nullable=True)
    to_status: Mapped[str] = mapped_column(String(20), nullable=False)
    actor_role: Mapped[str] = mapped_column(String(40), nullable=False)
    note: Mapped[str | None] = mapped_column(Text, nullable=True)
    occurred_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class WorkerGroupModel(Base):
    __tablename__ = "worker_groups"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    group_name: Mapped[str] = mapped_column(String(180), nullable=False)
    coordinator_name: Mapped[str] = mapped_column(String(150), nullable=False)
    constituency_code: Mapped[str] = mapped_column(String(10), nullable=False)
    primary_skill: Mapped[str] = mapped_column(String(80), nullable=False)
    total_workers: Mapped[int] = mapped_column(Integer, nullable=False)
    available_workers: Mapped[int] = mapped_column(Integer, nullable=False)
    daily_wage_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class WorkforceAllocationModel(Base):
    __tablename__ = "workforce_allocations"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    worker_group_id: Mapped[str] = mapped_column(String(36), nullable=False)
    requested_by: Mapped[str] = mapped_column(String(150), nullable=False)
    allocated_workers: Mapped[int] = mapped_column(Integer, nullable=False)
    work_date: Mapped[str] = mapped_column(String(20), nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="CONFIRMED")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class EmploymentReportModel(Base):
    __tablename__ = "employment_reports"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    target_type: Mapped[str] = mapped_column(String(20), nullable=False)
    target_id: Mapped[str] = mapped_column(String(36), nullable=False)
    reported_by: Mapped[str] = mapped_column(String(120), nullable=False)
    reason: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="OPEN")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class EmploymentAuditModel(Base):
    __tablename__ = "employment_audit_logs"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    actor_role: Mapped[str] = mapped_column(String(40), nullable=False)
    actor_id: Mapped[str] = mapped_column(String(100), nullable=False)
    action: Mapped[str] = mapped_column(String(80), nullable=False)
    entity_type: Mapped[str] = mapped_column(String(40), nullable=False)
    entity_id: Mapped[str] = mapped_column(String(80), nullable=False)
    detail: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


# Configurable Master Data Seeds (NO fabricated vacancies, employers, or candidates)
MASTER_CATEGORIES = [
    ("AGRICULTURE", "Agriculture & Allied", "வேளாண்மை & சார்ந்த துறைகள்"),
    ("ENGINEERING", "Engineering", "பொறியியல்"),
    ("IT", "Information Technology", "தகவல் தொழில்நுட்பம்"),
    ("ARTS", "Arts & Humanities", "கலை & மானுடவியல்"),
    ("SCIENCE", "Science & Research", "அறிவியல் & ஆராய்ச்சி"),
    ("COMMERCE", "Commerce & Finance", "வணிகம் & நிதி"),
    ("HEALTHCARE", "Healthcare & Veterinary", "மருத்துவம் & கால்நடை"),
    ("EDUCATION", "Education & Training", "கல்வி & பயிற்சி"),
    ("LEGAL", "Legal & Compliance", "சட்டம் & இணக்கம்"),
    ("MANUFACTURING", "Manufacturing & Processing", "உற்பத்தி & பதப்படுத்தல்"),
    ("SKILLED_TRADES", "Skilled Trades (Electrician/Plumber/Welder)", "திறன் பணிகள்"),
    ("CONSTRUCTION", "Construction & Civil", "கட்டுமானம்"),
    ("TRANSPORTATION", "Transportation & Logistics", "போக்குவரத்து & தளவாடம்"),
    ("TOURISM", "Tourism & Hospitality", "சுற்றுலா & விருந்தோம்பல்"),
    ("RETAIL", "Retail & Sales", "சில்லறை விற்பனை"),
    ("SHG", "Self-Help Groups (SHG) & FPO", "மகளிர் சுயஉதவிக் குழு & FPO"),
    ("INTERNSHIP", "Internships", "பயிற்சிப் பணிகள் (Internship)"),
    ("APPRENTICESHIP", "Apprenticeships", "தொழில் பழகுநர் (Apprenticeship)"),
    ("GENERAL", "General Employment", "பொது வேலைவாய்ப்பு"),
]

MASTER_QUALIFICATIONS = [
    ("NO_FORMAL", "Practical Skills / No Formal Degree", "நடைமுறைத் திறன் (பட்டம் தேவையில்லை)", 0),
    ("SCHOOL_10", "10th / SSLC", "10-ஆம் வகுப்பு", 1),
    ("SCHOOL_12", "12th / HSC", "12-ஆம் வகுப்பு", 2),
    ("ITI", "ITI / Trade Certificate", "தொழிற்பயிற்சி (ITI)", 3),
    ("DIPLOMA", "Diploma / Polytechnic", "பட்டயப் படிப்பு (Diploma)", 4),
    ("UG_AGRI", "B.Sc Agriculture / Horticulture", "இளங்கலை வேளாண்மை", 5),
    ("UG_ENG", "B.E / B.Tech", "இளங்கலைப் பொறியியல்", 6),
    ("UG_GEN", "B.A / B.Sc / B.Com / BBA", "இளங்கலைப் பட்டம் (UG)", 7),
    ("PG", "M.Sc / M.Tech / MBA / M.Com", "முதுகலைப் பட்டம் (PG)", 8),
    ("PROF", "BVSc / MBBS / LLB / CA", "தொழில்முறைப் பட்டம்", 9),
]

MASTER_CONSTITUENCIES = [
    ("057", "TN-DPI", "Palacode", "பாலக்கோடு"),
    ("058", "TN-DPI", "Pennagaram", "பென்னாகரம்"),
    ("059", "TN-DPI", "Dharmapuri", "தருமபுரி"),
    ("060", "TN-DPI", "Pappireddipatti", "பாப்பிரெட்டிப்பட்டி"),
    ("061", "TN-DPI", "Harur (SC)", "அரூர் (தனி)"),
]

MASTER_DESIGNATIONS = [
    ("HARVEST_WORKER", "AGRICULTURE", "Harvesting & Farm Worker", "அறுவடை & பண்ணைத் தொழிலாளி"),
    ("TRACTOR_OPERATOR", "AGRICULTURE", "Tractor / Harvester Operator", "டிராக்டர் / இயந்திர ஓட்டுநர்"),
    ("DRIP_TECH", "AGRICULTURE", "Drip Irrigation Technician", "சொட்டு நீர் பாசனத் தொழில்நுட்பர்"),
    ("FPO_MANAGER", "SHG", "FPO / SHG Operations Manager", "FPO / SHG செயல்பாட்டு மேலாளர்"),
    ("VET_DOCTOR", "HEALTHCARE", "Veterinary Consultant", "கால்நடை மருத்துவர்"),
    ("SOFTWARE_DEV", "IT", "Software / Web Developer", "மென்பொருள் உருவாக்குநர்"),
    ("DATA_OPERATOR", "IT", "Data Entry / CSC Operator", "தரவு உள்ளீட்டாளர்"),
    ("SITE_ENGINEER", "ENGINEERING", "Civil / Electrical Site Engineer", "தளப் பொறியாளர்"),
    ("ELECTRICIAN", "SKILLED_TRADES", "Licensed Electrician / Motor Winder", "மின்சாரத் தொழில்நுட்பர்"),
    ("ACCOUNTANT", "COMMERCE", "Accountant / Tally Executive", "கணக்காளர்"),
    ("DRIVER_HEAVY", "TRANSPORTATION", "Commercial / Agri Logistics Driver", "வணிக ஓட்டுநர்"),
    ("RETAIL_EXEC", "RETAIL", "Store / Mandi Sales Executive", "விற்பனை நிர்வாகி"),
]

MASTER_SKILLS = [
    ("HARVESTING", "AGRICULTURE", "Crop Harvesting & Grading", "பயிர் அறுவடை & தரம் பிரித்தல்"),
    ("TRACTOR_DRIVING", "AGRICULTURE", "Tractor & Tillers Operation", "டிராக்டர் இயக்கம்"),
    ("DRIP_INSTALL", "AGRICULTURE", "Drip & Sprinkler Installation", "சொட்டு நீர் அமைப்பு"),
    ("DAIRY_CARE", "HEALTHCARE", "Dairy & Livestock Care", "கால்நடை பராமரிப்பு"),
    ("MOTOR_REPAIR", "SKILLED_TRADES", "Borewell & Pump Motor Repair", "ஆழ்துளை மோட்டார் பழுது நீக்கம்"),
    ("SOLAR_TECH", "ENGINEERING", "Solar Pump Installation", "சூரிய மின் பம்ப் அமைப்பு"),
    ("REACT_PYTHON", "IT", "React / Python / Full-Stack", "மென்பொருள் நிரலாக்கம்"),
    ("TALLY_GST", "COMMERCE", "Tally / GST / FPO Accounting", "கணக்கியல் & GST"),
    ("SHG_MARKETING", "SHG", "SHG Packaging & Direct Marketing", "SHG சந்தைப்படுத்தல்"),
    ("COLD_CHAIN", "TRANSPORTATION", "Agri Transport & Cold Storage", "குளிர்பதன & போக்குவரத்து"),
]


def init_employment_db(target_engine=None) -> None:
    eng = target_engine or engine
    Base.metadata.create_all(bind=eng)
    with Session(eng) as db:
        for code, en, ta in MASTER_CATEGORIES:
            if not db.get(EmploymentCategoryModel, code):
                db.add(EmploymentCategoryModel(code=code, name_en=en, name_ta=ta))
        for code, en, ta, order in MASTER_QUALIFICATIONS:
            if not db.get(QualificationMasterModel, code):
                db.add(QualificationMasterModel(code=code, name_en=en, name_ta=ta, level_order=order))
        for ac, dist, en, ta in MASTER_CONSTITUENCIES:
            if not db.get(ConstituencyMasterModel, ac):
                db.add(ConstituencyMasterModel(ac_code=ac, district_code=dist, name_en=en, name_ta=ta))
        for code, cat, en, ta in MASTER_DESIGNATIONS:
            if not db.get(DesignationMasterModel, code):
                db.add(DesignationMasterModel(code=code, category_code=cat, name_en=en, name_ta=ta))
        for code, cat, en, ta in MASTER_SKILLS:
            if not db.get(SkillMasterModel, code):
                db.add(SkillMasterModel(code=code, category_code=cat, name_en=en, name_ta=ta))
        db.commit()


def parse_json_list(raw: str | None) -> list[str]:
    if not raw:
        return []
    try:
        val = json.loads(raw)
        return val if isinstance(val, list) else []
    except Exception:
        return []
