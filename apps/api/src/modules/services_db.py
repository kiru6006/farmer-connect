from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import Boolean, DateTime, Float, String, Text, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

SERVICES_DB_URL = os.getenv("SERVICES_DATABASE_URL", "sqlite:///./farmer_services.db")
connect_args = {"check_same_thread": False} if SERVICES_DB_URL.startswith("sqlite") else {}
services_engine = create_engine(SERVICES_DB_URL, future=True, connect_args=connect_args)
ServicesSessionLocal = sessionmaker(bind=services_engine, autoflush=False, autocommit=False, expire_on_commit=False)


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _uuid() -> str:
    return str(uuid4())


class ServicesBase(DeclarativeBase):
    pass


class ServiceCategoryModel(ServicesBase):
    __tablename__ = "service_categories"
    code: Mapped[str] = mapped_column(String(40), primary_key=True)
    group_letter: Mapped[str] = mapped_column(String(2), nullable=False)
    name_en: Mapped[str] = mapped_column(String(140), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(140), nullable=False)
    purpose_en: Mapped[str] = mapped_column(String(220), nullable=False)
    purpose_ta: Mapped[str] = mapped_column(String(220), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)


class ServiceProviderModel(ServicesBase):
    __tablename__ = "service_providers"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    name: Mapped[str] = mapped_column(String(180), nullable=False)
    provider_type: Mapped[str] = mapped_column(String(50), nullable=False)
    category_code: Mapped[str] = mapped_column(String(40), nullable=False)
    subcategories_json: Mapped[str] = mapped_column(Text, default="[]")
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    taluk: Mapped[str] = mapped_column(String(80), nullable=False)
    village: Mapped[str] = mapped_column(String(120), nullable=False)
    farm_visit_available: Mapped[bool] = mapped_column(Boolean, default=True)
    emergency_available: Mapped[bool] = mapped_column(Boolean, default=False)
    is_free_service: Mapped[bool] = mapped_column(Boolean, default=False)
    pricing_summary: Mapped[str] = mapped_column(String(140), nullable=False)
    verification_level: Mapped[str] = mapped_column(String(40), default="BASIC_PROFILE")
    credential_ref: Mapped[str | None] = mapped_column(String(100), nullable=True)
    tamil_supported: Mapped[bool] = mapped_column(Boolean, default=True)
    is_demo_data: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ServiceRequestModel(ServicesBase):
    __tablename__ = "service_requests"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    request_code: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    farmer_name: Mapped[str] = mapped_column(String(150), nullable=False)
    category_code: Mapped[str] = mapped_column(String(40), nullable=False)
    subcategory: Mapped[str] = mapped_column(String(120), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    taluk: Mapped[str] = mapped_column(String(80), nullable=False)
    village: Mapped[str] = mapped_column(String(120), nullable=False)
    details_json: Mapped[str] = mapped_column(Text, default="{}")
    is_emergency: Mapped[bool] = mapped_column(Boolean, default=False)
    voice_transcript: Mapped[str | None] = mapped_column(Text, nullable=True)
    voice_confirmed: Mapped[bool] = mapped_column(Boolean, default=False)
    accepted_quote_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    status: Mapped[str] = mapped_column(String(30), default="SUBMITTED")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ServiceQuoteModel(ServicesBase):
    __tablename__ = "service_request_quotes"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    request_id: Mapped[str] = mapped_column(String(36), nullable=False)
    provider_id: Mapped[str] = mapped_column(String(36), nullable=False)
    provider_name: Mapped[str] = mapped_column(String(180), nullable=False)
    amount_inr: Mapped[float] = mapped_column(Float, nullable=False)
    pricing_basis: Mapped[str] = mapped_column(String(80), nullable=False)
    available_date: Mapped[str] = mapped_column(String(20), nullable=False)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    status: Mapped[str] = mapped_column(String(20), default="PENDING")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ServiceStatusHistoryModel(ServicesBase):
    __tablename__ = "service_booking_status_history"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    request_id: Mapped[str] = mapped_column(String(36), nullable=False)
    from_status: Mapped[str | None] = mapped_column(String(30), nullable=True)
    to_status: Mapped[str] = mapped_column(String(30), nullable=False)
    actor_role: Mapped[str] = mapped_column(String(40), nullable=False)
    note: Mapped[str | None] = mapped_column(Text, nullable=True)
    occurred_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ServiceDisputeModel(ServicesBase):
    __tablename__ = "service_disputes"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    request_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    provider_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    reported_by: Mapped[str] = mapped_column(String(150), nullable=False)
    reason: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="OPEN")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


