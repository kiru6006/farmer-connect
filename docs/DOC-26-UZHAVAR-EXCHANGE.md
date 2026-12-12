# DOC-26-UZHAVAR-EXCHANGE — Uzhavar Exchange & Agricultural Expert Network

> **Tamil Name**: உழவர் பரிமாற்றம்  
> **Route / Module**: `/uzhavar-exchange` (`UZHAVAR EXCHANGE | உழவர் பரிமாற்றம்`)  
> **Source Spec**: [docs/feeds.md](./feeds.md)  
> **Stack**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 · Python 3.12 + FastAPI + SQLAlchemy 2.0 + PostgreSQL 16

---

## 1. Architecture & Five Integrated Tabs (+ My Posts)

1. **Community Feed** — Practical agricultural community feed across 12 post types (`I Have Produce`, `I Need Buyers`, `I Need Products`, `I Have Seeds`, `I Have Plants`, `I Need Transport`, `Share Transport`, `Vehicle Available`, `Need Storage`, `Have Storage`, `Need Agricultural Service`, `Offer Agricultural Service`) with voice-first Tamil/English posting, Tamil TTS read-back, explicit confirmation, and approximate public location (exact pickup coordinates private until consent).
2. **Produce & Buyers** — Structured produce listings with configurable units (`kg`, `quintal`, `tonne`, `bag`, `crate`, `bundle`), partial quantity allocation, buyer requirements, and clear separation between official AGMARKNET reference prices and user-posted prices.
3. **Shared Transport** — Vehicle spare capacity publishing, shared route matching, transactional allocation preventing overbooking (`409`), multi-farmer route sharing, and shared cost estimation.
4. **Ask an Expert** — Farmer agricultural questions (crop, soil, pest, water), expert answers with references, and follow-up question threads.
5. **Experts & Nurseries** — Multi-specialisation agricultural expert directory (separate Community vs Professional credential verification), free vs paid service badges, and Seed & Nursery directory with compliance licence fields.

## 2. Dual Geographic Hierarchy (Tamil Nadu LGD)

- **Revenue Hierarchy**: `State > District > Taluk > Firka > Revenue Village`
- **Rural Local Government**: `State > District > Development Block > Village Panchayat > Habitation`
- Stored separately in `exchange.location_master` with LGD codes so boundary changes require data updates, never code edits.

## 3. Database, API & Demonstration Data

- **Migration**: [apps/api/migrations/007_uzhavar_exchange.sql](../apps/api/migrations/007_uzhavar_exchange.sql)
- **ORM & Seed**: [apps/api/src/modules/exchange_db.py](../apps/api/src/modules/exchange_db.py) — Clearly labelled `DEMO` records matching Section 22 counts (100 produce posts, 50 buyer requirements, 30 shared transport listings, 20 vehicle providers, 50 agricultural experts, 30 seed/nursery providers, 50 questions, 100 expert responses across Dharmapuri, Krishnagiri, Salem, Erode, Coimbatore, Thanjavur, Madurai). Zero fabricated real-world credentials or phone numbers.
- **API Base Route**: `/api/v1/exchange/*` ([apps/api/src/modules/exchange_router.py](../apps/api/src/modules/exchange_router.py))

## 4. Sprint Delivery & Verification Summary

- **Completed**: Community feed & 12 categories, Voice-first Tamil/English extraction + TTS read-back + confirmation gate, Dual LGD geo master, Produce partial allocation & buyer requirements, Shared transport overbooking lock & cost split, Expert multi-specialisation + separate professional verification, Q&A + follow-ups, Seed & Nursery compliance directory, RBAC aggregate analytics, Pytest + Vitest acceptance suite.
- **Known Limitations (Static Pages Mode)**: GitHub Pages static deployment runs with browser-native Web Speech API + local persistence fallback; full PostgreSQL persistence and Bhashini ASR run via the FastAPI backend (`apps/api`).
