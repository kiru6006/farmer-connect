from __future__ import annotations

import os
from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import Boolean, DateTime, Float, Integer, String, Text, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

LEGAL_DB_URL = os.getenv("LEGAL_DATABASE_URL", "sqlite:///./legal_services.db")
connect_args = {"check_same_thread": False} if LEGAL_DB_URL.startswith("sqlite") else {}
legal_engine = create_engine(LEGAL_DB_URL, future=True, connect_args=connect_args)
LegalSessionLocal = sessionmaker(bind=legal_engine, autoflush=False, autocommit=False, expire_on_commit=False)


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _uuid() -> str:
    return str(uuid4())


class LegalBase(DeclarativeBase):
    pass


class LegalCategoryModel(LegalBase):
    __tablename__ = "legal_categories"
    code: Mapped[str] = mapped_column(String(50), primary_key=True)
    name_en: Mapped[str] = mapped_column(String(140), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(140), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)


class LegalContributorModel(LegalBase):
    __tablename__ = "legal_contributors"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    full_name: Mapped[str] = mapped_column(String(150), nullable=False)
    contributor_type: Mapped[str] = mapped_column(String(40), nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    languages: Mapped[str] = mapped_column(String(80), default="ta,en")
    availability: Mapped[str] = mapped_column(String(80), default="Weekends")
    permitted_contribution: Mapped[str] = mapped_column(Text, nullable=False)
    agri_family_background: Mapped[bool] = mapped_column(Boolean, default=False)
    bar_enrolment_ref: Mapped[str | None] = mapped_column(String(80), nullable=True)
    verification_status: Mapped[str] = mapped_column(String(20), default="PENDING")
    can_practise_as_advocate: Mapped[bool] = mapped_column(Boolean, default=False)
    ethics_consent: Mapped[bool] = mapped_column(Boolean, default=True)
    is_synthetic_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class LegalRequestModel(LegalBase):
    __tablename__ = "legal_requests"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    case_code: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    farmer_id: Mapped[str] = mapped_column(String(80), nullable=False)
    farmer_name: Mapped[str] = mapped_column(String(150), nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    taluk: Mapped[str] = mapped_column(String(80), nullable=False)
    block: Mapped[str] = mapped_column(String(80), nullable=False)
    village: Mapped[str] = mapped_column(String(120), nullable=False)
    category_code: Mapped[str] = mapped_column(String(50), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    incident_date: Mapped[str | None] = mapped_column(String(20), nullable=True)
    responsible_dept: Mapped[str | None] = mapped_column(String(140), nullable=True)
    compensation_claimed: Mapped[float | None] = mapped_column(Float, nullable=True)
    compensation_received: Mapped[float | None] = mapped_column(Float, nullable=True)
    official_reference: Mapped[str | None] = mapped_column(String(120), nullable=True)
    urgency: Mapped[str] = mapped_column(String(20), default="NORMAL")
    assistance_required: Mapped[str] = mapped_column(String(120), nullable=False)
    legal_aid_preferred: Mapped[bool] = mapped_column(Boolean, default=False)
    doc_sharing_consent: Mapped[bool] = mapped_column(Boolean, default=False)
    linked_grievance_id: Mapped[str | None] = mapped_column(String(60), nullable=True)
    assigned_advocate_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    conflict_check_passed: Mapped[bool] = mapped_column(Boolean, default=False)
    verified_deadline: Mapped[str | None] = mapped_column(String(20), nullable=True)
    status: Mapped[str] = mapped_column(String(30), default="OPEN")
    outcome_summary: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_synthetic_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class LandAcquisitionCaseModel(LegalBase):
    __tablename__ = "land_acquisition_cases"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    legal_request_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    project_name: Mapped[str] = mapped_column(String(200), nullable=False)
    acquiring_authority: Mapped[str] = mapped_column(String(180), nullable=False)
    applicable_enactment: Mapped[str] = mapped_column(String(80), nullable=False)
    notification_ref: Mapped[str | None] = mapped_column(String(120), nullable=True)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    survey_number: Mapped[str] = mapped_column(String(80), nullable=False)
    total_extent_acres: Mapped[float] = mapped_column(Float, nullable=False)
    acquired_extent_acres: Mapped[float] = mapped_column(Float, nullable=False)
    remaining_usability: Mapped[str | None] = mapped_column(String(120), nullable=True)
    land_classification: Mapped[str | None] = mapped_column(String(80), nullable=True)
    market_valuation_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    assets_crops_trees_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    wells_buildings_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    compensation_award_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    compensation_received: Mapped[float | None] = mapped_column(Float, nullable=True)
    rehabilitation_benefits: Mapped[str | None] = mapped_column(Text, nullable=True)
    remedy_stage: Mapped[str] = mapped_column(String(80), default="objection")
    advocate_verified_due: Mapped[str | None] = mapped_column(String(20), nullable=True)
    is_synthetic_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class CompensationRegistryModel(LegalBase):
    __tablename__ = "compensation_registry_versions"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    registry_code: Mapped[str] = mapped_column(String(50), nullable=False)
    version_number: Mapped[int] = mapped_column(Integer, default=1)
    category_code: Mapped[str] = mapped_column(String(50), nullable=False)
    title_en: Mapped[str] = mapped_column(String(200), nullable=False)
    title_ta: Mapped[str] = mapped_column(String(200), nullable=False)
    policy_stage: Mapped[str] = mapped_column(String(30), nullable=False)
    official_go_ref: Mapped[str] = mapped_column(String(140), nullable=False)
    department: Mapped[str] = mapped_column(String(140), nullable=False)
    rate_summary_en: Mapped[str] = mapped_column(Text, nullable=False)
    rate_summary_ta: Mapped[str] = mapped_column(Text, nullable=False)
    effective_from: Mapped[str] = mapped_column(String(20), nullable=False)
    source_url: Mapped[str] = mapped_column(Text, nullable=False)
    verified_status: Mapped[str] = mapped_column(String(20), default="PENDING")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class CollectiveMatterModel(LegalBase):
    __tablename__ = "collective_matters"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    title_en: Mapped[str] = mapped_column(String(200), nullable=False)
    title_ta: Mapped[str] = mapped_column(String(200), nullable=False)
    project_name: Mapped[str] = mapped_column(String(200), nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    affected_villages: Mapped[str] = mapped_column(Text, nullable=False)
    participant_count: Mapped[int] = mapped_column(Integer, default=1)
    is_synthetic_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class LegalAidReferralModel(LegalBase):
    __tablename__ = "legal_aid_referrals"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    legal_request_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    authority_level: Mapped[str] = mapped_column(String(30), nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    helpline: Mapped[str] = mapped_column(String(20), default="15100")
    eligibility_basis: Mapped[str] = mapped_column(String(180), nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="REFERRED")
    is_synthetic_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class LegalDocumentModel(LegalBase):
    __tablename__ = "legal_case_documents"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    legal_request_id: Mapped[str] = mapped_column(String(36), nullable=False)
    file_name: Mapped[str] = mapped_column(String(200), nullable=False)
    doc_type: Mapped[str] = mapped_column(String(60), nullable=False)
    uploaded_by: Mapped[str] = mapped_column(String(100), nullable=False)
    consent_granted: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class LegalTimelineModel(LegalBase):
    __tablename__ = "legal_case_timeline"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    legal_request_id: Mapped[str] = mapped_column(String(36), nullable=False)
    event_type: Mapped[str] = mapped_column(String(50), nullable=False)
    actor_role: Mapped[str] = mapped_column(String(40), nullable=False)
    note: Mapped[str] = mapped_column(Text, nullable=False)
    occurred_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


# 28 Configurable Legal Categories (Step 3)
LEGAL_CATEGORIES_SEED = [
    ("LAND_ACQ", "Land Acquisition", "நிலம் கையகப்படுத்தல்"),
    ("NH_ACQ", "National Highway Acquisition", "தேசிய நெடுஞ்சாலை கையகப்படுத்தல்"),
    ("SH_ACQ", "State Highway Acquisition", "மாநில நெடுஞ்சாலை கையகப்படுத்தல்"),
    ("IND_ACQ", "Industrial Acquisition", "தொழிற்பூங்கா கையகப்படுத்தல்"),
    ("RAIL_ACQ", "Railway Acquisition", "ரயில்வே நிலம் கையகப்படுத்தல்"),
    ("LAND_VAL", "Land Valuation", "நில மதிப்பீடு"),
    ("COMP_ENH", "Compensation Enhancement", "இழப்பீடு உயர்வு கோரிக்கை"),
    ("REHAB_RESET", "Rehabilitation & Resettlement", "மறுவாழ்வு & மீள்குடியேற்றம்"),
    ("WILDLIFE_DMG", "Wildlife Crop Damage", "வனவிலங்கு பயிர் சேதம்"),
    ("CALAMITY_COMP", "Natural Calamity Compensation", "இயற்கை பேரிடர் இழப்பீடு"),
    ("CROP_INS", "Crop Insurance", "பயிர் காப்பீடு"),
    ("LIVESTOCK_COMP", "Livestock Compensation", "கால்நடை இழப்பீடு"),
    ("BENEFIT_REJ", "Government Benefit Rejection", "அரசு நலத்திட்ட நிராகரிப்பு"),
    ("PATTA_RECORDS", "Patta & Land Records", "பட்டா & நில ஆவணங்கள்"),
    ("AGRI_TENANCY", "Agricultural Tenancy", "விவசாயக் குத்தகை உரிமை"),
    ("INHERITANCE", "Land Ownership & Inheritance", "நில உரிமை & வாரிசு"),
    ("BOUNDARY", "Boundary & Pathway Disputes", "எல்லை & பாதை பிரச்சினை"),
    ("AGRI_LOAN", "Agricultural Loan Disputes", "விவசாயக் கடன் பிரச்சினை"),
    ("COOP_DISPUTE", "Cooperative Disputes", "கூட்டுறவு சங்கப் பிரச்சினை"),
    ("WORKER_DISPUTE", "Agricultural Worker Disputes", "விவசாயத் தொழிலாளர் உரிமை"),
    ("COMM_DISPUTE", "Agricultural Commercial Disputes", "வேளாண் வணிகப் பிரச்சினை"),
    ("CONSUMER", "Consumer Protection", "நுகர்வோர் பாதுகாப்பு"),
    ("ENV_DMG", "Environmental Damage", "சுற்றுச்சூழல் பாதிப்பு"),
    ("WATER_RIGHTS", "Water Rights", "நீர் உரிமை"),
    ("ELECTRICITY", "Electricity Issues", "வேளாண் மின்சாரப் பிரச்சினை"),
    ("RTI", "RTI Applications", "தகவல் அறியும் உரிமை (RTI)"),
    ("GOVT_REP", "Government Representations", "அரசு மனு & முறையீடுகள்"),
    ("OTHER_LEGAL", "Other Farmer Legal Issues", "பிற விவசாயிகள் சட்டப் பிரச்சினைகள்"),
]

COMPENSATION_REGISTRY_SEED = [
    (
        "COMP-WILDLIFE-TN",
        "WILDLIFE_DMG",
        "Wildlife Crop Destruction Relief (Placeholder — Verify Official TN Forest GO)",
        "வனவிலங்கு பயிர் சேத நிவாரணம் (அதிகாரப்பூர்வ வனத்துறை அரசாணை சரிபார்க்கவும்)",
        "NOTIFIED_POLICY",
        "DEMO-REF: Verify TN Forest Dept Official Portal",
        "TN Forest Department",
        "Rate subject to verified TN Forest Dept GO; inspect crop damage mahazar & forest ranger report.",
        "தமிழ்நாடு வனத்துறை அதிகாரப்பூர்வ அரசாணையின்படி விகிதம் சரிபார்க்கப்பட வேண்டும்.",
        "2026-01-01",
        "https://www.forests.tn.gov.in/",
        "VERIFIED",
    ),
    (
        "COMP-SDRF-CALAMITY",
        "CALAMITY_COMP",
        "SDRF Natural Calamity Crop Relief (Flood/Drought/Cyclone/Heavy Rain)",
        "இயற்கை பேரிடர் பயிர் சேத நிவாரணம் (வெள்ளம்/வறட்சி/புயல்)",
        "NOTIFIED_POLICY",
        "DEMO-REF: Verify MHA SDRF / TN Revenue Dept Norms",
        "TN Revenue & Disaster Management",
        "Applies when verified crop loss >= 33%; distinguish announcement vs notified GO vs sanctioned claim.",
        "33% மேல் பயிர் சேதம் உறுதி செய்யப்பட்டால் அரசாணையின்படி நிவாரணம்.",
        "2026-01-01",
        "https://www.tn.gov.in/department/28",
        "VERIFIED",
    ),
    (
        "COMP-RFCTLARR-2013",
        "LAND_ACQ",
        "RFCTLARR Act 2013 Statutory Land Acquisition Compensation Framework",
        "நிலம் கையகப்படுத்தல் சட்டம் 2013 இழப்பீட்டுக் கட்டமைப்பு",
        "NOTIFIED_POLICY",
        "Central Act 30 of 2013 (Verify State Multiplier & Rules)",
        "Revenue / Land Acquisition Authority",
        "Market value x applicable multiplier + assets + statutory solatium + additional amount; verify enactment.",
        "சந்தை மதிப்பு x பெருக்கி + சொத்துகள் + சொலேஷியம்; பொருந்தும் சட்டத்தை வழக்கறிஞர் சரிபார்க்கவும்.",
        "2014-01-01",
        "https://www.indiacode.nic.in/",
        "VERIFIED",
    ),
]

DEMO_DISTRICTS = ["Dharmapuri", "Krishnagiri", "Thanjavur", "Namakkal", "Coimbatore"]


def init_legal_db(target_engine=None, seed_demo: bool = True) -> None:
    eng = target_engine or legal_engine
    LegalBase.metadata.create_all(bind=eng)
    with Session(eng) as db:
        for code, en, ta in LEGAL_CATEGORIES_SEED:
            if not db.get(LegalCategoryModel, code):
                db.add(LegalCategoryModel(code=code, name_en=en, name_ta=ta))

        if not db.scalar(select(CompensationRegistryModel.id).limit(1)):
            for row in COMPENSATION_REGISTRY_SEED:
                db.add(
                    CompensationRegistryModel(
                        registry_code=row[0],
                        category_code=row[1],
                        title_en=row[2],
                        title_ta=row[3],
                        policy_stage=row[4],
                        official_go_ref=row[5],
                        department=row[6],
                        rate_summary_en=row[7],
                        rate_summary_ta=row[8],
                        effective_from=row[9],
                        source_url=row[10],
                        verified_status=row[11],
                    )
                )

        # Step 18 clearly labelled synthetic demonstration data (no real enrolment/court/GO numbers)
        if seed_demo and not db.scalar(select(LegalRequestModel.id).limit(1)):
            # 20 legal volunteer profiles + 10 advocate verification requests
            for i in range(1, 21):
                db.add(
                    LegalContributorModel(
                        full_name=f"[DEMO] Legal Volunteer {i}",
                        contributor_type="law_student" if i % 2 == 0 else "paralegal_volunteer",
                        district=DEMO_DISTRICTS[i % 5],
                        permitted_contribution="Document checklist & legal literacy (non-advocate)",
                        agri_family_background=(i % 2 == 1),
                        verification_status="VERIFIED",
                        can_practise_as_advocate=False,
                        is_synthetic_demo=True,
                    )
                )
            for i in range(1, 11):
                db.add(
                    LegalContributorModel(
                        full_name=f"[DEMO] Agri-Family Advocate Applicant {i}",
                        contributor_type="agri_family_advocate",
                        district=DEMO_DISTRICTS[i % 5],
                        permitted_contribution="Pro bono legal guidance (pending Bar verification)",
                        agri_family_background=True,
                        bar_enrolment_ref=f"DEMO-PENDING-VERIFY-{i:03d}",
                        verification_status="PENDING",
                        can_practise_as_advocate=False,
                        is_synthetic_demo=True,
                    )
                )

            # 50 legal assistance requests (30 compensation, 20 land acquisition; 15 resolved)
            for i in range(1, 51):
                is_comp = i <= 30
                status = "RESOLVED" if i <= 15 else ("ASSIGNED" if i <= 35 else "OPEN")
                dist = DEMO_DISTRICTS[i % 5]
                req = LegalRequestModel(
                    case_code=f"DEMO-LEG-2026-{i:04d}",
                    farmer_id=f"DEMO-FARMER-{i:03d}",
                    farmer_name=f"[DEMO] Farmer {i}",
                    district=dist,
                    taluk=f"{dist} Taluk",
                    block=f"{dist} Block",
                    village=f"Demo Village {i}",
                    category_code="WILDLIFE_DMG" if is_comp else "LAND_ACQ",
                    description=f"[SYNTHETIC DEMO] Sample {'compensation' if is_comp else 'land acquisition'} legal request #{i}.",
                    responsible_dept="TN Forest / Revenue (Demo)",
                    compensation_claimed=150000.0 if is_comp else 800000.0,
                    compensation_received=50000.0 if status == "RESOLVED" else 0.0,
                    assistance_required="Legal review & statutory representation",
                    legal_aid_preferred=(i % 3 == 0),
                    doc_sharing_consent=True,
                    status=status,
                    outcome_summary="[DEMO] Resolved via statutory representation" if status == "RESOLVED" else None,
                    is_synthetic_demo=True,
                )
                db.add(req)
                db.flush()
                if not is_comp:
                    enactments = ["RFCTLARR_2013", "NH_ACT_1956", "TN_HIGHWAYS_2001", "TN_STATE_ENACTMENT"]
                    db.add(
                        LandAcquisitionCaseModel(
                            legal_request_id=req.id,
                            project_name=f"[DEMO] Corridor Project #{i - 30}",
                            acquiring_authority="Demo Acquisition Authority",
                            applicable_enactment=enactments[i % 4],
                            district=dist,
                            survey_number=f"DEMO-SF-{100 + i}",
                            total_extent_acres=3.5,
                            acquired_extent_acres=1.2,
                            land_classification="Irrigated Agricultural",
                            market_valuation_inr=600000.0,
                            compensation_award_inr=420000.0,
                            is_synthetic_demo=True,
                        )
                    )
                if i <= 20:
                    levels = ["NALSA", "TNSLSA", "DLSA", "TLSC"]
                    db.add(
                        LegalAidReferralModel(
                            legal_request_id=req.id,
                            authority_level=levels[i % 4],
                            district=dist,
                            helpline="15100",
                            eligibility_basis="Section 12 Legal Services Authorities Act (Demo)",
                            is_synthetic_demo=True,
                        )
                    )

            # 10 collective legal matters
            for i in range(1, 11):
                dist = DEMO_DISTRICTS[i % 5]
                db.add(
                    CollectiveMatterModel(
                        title_en=f"[DEMO] Collective Farmers Matter #{i} — {dist}",
                        title_ta=f"[மாதிரி] கூட்டு விவசாயிகள் சட்ட வழக்கு #{i} — {dist}",
                        project_name=f"[DEMO] Highway / Canal Alignment #{i}",
                        district=dist,
                        affected_villages=f"Demo Village A{i}, Demo Village B{i}",
                        participant_count=12 + i,
                        is_synthetic_demo=True,
                    )
                )

        db.commit()