# All 17 Categories (A through Q)
SERVICE_CATEGORIES_SEED = [
    ("LEGAL", "A", "Legal Help & Compensation", "சட்ட உதவி & இழப்பீடு", "Insurance claims, compensation and land disputes", "காப்பீட்டு கோரிக்கை, இழப்பீடு & நிலப் பிரச்சினை"),
    ("VETERINARY", "B", "Veterinary & Livestock", "கால்நடை மருத்துவம்", "Treatment for cattle, goats, sheep and poultry", "மாடு, ஆடு, கோழி சிகிச்சை & தடுப்பூசி"),
    ("SEEDS_NURSERY", "C", "Seeds, Saplings & Nursery", "விதைகள் & நாற்றங்கால்", "Seeds, saplings, grafting and nursery providers", "விதைகள், தென்னை & பழக் கன்றுகள்"),
    ("MACHINERY", "D", "Machinery & Equipment Rental", "வேளாண் இயந்திர வாடகை", "Tractor, harvester, JCB and equipment rental", "டிராக்டர், அறுவடை இயந்திரம், ஜேசிபி வாடகை"),
    ("BOREWELL_WATER", "E", "Borewell & Water Management", "ஆழ்துளை & நீர் மேலாண்மை", "Borewell, well digging, pumps and drip irrigation", "ஆழ்துளை கிணறு, மோட்டார் & சொட்டு நீர்"),
    ("CROP_EXPERTS", "F", "Soil Testing & Crop Experts", "மண் பரிசோதனை & பயிர் நிபுணர்", "Soil testing, pests, diseases and crop guidance", "மண் பரிசோதனை, பூச்சி & பயிர் ஆலோசனை"),
    ("FARM_LABOUR", "G", "Farm Labour & Workers", "வேளாண் தொழிலாளர்கள்", "Planting, harvesting, climbers and labour groups", "நடவு, அறுவடை, தென்னை ஏறுபவர் & குழுக்கள்"),
    ("CONSTRUCTION", "H", "Farm Construction & Infra", "பண்ணைக் கட்டுமானம்", "Farm sheds, fencing, ponds and polyhouses", "பண்ணைக் கொட்டகை, வேலி & பண்ணைக்குட்டை"),
    ("TRANSPORT", "I", "Transport & Shared Logistics", "போக்குவரத்து & பகிர்வு வாகனம்", "Produce delivery and shared vehicle booking", "விளைபொருள் போக்குவரத்து & பகிர்வு வாகனம்"),
    ("STORAGE", "J", "Storage & Cold Warehousing", "குளிர்பதன & சேமிப்பு கிடங்கு", "Cold storage, warehouses and drying facilities", "குளிர்பதன கிடங்கு & தானிய சேமிப்பு"),
    ("PROCESSING", "K", "Processing & Value Addition", "பதப்படுத்தல் & மதிப்புக்கூட்டல்", "Milling, oil extraction, grading and packaging", "அரைவை, எண்ணெய் ஆலை & பேக்கேஜிங்"),
    ("FINANCE_SCHEMES", "L", "Finance, Insurance & Schemes", "நிதி, காப்பீடு & அரசு திட்டம்", "Loans, subsidies, KCC and scheme applications", "கடன், மானியம், பயிர் காப்பீடு வழிகாட்டி"),
    ("ELECTRICITY", "M", "Electricity & Farm Utilities", "வேளாண் மின்சாரம் & மோட்டார்", "Pump motor repair, wiring, solar and TNEB help", "மோட்டார் பழுது, சூரிய மின்சாரம் & மின்தடை"),
    ("ANIMAL_FEED", "N", "Animal Feed & Shed Setup", "கால்நடை தீவனம் & கொட்டகை", "Cattle/goat/poultry feed, silage and shed setup", "பசுந்தீவனம், கலப்புத் தீவனம் & பண்ணை அமைப்பு"),
    ("FISHERIES", "O", "Fisheries & Aquaculture", "மீன்வளர்ப்பு சேவைகள்", "Fish seed, pond construction and aerators", "மீன் குஞ்சு, குளம் & காற்றாடி சேவை"),
    ("MARKETING", "P", "Marketing, Buyers & FPO", "சந்தைப்படுத்தல் & வாங்குபவர்", "Direct buyers, grading, branding and FPO setup", "நேரடி வாங்குபவர், தரம் பிரிப்பு & FPO"),
    ("TRAINING_SUPPORT", "Q", "Training, Volunteers & Free Aid", "பயிற்சி & இலவச சமூக உதவி", "Free KVK training, NGOs and digital assistance", "இலவச KVK பயிற்சி, தன்னார்வலர் & NGO உதவி"),
]

