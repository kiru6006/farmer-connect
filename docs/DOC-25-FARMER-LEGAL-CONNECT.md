# DOC-25-FARMER-LEGAL-CONNECT — Farmer Legal Services & Compensation Connect

> **Tamil Name**: உழவர் சட்ட உதவி மையம்  
> **Route / Module**: `/legal-services` (`Legal Services | சட்ட உதவி`)  
> **Source Spec**: [docs/service-brd.md](./service-brd.md)  
> **Tech Stack**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 · Python 3.12 + FastAPI + SQLAlchemy 2.0 + PostgreSQL 16  
> **Ethics Posture**: Farmer-initiated legal assistance and reviewed referrals only. **Zero** lawyer advertisements, sponsored rankings, case bidding, star ratings, fee comparison marketplaces, success guarantees, or commission/percentage recovery fees.

---

## 1. Architecture & Integration with Existing Uzhavar Uravu Modules

- **Reused Core**: Identity/Roles (`FARMER`, `ADVOCATE_VERIFIED`, `LEGAL_VOLUNTEER`, `BLOCK_MOD`, `MLA`), Dharmapuri/TN Geography (`Dharmapuri`, `Krishnagiri`, `Thanjavur`, `Namakkal`, `Coimbatore`), Grievances & Disaster Incidents (linked via `linked_grievance_id` / `linked_incident_id`), Audit Logging, and Grounded AI Gateway.
- **Six Primary Actions**:
  1. **I Need Legal Help** — Bilingual Tamil/English conditional legal request form with confidential document upload & consent.
  2. **I Provide Legal Help** — Private registration for 10 contributor types (priority for advocates, law graduates & students from agricultural families); Bar Council enrolment verification mandatory before advocate permissions; strict non-practice boundaries for students/volunteers.
  3. **Compensation Assistance** — Version-controlled Government Compensation Registry (distinguishing `ANNOUNCEMENT`, `NOTIFIED_POLICY`, `SANCTIONED`, `PAID`) + Decimal-based Compensation Review Calculator.
  4. **Land Acquisition** — Enactment-aware case management (`RFCTLARR Act 2013`, `National Highways Act 1956`, `Tamil Nadu Highways Act 2001`, `TN State Acquisition Enactments`) + Collective Farmer Legal Matters.
  5. **Know Your Rights** — Bilingual Legal Knowledge Centre (with authoritative source URLs, publication/effective/verification dates & version) + Statutory Free Legal Aid Referrals (`NALSA 15100`, `TNSLSA`, `DLSA`, `TLSC`) + Grounded Legal AI Assistant.
  6. **My Legal Cases** — Private matter workspace with conflict-of-interest check gate, confidential document access control, append-only timeline, advocate-verified deadlines, and aggregate admin metrics (preserving confidentiality).

## 2. Database & API Summary

- **Migration**: [apps/api/migrations/006_legal_services_connect.sql](../apps/api/migrations/006_legal_services_connect.sql) (`legal` schema)
- **ORM & Seed**: [apps/api/src/modules/legal_db.py](../apps/api/src/modules/legal_db.py) (28 configurable categories + clearly labelled synthetic demo dataset matching Step 18 counts: 50 requests, 20 land acquisition cases, 30 compensation matters, 10 collective matters, 20 volunteers, 10 advocate verifications, 20 legal aid referrals, 15 resolved matters — zero real Bar Council numbers, court case numbers, or fabricated GOs).
- **API Base Route**: `/api/v1/legal/*` ([apps/api/src/modules/legal_router.py](../apps/api/src/modules/legal_router.py))

## 3. Professional Ethics, Confidentiality & AI Guardrails

1. **Bar Council Ethics**: No public advocate directory ads, no star ratings, no bidding, no commission/percentage fees; mandatory conflict-of-interest check before assignment.
2. **Role Isolation**: Law students, graduates, and volunteers cannot hold advocate permissions or represent themselves as advocates.
3. **Strict Case Confidentiality**: Legal case details and uploaded documents are denied (`403`) to general administrators, public community members, and government officers without explicit case participant authorisation.
4. **Grounded Legal AI**: Retrieval-grounded explanations, document checklists, and RTI/representation drafts only. Never fabricates judgments, statutes, or compensation figures; never auto-files petitions or court cases; always requires advocate review for case-specific advice.
5. **Non-Government Legal Aid Disclaimer**: Clearly displays NALSA helpline `15100` and states Uzhavar Uravu is not an authorised government legal aid authority.
