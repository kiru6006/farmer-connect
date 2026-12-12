from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import Boolean, DateTime, Float, String, Text, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

EXCHANGE_DB_URL = os.getenv("EXCHANGE_DATABASE_URL", "sqlite:///./uzhavar_exchange.db")
connect_args = {"check_same_thread": False} if EXCHANGE_DB_URL.startswith("sqlite") else {}
exchange_engine = create_engine(EXCHANGE_DB_URL, future=True, connect_args=connect_args)
ExchangeSessionLocal = sessionmaker(bind=exchange_engine, autoflush=False, autocommit=False, expire_on_commit=False)


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _uuid() -> str:
    return str(uuid4())


class ExchangeBase(DeclarativeBase):
    pass


class LocationMasterModel(ExchangeBase):
    __tablename__ = "location_master"
    lgd_code: Mapped[str] = mapped_column(String(30), primary_key=True)
    hierarchy_type: Mapped[str] = mapped_column(String(20), nullable=False)
    level: Mapped[str] = mapped_column(String(30), nullable=False)
    parent_lgd: Mapped[str | None] = mapped_column(String(30), nullable=True)
    name_en: Mapped[str] = mapped_column(String(140), nullable=False)
    name_ta: Mapped[str] = mapped_column(String(140), nullable=False)