# Clearly labelled DEMO DATA providers covering acceptance scenarios
DEMO_PROVIDERS_SEED = [
    ("[DEMO DATA] Dr. Aravindhan Veterinary Clinic", "VETERINARY_PROFESSIONAL", "VETERINARY", ["Goat", "Cow", "Emergency Visit", "Vaccination"], "Dharmapuri", "Nallampalli", "Nallampalli", True, True, False, "₹300 clinic / ₹500 farm visit (DEMO)", "PROFESSIONAL_VERIFIED"),
    ("[DEMO DATA] Cauvery Paddy Harvester Rental", "MACHINERY_OWNER", "MACHINERY", ["Paddy Harvester", "Combine Harvester", "Tractor", "Rotavator"], "Dharmapuri", "Nallampalli", "Nallampalli", True, False, False, "₹2,200/acre incl. operator (DEMO)", "BUSINESS_VERIFIED"),
    ("[DEMO DATA] Sri Murugan JCB & Borewell Rigs", "EQUIPMENT_RENTAL", "BOREWELL_WATER", ["Borewell Drilling", "JCB", "Excavator", "Motor Repair"], "Dharmapuri", "Pennagaram", "Perumbalai", True, False, False, "Quotation after site check (DEMO)", "IDENTITY_VERIFIED"),
    ("[DEMO DATA] Krishnagiri Certified Sapling Nursery", "NURSERY_SUPPLIER", "SEEDS_NURSERY", ["Coconut Saplings", "Mango Grafts", "Vegetable Seedlings"], "Krishnagiri", "Kaveripattinam", "Barur", True, False, False, "Commercial — Licence Verified (DEMO)", "BUSINESS_VERIFIED"),
    ("[DEMO DATA] KVK Dharmapuri Free Extension Desk", "GOVT_INSTITUTION", "TRAINING_SUPPORT", ["Free Soil Testing Guidance", "Organic Training", "Government Schemes"], "Dharmapuri", "Dharmapuri", "Papparapatti", False, False, True, "FREE Government Institutional Service (DEMO)", "INSTITUTION_VERIFIED"),
]


def init_services_db(target_engine=None) -> None:
    eng = target_engine or services_engine
    ServicesBase.metadata.create_all(bind=eng)
    with Session(eng) as db:
        for row in SERVICE_CATEGORIES_SEED:
            if not db.get(ServiceCategoryModel, row[0]):
                db.add(ServiceCategoryModel(code=row[0], group_letter=row[1], name_en=row[2], name_ta=row[3], purpose_en=row[4], purpose_ta=row[5]))
        if not db.scalar(select(ServiceProviderModel.id).limit(1)):
            for p in DEMO_PROVIDERS_SEED:
                db.add(
                    ServiceProviderModel(
                        name=p[0],
                        provider_type=p[1],
                        category_code=p[2],
                        subcategories_json=json.dumps(p[3]),
                        district=p[4],
                        taluk=p[5],
                        village=p[6],
                        farm_visit_available=p[7],
                        emergency_available=p[8],
                        is_free_service=p[9],
                        pricing_summary=p[10],
                        verification_level=p[11],
                        is_demo_data=True,
                    )
                )
        db.commit()