class ExchangePostModel(ExchangeBase):
    __tablename__ = "exchange_posts"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    post_type: Mapped[str] = mapped_column(String(40), nullable=False)
    owner_id: Mapped[str] = mapped_column(String(80), nullable=False)
    owner_name: Mapped[str] = mapped_column(String(150), nullable=False)
    title: Mapped[str] = mapped_column(String(220), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    crop_or_item: Mapped[str | None] = mapped_column(String(120), nullable=True)
    quantity: Mapped[float | None] = mapped_column(Float, nullable=True)
    unit: Mapped[str | None] = mapped_column(String(30), nullable=True)
    expected_price_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    is_official_price: Mapped[bool] = mapped_column(Boolean, default=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    taluk_or_block: Mapped[str] = mapped_column(String(80), nullable=False)
    village_approx: Mapped[str] = mapped_column(String(120), nullable=False)
    exact_pickup_priv: Mapped[str | None] = mapped_column(Text, nullable=True)
    voice_transcript: Mapped[str | None] = mapped_column(Text, nullable=True)
    voice_confirmed: Mapped[bool] = mapped_column(Boolean, default=False)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ProduceListingModel(ExchangeBase):
    __tablename__ = "produce_listings"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    owner_name: Mapped[str] = mapped_column(String(150), nullable=False)
    crop_name: Mapped[str] = mapped_column(String(120), nullable=False)
    variety: Mapped[str | None] = mapped_column(String(100), nullable=True)
    total_quantity: Mapped[float] = mapped_column(Float, nullable=False)
    available_quantity: Mapped[float] = mapped_column(Float, nullable=False)
    unit: Mapped[str] = mapped_column(String(30), default="kg")
    grade: Mapped[str | None] = mapped_column(String(40), nullable=True)
    expected_price_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    negotiable: Mapped[bool] = mapped_column(Boolean, default=True)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    taluk: Mapped[str] = mapped_column(String(80), nullable=False)
    village_approx: Mapped[str] = mapped_column(String(120), nullable=False)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class BuyerRequirementModel(ExchangeBase):
    __tablename__ = "buyer_requirements"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    buyer_name: Mapped[str] = mapped_column(String(150), nullable=False)
    crop_name: Mapped[str] = mapped_column(String(120), nullable=False)
    required_quantity: Mapped[float] = mapped_column(Float, nullable=False)
    unit: Mapped[str] = mapped_column(String(30), default="kg")
    target_price_inr: Mapped[float | None] = mapped_column(Float, nullable=True)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class TransportOfferingModel(ExchangeBase):
    __tablename__ = "transport_offerings"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    provider_name: Mapped[str] = mapped_column(String(150), nullable=False)
    vehicle_type: Mapped[str] = mapped_column(String(80), nullable=False)
    origin_district: Mapped[str] = mapped_column(String(80), nullable=False)
    destination_market: Mapped[str] = mapped_column(String(120), nullable=False)
    total_capacity_kg: Mapped[float] = mapped_column(Float, nullable=False)
    available_capacity_kg: Mapped[float] = mapped_column(Float, nullable=False)
    est_cost_per_kg_inr: Mapped[float] = mapped_column(Float, default=2.5)
    departure_date: Mapped[str] = mapped_column(String(20), nullable=False)
    provider_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class TransportAllocationModel(ExchangeBase):
    __tablename__ = "transport_allocations"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    offering_id: Mapped[str] = mapped_column(String(36), nullable=False)
    farmer_name: Mapped[str] = mapped_column(String(150), nullable=False)
    crop_name: Mapped[str] = mapped_column(String(100), nullable=False)
    weight_kg: Mapped[float] = mapped_column(Float, nullable=False)
    est_share_inr: Mapped[float] = mapped_column(Float, nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="CONFIRMED")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ExpertProfileModel(ExchangeBase):
    __tablename__ = "expert_profiles"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    full_name: Mapped[str] = mapped_column(String(150), nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    specialisations_json: Mapped[str] = mapped_column(Text, default="[]")
    service_mode: Mapped[str] = mapped_column(String(20), default="FREE")
    community_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    professional_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    credential_ref: Mapped[str | None] = mapped_column(String(100), nullable=True)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class FarmerQueryModel(ExchangeBase):
    __tablename__ = "farmer_queries"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    farmer_name: Mapped[str] = mapped_column(String(150), nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    crop_name: Mapped[str] = mapped_column(String(100), nullable=False)
    question: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="OPEN")
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ExpertResponseModel(ExchangeBase):
    __tablename__ = "expert_responses"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    query_id: Mapped[str] = mapped_column(String(36), nullable=False)
    author_name: Mapped[str] = mapped_column(String(150), nullable=False)
    is_followup: Mapped[bool] = mapped_column(Boolean, default=False)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    source_ref: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class SeedNurseryModel(ExchangeBase):
    __tablename__ = "seed_nursery_offerings"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    provider_name: Mapped[str] = mapped_column(String(150), nullable=False)
    item_type: Mapped[str] = mapped_column(String(30), nullable=False)
    crop_or_plant: Mapped[str] = mapped_column(String(120), nullable=False)
    district: Mapped[str] = mapped_column(String(80), nullable=False)
    service_mode: Mapped[str] = mapped_column(String(20), default="PAID")
    licence_ref: Mapped[str | None] = mapped_column(String(100), nullable=True)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


TN_LOCATIONS_SEED = [
    ("33", "REVENUE", "STATE", None, "Tamil Nadu", "தமிழ்நாடு"),
    ("588", "REVENUE", "DISTRICT", "33", "Dharmapuri", "தருமபுரி"),
    ("589", "REVENUE", "DISTRICT", "33", "Krishnagiri", "கிருஷ்ணகிரி"),
    ("609", "REVENUE", "DISTRICT", "33", "Salem", "சேலம்"),
    ("591", "REVENUE", "DISTRICT", "33", "Erode", "ஈரோடு"),
    ("586", "REVENUE", "DISTRICT", "33", "Coimbatore", "கோயம்புத்தூர்"),
    ("613", "REVENUE", "DISTRICT", "33", "Thanjavur", "தஞ்சாவூர்"),
    ("598", "REVENUE", "DISTRICT", "33", "Madurai", "மதுரை"),
    ("588-T-KAR", "REVENUE", "TALUK", "588", "Karimangalam", "காரிமங்கலம்"),
    ("588-T-PEN", "REVENUE", "TALUK", "588", "Pennagaram", "பென்னாகரம்"),
    ("588-B-KAR", "LOCAL_GOVT", "BLOCK", "588", "Karimangalam Block", "காரிமங்கலம் ஒன்றியம்"),
    ("588-B-PEN", "LOCAL_GOVT", "BLOCK", "588", "Pennagaram Block", "பென்னாகரம் ஒன்றியம்"),
]

DEMO_DISTRICTS = ["Dharmapuri", "Krishnagiri", "Salem", "Erode", "Coimbatore", "Thanjavur", "Madurai"]
DEMO_CROPS = ["Tomato", "Mango", "Finger Millet", "Turmeric", "Coconut", "Paddy", "Banana"]


def init_exchange_db(target_engine=None, seed_demo: bool = True) -> None:
    eng = target_engine or exchange_engine
    ExchangeBase.metadata.create_all(bind=eng)
    with Session(eng) as db:
        for row in TN_LOCATIONS_SEED:
            if not db.get(LocationMasterModel, row[0]):
                db.add(LocationMasterModel(lgd_code=row[0], hierarchy_type=row[1], level=row[2], parent_lgd=row[3], name_en=row[4], name_ta=row[5]))

        # Section 22 clearly labelled DEMO synthetic dataset
        if seed_demo and not db.scalar(select(ProduceListingModel.id).limit(1)):
            for i in range(1, 101):
                dist = DEMO_DISTRICTS[i % len(DEMO_DISTRICTS)]
                crop = DEMO_CROPS[i % len(DEMO_CROPS)]
                db.add(
                    ProduceListingModel(
                        owner_name=f"[DEMO] Farmer {i}",
                        crop_name=crop,
                        variety="Local Grade A",
                        total_quantity=1000.0,
                        available_quantity=1000.0,
                        unit="kg",
                        grade="A",
                        expected_price_inr=24.0 + (i % 20),
                        district=dist,
                        taluk=f"{dist} Taluk",
                        village_approx=f"Demo Village {i}",
                        is_demo=True,
                    )
                )
            for i in range(1, 51):
                db.add(
                    BuyerRequirementModel(
                        buyer_name=f"[DEMO] Buyer {i}",
                        crop_name=DEMO_CROPS[i % len(DEMO_CROPS)],
                        required_quantity=500.0 + i * 10,
                        unit="kg",
                        target_price_inr=25.0,
                        district=DEMO_DISTRICTS[i % len(DEMO_DISTRICTS)],
                        is_demo=True,
                    )
                )
            for i in range(1, 31):
                db.add(
                    TransportOfferingModel(
                        provider_name=f"[DEMO] Vehicle Provider {(i % 20) + 1}",
                        vehicle_type="Mini Tempo 3T" if i % 2 == 0 else "Agri Truck 5T",
                        origin_district=DEMO_DISTRICTS[i % len(DEMO_DISTRICTS)],
                        destination_market="Hosur Mandi" if i % 2 == 0 else "Salem Market",
                        total_capacity_kg=3000.0 if i % 2 == 0 else 5000.0,
                        available_capacity_kg=2000.0,
                        est_cost_per_kg_inr=2.0,
                        departure_date="2026-12-20",
                        provider_verified=(i <= 20),
                        is_demo=True,
                    )
                )
            for i in range(1, 51):
                db.add(
                    ExpertProfileModel(
                        full_name=f"[DEMO] Agri Expert {i}",
                        district=DEMO_DISTRICTS[i % len(DEMO_DISTRICTS)],
                        specialisations_json=json.dumps(["Horticulture", "Soil Science"] if i % 2 == 0 else ["Plant Pathology", "Irrigation"]),
                        service_mode="FREE" if i % 2 == 0 else "PAID",
                        community_verified=True,
                        professional_verified=(i <= 35),
                        credential_ref=f"DEMO-CRED-{i:03d}" if i <= 35 else None,
                        is_demo=True,
                    )
                )
            for i in range(1, 31):
                db.add(
                    SeedNurseryModel(
                        provider_name=f"[DEMO] Seed & Nursery {i}",
                        item_type="NURSERY" if i % 2 == 0 else "SEED",
                        crop_or_plant=DEMO_CROPS[i % len(DEMO_CROPS)],
                        district=DEMO_DISTRICTS[i % len(DEMO_DISTRICTS)],
                        service_mode="FREE" if i % 3 == 0 else "PAID",
                        licence_ref=f"DEMO-LIC-{i:03d}",
                        is_demo=True,
                    )
                )
            for i in range(1, 51):
                q = FarmerQueryModel(
                    farmer_name=f"[DEMO] Farmer {i}",
                    district=DEMO_DISTRICTS[i % len(DEMO_DISTRICTS)],
                    crop_name=DEMO_CROPS[i % len(DEMO_CROPS)],
                    question=f"[DEMO] Leaf spot management question #{i} for {DEMO_CROPS[i % len(DEMO_CROPS)]}?",
                    status="ANSWERED",
                    is_demo=True,
                )
                db.add(q)
                db.flush()
                for r_idx in range(2):
                    db.add(
                        ExpertResponseModel(
                            query_id=q.id,
                            author_name=f"[DEMO] Agri Expert {((i + r_idx) % 50) + 1}",
                            is_followup=False,
                            body="[DEMO] Follow TNAU IPM cultural sanitation and confirm locally with KVK.",
                            source_ref="https://agritech.tnau.ac.in/",
                            is_demo=True,
                        )
                    )
        db.commit()
