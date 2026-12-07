# TN-IFN (Uzhavar Uravu): Business Requirements Document v1.0

| Field | Value |
|---|---|
| Product | Tamil Nadu Integrated Farmers Network (working name: **Uzhavar Uravu**, trademark/domain check pending) |
| Status | Draft for owner review |
| Date | 07 Dec 2026 |
| Sources | Two uploaded reference docs (product brief + extended research). Desk research only, no field validation |
| Confidence tags | **[Certain]** / **[Likely]** / **[Guessing]**. **[Verify]** = must be confirmed against an official source before build or publish |

---

## 0. Decisions Locked in This BRD

Where the reference docs conflict or leave a gap, this BRD picks one option. Owner can override; changes need an ADR.

| # | Topic | Reference docs say | BRD decision | Reason |
|---|---|---|---|---|
| D1 | Frontend | React PWA (§29) or Angular PWA (§4 build prompt) | **Angular 19+ standalone PWA**, signals, lazy routes | Matches team stack. Single PWA codebase reused for Capacitor later |
| D2 | Backend | FastAPI (§29) or NestJS (§4) | **FastAPI (Python 3.12)** for all services | AI/RAG/translation/ETL all Python. One backend language |
| D3 | Mobile | Expo/React Native (§29) or Capacitor (§4) | **Capacitor** wrapping the Angular PWA (Phase R4) | Reuse 80%+ code. No second frontend |
| D4 | Auth provider | Keycloak or managed IdP (§29) | **In-house OTP + JWT** for R1. Keycloak evaluated for R3+ (admin SSO, multi-state) | Keycloak adds ops cost before scale is proven |
| D5 | Realtime | WebSocket (§29) or Socket.IO (§4) | **Native FastAPI WebSocket + Redis pub/sub** | No extra protocol layer. Fewer moving parts |
| D6 | Marketplace | Full seeds-to-groceries (user ask) vs. phased (§3 Module, file 2) | **Phased.** Listings start at R3 for FPO lots. No payments in R1–R3 | Launching commerce before trust graph is the common failure mode |
| D7 | Eligibility | Not specified | **Deterministic rules engine.** LLM only explains and translates. Never decides eligibility | Wrong eligibility answer = farmer harm and legal exposure |
| D8 | Scheme data | "Verify before publish" | **Two-step publish** (editor → verifier). Immutable versions | Stale or wrong scheme = biggest trust risk |
| D9 | Aadhaar | Optional in some sections, "avoid" in others | **Never store Aadhaar number.** Store e-Sevai CAN / Farmer ID as optional, hashed-lookup + encrypted | Data minimisation. Aadhaar Act constraints [Verify with counsel] |

---

## 1. Purpose and Scope

### 1.1 Problem

- Farmers in Tamil Nadu lack a trusted way to find other farmers, access schemes, report losses, and act collectively.
- Existing state app (Uzhavan) covers schemes, prices, weather, machinery and inputs [Certain, per reference]. It does not provide farmer-to-farmer networking, collective grievance tracking, or community-led relief coordination.
- Commercial agri-apps (e.g., DeHaat, AgroStar, Ninjacart) lead with inputs or procurement, not with a farmer directory and community layer [Likely, per reference].

### 1.2 Product Purpose

A **trust-verified farmer network** with five jobs:

1. **Find people:** directory of farmers, FPOs, experts, vets, officials, volunteers.
2. **Know what matters today:** verified weather advisories, scheme deadlines, official notices.
3. **Get support:** scheme matching, relief tracking, free help exchange.
4. **Act together:** communities, collective grievances routed to existing official channels.
5. **Trade fairly (later):** FPO-led lots, price discovery, listings. No payments in early releases.

### 1.3 In Scope (All Releases)

Directory · Communities · Bilingual chat · Daily feed · Scheme hub and matcher · Weather and advisory (ingested) · Market price display · Grievance pipeline · Damage and relief case tracker · Livestock register and services · Mutual assistance board · Knowledge and events · Admin hierarchy · Audit · Notifications.

### 1.4 Out of Scope (All Releases Unless Noted)

- Payment processing, escrow, lending, insurance underwriting, investment advice. The platform is not an unlicensed lender, insurer or adviser (reference §19).
- Last-mile logistics, cold-chain operations, consumer delivery.
- Direct submission to government grievance systems (manual reference capture in R1–R2; integration evaluated in R4+).
- Application submission for government schemes (guided checklist and deep-links only).
- Crop disease or animal diagnosis. Routing to qualified experts only.
- Political campaigning, protest organising, or partisan branding.
- Selling or sharing personal data with third parties.

### 1.5 Assumptions

| ID | Assumption | Risk if wrong |
|---|---|---|
| A1 | At least one pilot FPO or cooperative will co-onboard farmers in Dharmapuri and Krishnagiri | No density, empty directory |
| A2 | Block-level moderators can be recruited and paid a stipend by a partner (not by the app company alone) | Community decays within weeks |
| A3 | Official data (AGMARKNET via data.gov.in, DAMU/TNAU bulletins) is accessible at least in manual or periodic form | Weather and price modules run on manual uploads |
| A4 | Team of 4–6 engineers plus one domain analyst and one content/verification editor | Timeline slips 1.5–2x |
| A5 | Pilot runs under a partner MoU with clear data-controller role and grievance officer | Legal exposure during pilot |

---

## 2. Stakeholders and Personas

### 2.1 Stakeholder Categories

| Category | Examples | Primary need |
|---|---|---|
| Farmers | Small, marginal, medium, large | Information, contacts, relief, sales |
| Tenant / sharecropper | Leaseholders | Scheme eligibility (not owner-only), credit |
| Agricultural labour | Seasonal workers | Work matching, welfare |
| Women in agriculture | Women farmers, SHG members | Schemes, collective groups |
| Young farmers | Graduates, agripreneurs | Learning, market access |
| Livestock owners | Cattle, goat, sheep, poultry | Vaccination, vet, insurance, loss claims |
| Allied | Beekeepers, fish farmers, sericulture | Niche schemes, peers |
| Producer organisations | FPO, FPC, cooperatives, SHGs | Member management, bulk lots |
| Associations | Water user associations, farmer unions | Meetings, representation |
| Suppliers | Seed, fertiliser, nursery, machinery | Listings (R3+) |
| Experts | Agri scientists, KVK staff, vets | Advisory posting, review |
| Government | Agriculture, Horticulture, Animal Husbandry, Forest, Revenue, Cooperation | Accurate grievances, fewer repeat complaints |
| Finance | Cooperative banks, NABARD-linked FIs, insurers | Consented information only (R4+) |
| Social | NGOs, volunteers, legal aid | Coordination |

### 2.2 Core Personas

| Persona | Profile | Key journey | Constraint |
|---|---|---|---|
| P1 Muruganandam (farmer, 58) | Dharmapuri, 2 acres mango and millet, borewell, 3 cows | Finds drip subsidy, asks neighbour via voice note | Basic smartphone, low reading comfort, Tamil only |
| P2 Selvi (women farmer, SHG) | Thanjavur, paddy, small plot | Joins water group, offers free seed exchange | Shared phone with family |
| P3 Ramesh (FPO secretary) | Krishnagiri FPO, 400 members | Bulk-lot listing, member announcements | Needs member roster and bulk ops |
| P4 Block moderator (Kavitha) | Paid stipend, 8 villages | Verifies members, moderates group, routes grievance | Needs mobile-first moderation tools |
| P5 District coordinator | Govt-linked or partner | Verifies block moderators, reviews escalations | Needs audit, no private chat access |
| P6 Scheme editor | Partner staff | Enters scheme from GO, stamps source | Needs bilingual form, source link required |
| P7 Official (agri officer) | Dept-authorised account | Responds to grievance within scope | Needs strict verified identity |

---

## 3. Objectives, Outcomes, KPIs

### 3.1 Business Objectives

| ID | Objective | Measured by |
|---|---|---|
| BO1 | Build density in pilot blocks before breadth | Verified farmers per block |
| BO2 | Reduce missed scheme benefits | Scheme links followed; applications started (self-reported) |
| BO3 | Shorten damage-to-claim friction | Median days from report to documented complaint reference |
| BO4 | Make farmer demands traceable | % grievances with status updated in last 30 days |
| BO5 | Improve price awareness | Users viewing price with source date (not "your price") |
| BO6 | Build sustainable trust | Retention at 30/90/180 days; moderator retention |

### 3.2 Pilot Targets (Proposed, Revise After Phase 0)

| Metric | Pilot target (R1, ~3 months after go-live) |
|---|---|
| Registered farmers | 5,000 |
| Pilot villages | 50 |
| Verified farmer organisations | 20 |
| Active communities | 50 |
| Agri and vet experts | 25 |
| Scheme records published | 100+ (100% with source link) |
| Monthly active rate | 40%+ |
| Scheme source traceability | 100% |

These are reference targets [Guessing on feasibility]. Targets are gates, not promises.

### 3.3 Anti-Metrics (Do Not Optimise)

Downloads, raw post counts, unverified member counts, time-on-app. These can rise while trust falls.

---

## 4. Release Plan and Scope Gates

| Release | Name | Scope | Gate to exit |
|---|---|---|---|
| R0 | Research and foundations | Scheme inventory with sources, LGD code mapping, DPDP/legal review, pilot MoU, data-access requests (Agmarknet API, DAMU method, Bhashini), architecture, ADRs | Owner sign-off on this BRD and open decisions |
| **R1** | **Pilot MVP** | Auth/OTP, consent, geography, directory, orgs (lite), communities, 1:1 and group chat (text, voice note), feed (verified institutional + user posts), scheme catalogue + matcher + checklist, weather bulletin display, market price display (read-only), basic grievance tagging and petition PDF, fodder board, vaccination reminders (manual), admin hierarchy, audit | Pilot gate: pilot target numbers reached 60% at 8 weeks; zero critical security findings; scheme error rate under agreed threshold |
| R2 | Relief and grievance | Full grievance pipeline with status timeline, damage/incident reporting with evidence and case tracker, mutual assistance board, moderation queue, notifications (push, SMS) | Median grievance triage under 3 working days in pilot blocks |
| R3 | Commerce wedge | FPO-lot listings, buyer requirements, enquiries (no payment), verified seller badge, listing reports, nursery/seed listings with licence fields | 20 verified orgs; listing fraud handled within SLA |
| R4 | Mobile and AI | Capacitor apps, FCM push, Tamil voice assistant (RAG over verified corpus), livestock full register, offline hardening | Store review passed; Tamil answer quality passes eval threshold |
| R5 | Multi-state | State config, new language packs (Telugu, Kannada first), state-specific scheme sets | Neighbouring state partner request (reference trigger) |

**Timeline estimate [Guessing]:** R0 2–3 weeks; R1 12–16 weeks; R2 6–8 weeks; R3 6–8 weeks; R4 6–8 weeks. Total to R4 roughly 9–12 months with 4–6 engineers. Reference estimate of 3–4 months for pilot-web assumed narrower scope; this BRD's R1 includes grievance and scheme matching, so the wider estimate applies.

---

## 5. Functional Requirements

**Priority:** R1 / R2 / R3 / R4 / R5 = release. **AC** = acceptance criteria (short form). IDs are stable and used in tests and ADRs.

### M01: Identity and Onboarding (AUTH)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| AUTH-01 | Phone OTP login (6-digit) | R1 | OTP valid 5 min; max 5 verify attempts; resend cooldown 30 s |
| AUTH-02 | Profile creation in Tamil or English, language stored | R1 | Language change applies without reload |
| AUTH-03 | Optional identity anchor: e-Sevai CAN or Farmer ID | R1 | Stored encrypted; lookup via keyed hash; verified only by block moderator |
| AUTH-04 | Assisted onboarding: coordinator creates draft profile; farmer claims with OTP | R1 | Draft unclaimable after 30 days; coordinator action logged |
| AUTH-05 | Admin MFA (TOTP) mandatory for all staff roles | R1 | Admin cannot access console without TOTP |
| AUTH-06 | Session list and "logout all devices" | R1 | Revocation effective within 1 min |
| AUTH-07 | Account deletion request and data export (JSON) | R1 | Deletion completes within SLA; audit keeps minimal legal record |
| AUTH-08 | Voice-guided signup (Tamil prompts, touch-to-answer) | R2 | Usable by a test user with no reading in usability test |

### M02: Consent and Privacy (CON)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| CON-01 | Consent per purpose: directory visibility, contact requests, scheme matching, location sharing, grievance sharing, research | R1 | Each consent versioned, timestamped, withdrawable |
| CON-02 | Field-level visibility: Public / Connections / Private | R1 | Phone is never public. Default Private |
| CON-03 | Plain-language privacy notice in Tamil and English at point of collection | R1 | Notice version recorded with consent |
| CON-04 | Data principal request workflow (access, correction, erasure) | R1 | SLA tracked; erasure propagates to search index and caches |
| CON-05 | Consent change triggers stop of dependent processing within 24 h | R1 | Verified by test |

### M03: Geography (GEO)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| GEO-01 | Hierarchy: State → District → Taluk → Block → Panchayat → Village, keyed on LGD codes | R1 | Taluk and block are separate tables. No assumed equality |
| GEO-02 | Bilingual names for every unit | R1 | Tamil and English shown on every selector |
| GEO-03 | Block-level enablement flag (pilot gating) | R1 | Disabled blocks hidden from onboarding, shown as "coming soon" |
| GEO-04 | Geo master import from LGD directory and admin-approved corrections | R1 | Import is idempotent; corrections audited [Verify LGD export format] |

### M04: Farmer Directory (DIR)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| DIR-01 | Profile: name, photo, language, village, farmer category (owner, tenant, leaseholder, worker, women, youth), experience years, farming type (organic, traditional, integrated, commercial), crops with season, water source, land band, livestock summary, FPO/SHG links, interests, services offered, services needed, verification badges | R1 | All fields optional except name, village, language. Land band not acreage by default |
| DIR-02 | Search by district, block, village, crop, livestock, service offered, service needed, organisation, language, experience, problem tag | R1 | p95 < 500 ms at 100k profiles |
| DIR-03 | Connection request, accept, decline, block | R1 | Messages allowed only after connection or if recipient enables open messaging |
| DIR-04 | Contact-detail request (ask for phone); phone shared only on accept | R1 | Share is logged; revocable |
| DIR-05 | Masked calling (telephony provider) | R2 | Phone hidden from both parties |
| DIR-06 | Verification badges: Phone verified, Block verified (moderator), Organisation verified, Expert verified | R1 | Badge removal on suspension |
| DIR-07 | Report and block profile | R1 | Report creates moderation item within same minute |
| DIR-08 | Problem tags (e.g., elephant crop damage, borewell failure) searchable | R1 | Tags from curated list; free-text suggestions moderated |

### M05: Organisations and Communities (ORG, COM)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| ORG-01 | Organisation types: FPO, FPC, cooperative, SHG, association, NGO, volunteer group | R1 | Type-specific fields validated |
| ORG-02 | Organisation verification by district coordinator with uploaded registration evidence | R1 | Unverified org cannot publish as authority |
| ORG-03 | Roster: org admin invites or approves members | R1 | Membership changes audited |
| COM-01 | Community types: water and environment, crop-based, livestock, relief (flood, drought, wildlife), credit and loan (neutral), market, mutual help, women, youth | R1 | Taxonomy from §6 of reference; extensible by state admin |
| COM-02 | Visibility: Public, Private (invite/approve), Verified-members only | R1 | Private content not indexed |
| COM-03 | Roles: leader, moderator, member | R1 | Role changes audited |
| COM-04 | Posts, comments, polls (single or multi-choice, closes on date) | R1 | Poll results visible to members only |
| COM-05 | Events: meeting, grievance day, training camp, with RSVP | R1 | Reminder 24 h before |
| COM-06 | Document sharing (PDF, max 10 MB, virus-scanned) | R1 | Infected file quarantined |
| COM-07 | Moderation: flag, hide, remove (with reason), appeal | R1 | Every action logged |
| COM-08 | Federation: link communities working on the same issue | R2 | Joint notice visible to both |
| COM-09 | Community analytics: members, active issues, open demands | R2 | Aggregated only; no member identities |

### M06: Chat and Messaging (MSG)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| MSG-01 | 1:1 and group chat (max group 500 members in R1; sharded later) | R1 | Message delivered to online users p95 < 1 s |
| MSG-02 | Message types: text, voice note (max 3 min, Opus, ≤ 2 MB), image (client-compressed ≤ 500 KB), document | R1 | Voice note playback works on 2G-equivalent throttle |
| MSG-03 | Tamil Unicode input, Tamil keyboard layout, transliteration input (Tanglish) | R1 | Transliteration evaluated; fallback to raw Unicode |
| MSG-04 | Translation on demand (Tamil ↔ English). Original text always shown | R1 | Translated text labelled "auto-translated" |
| MSG-05 | Speech-to-text for voice notes (Tamil) | R2 | Transcript shown with confidence flag; original audio retained |
| MSG-06 | Offline queue: unsent messages in IndexedDB; idempotency key per message | R1 | No duplicate on retry (tested with network drop) |
| MSG-07 | Delivery states: sent, delivered, read (read receipt optional per user) | R1 | Receipts off by default for privacy |
| MSG-08 | Announcement channels: only admins post; members reply in thread | R1 | Non-admin post attempt rejected server-side |
| MSG-09 | Block, mute, report in chat | R1 | Blocked user cannot send or see presence |
| MSG-10 | Forwarded-message label; fact-check prompt on scheme or subsidy claims | R2 | Prompt links to official scheme record if one matches |
| MSG-11 | Chat retention: default 24 months, configurable by legal | R1 | Deletion job runs nightly; logged |
| MSG-12 | Location share in chat: optional, one-time, coarse (village) by default | R2 | Precise location requires explicit consent per share |

### M07: Daily Feed (FEED)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| FEED-01 | Post types: update, question, problem, requirement, availability, scheme, news, emergency, event, research | R1 | Type-specific template |
| FEED-02 | Feed tabs: Local (block and district), Following, Official | R1 | Switch without reload |
| FEED-03 | Official posts: visually separated, labelled with issuing authority, date, source link | R1 | Only verified official accounts can post in Official |
| FEED-04 | Ranking: recency + locality + verification. Engagement does not rank emergencies | R1 | Emergency posts pinned to top for affected block |
| FEED-05 | Labels on posts: official notice, expert advice, farmer report, listing, opinion | R1 | Label required on creation |
| FEED-06 | Report, correction note, and removal reason visible to author | R1 | Correction shown beside original |
| FEED-07 | Hashtags and topic follows | R2 | Follow topic in feed |

### M08: Government Schemes and Welfare (SCH)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| SCH-01 | Scheme record fields: name (ta/en), level (central/state), department, applicable districts, financial year, eligibility rules (versioned), benefit, farmer contribution, exclusions, documents, steps, deadline, official URL, source document ID, verified_on, status | R1 | Schema validation blocks publish with missing source or verified_on |
| SCH-02 | Lifecycle status: announced, GO issued, applications open, closing soon, closed, revised, discontinued | R1 | Budget announcement alone cannot set status to open |
| SCH-03 | Two-step publish: editor drafts, verifier approves. Editor cannot verify own entry | R1 | Enforced server-side; audit recorded |
| SCH-04 | Immutable scheme versions; results reference the version used | R1 | Any published change creates new version |
| SCH-05 | Eligibility matcher: deterministic rules on profile (location, land band, category, crops, livestock, existing benefits, loan/insurance declared) | R1 | Output: Match / Partial / Not matched / Needs info, with reasons |
| SCH-06 | "Why this result?" plain-language explanation | R1 | Explanation generated from rule trace, not LLM |
| SCH-07 | Document checklist; save or share as PDF (Tamil and English) | R1 | Shareable with CSC operator |
| SCH-08 | Alerts: new scheme in my district/crop; deadline in N days; status change | R1 | Opt-out per type; max 1 push per day default |
| SCH-09 | Stale-record detection: verified_on older than 90 days or deadline passed | R1 | Flag to editor queue; hidden from match results when past deadline |
| SCH-10 | Save scheme to "My schemes" | R1 | Saved list synced across devices |
| SCH-11 | "Find help" → nearest office or extension officer from official contact directory | R1 | Contact shows source and verified_on |
| SCH-12 | Application status tracking (farmer-entered, labelled as self-reported) | R2 | Self-reported badge visible |
| SCH-13 | Historical rejection reasons (official where published; crowdsourced labelled separately) | R3 | Never presented as official statistic |
| SCH-14 | Never charge for scheme access; no "approval guarantee" language | R1 | Copy review in release checklist |

### M09: Weather and Advisory (WX)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| WX-01 | Ingest DAMU / TNAU / IMD block-level bulletins (method TBD: API, scheduled download, or partner-uploaded file) | R1 | Each bulletin stores issue time, validity, source, block mapping |
| WX-02 | Display bulletin with forecast period, issue time, source | R1 | Stale banner when older than configured window (default 12 h) |
| WX-03 | Heavy rain, cyclone and lightning warnings pushed only from verified source | R1 | Source of push visible |
| WX-04 | Connect advice to action in plain Tamil (e.g., "delay spraying for two days") | R1 | Advice templates reviewed by agronomy expert; no free-generated advice |
| WX-05 | Tamil voice version of bulletin (TTS) | R2 | Requires vetted Tamil script |
| WX-06 | Crop-stage calendar for major TN crops (Kuruvai, Samba, millets, sugarcane) | R2 | Expert-reviewed; versioned |
| WX-07 | Soil moisture and historical rainfall where data available | R3 | Shown only with source |

### M10: Market Prices and Marketplace (PRC, MKT)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| PRC-01 | Daily ingest of AGMARKNET prices via data.gov.in API (min, modal, max; market, commodity, variety, grade, arrival date) | R1 | Ingest success tracked; alert on failure; 2 runs per day |
| PRC-02 | Display price with market, unit, date and price type. Never labelled as "your price" | R1 | Source and date visible on every price card |
| PRC-03 | MSP shown separately as official notified value | R1 | Label "MSP is a government-notified support price, not a guaranteed sale price" |
| PRC-04 | Profitability calculator (client-side): local vs alternate market, transport cost, net realisation | R1 | Illustrative label; no storage of user figures in R1 |
| PRC-05 | Price trend chart (30/90 days) | R2 | Missing data shown as gap, not interpolated |
| PRC-06 | MIS-PSRF or price-support trigger alert (where published) | R2 | Verified source only |
| MKT-01 | Listing: category, quantity, unit, grade/variety, price, location (village), availability date, delivery or pickup, contact preference | R3 | Mandatory fields enforced; expired listings auto-hidden |
| MKT-02 | Listing categories: seed, nursery plant, fertiliser (licensed), machinery rental, produce (FPO lot first), fodder, livestock trade (lawful) | R3 | Category rules and licence fields per category |
| MKT-03 | FPO-lot listings with member roster link (no individual farmer sales in R3) | R3 | Lot ties to org; org admin only |
| MKT-04 | Buyer requirement board | R3 | Requirement expires; matches shown to org admins |
| MKT-05 | Enquiry (no payment); buyer and seller exchange contact per consent | R3 | Contact released only on mutual accept |
| MKT-06 | Verified seller badge: KYC level 1 (phone + org/licence) | R3 | Badge revoked on dispute upheld |
| MKT-07 | Report listing; listing dispute states (open, reviewing, resolved) | R3 | Marketplace admin SLA tracked |
| MKT-08 | Payments, escrow, logistics booking | Not in R1–R3 | Evaluated in ADR after R3 pilot |

### M11: Grievances and Farmer Rights (GRV)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| GRV-01 | Raise grievance: category (loan/credit, irrigation, electricity, crop price, compensation, insurance, infrastructure, land, fertiliser, seed, sugarcane payments, labour, scheme non-receipt, environment, animal conflict), bilingual form | R1 | Category list maintained by admin |
| GRV-02 | Attach evidence: photos, documents, voice note | R1 | EXIF location stripped from public view |
| GRV-03 | Block moderator verification queue | R1 | Verify, request info, reject (with reason). SLA tracked |
| GRV-04 | Endorsement: signed-in user, once per grievance | R1 | Count shown; endorser names hidden unless user opts in |
| GRV-05 | Petition generator (Tamil and English PDF) with issue, evidence list, responsible authority, reference placeholder | R1 | Output labelled "community representation, not an official application" |
| GRV-06 | Demand vs entitlement label, mandatory | R1 | Cannot publish without label |
| GRV-07 | Moderator records official reference number, office, date submitted (manual, with proof upload) | R2 | Reference unique per office; duplicates flagged |
| GRV-08 | Status timeline: submitted, acknowledged, response received, pending, resolved, closed unresolved, withdrawn | R2 | Every transition is an event (append-only) |
| GRV-09 | Escalation path: block → district coordinator → official | R2 | Escalation stored with reason |
| GRV-10 | Monthly grievance day export (district meeting pack, PDF) | R2 | Aggregated, no personal data unless farmer consented |
| GRV-11 | Political neutrality: no party names, flags, or slogans in templates | R1 | Template review checklist |
| GRV-12 | Escalated disputes: no direct public naming of officials without verified source | R2 | Moderator review required |

### M12: Damage, Incidents and Relief (INC)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| INC-01 | Report incident: type (flood, drought, cyclone, heavy rain, hailstorm, heatwave, wildlife, livestock predator, pest, crop disease, canal breach, pump failure, fire, electrical), date, village, crop or animal, affected area (acres or count), estimated loss, photos | R2 | Mandatory: type, date, village, crop or animal |
| INC-02 | Geo-tag from photo EXIF if present; else village centroid. Precise point only with explicit consent | R2 | Wildlife zone reports coarse-grained only |
| INC-03 | Duplicate check: same farmer, village, type, within 7 days | R2 | Duplicate prompt, not silent block |
| INC-04 | Case timeline: registered, evidence uploaded, complaint reference recorded, inspection pending, assessment, sanction, payment confirmed | R2 | Each event tagged by source: farmer-reported or official-verified |
| INC-05 | Rule-based pre-check against damage thresholds (e.g., 33% crop loss for state relief) and published compensation norms | R2 | Shows "may meet criteria, verify with office". Never states approved amount |
| INC-06 | Block alert when N reports of same type in a village or block | R2 | Threshold configurable per block |
| INC-07 | Insurance claim reference field (PMFBY or livestock insurance) | R2 | Stored as farmer-entered, label shown |
| INC-08 | Forest-related compensation: scheme and GO discovery (e.g., enhanced compensation GOs) | R2 | Each GO has source link, date |
| INC-09 | Aggregate "collective petition available" when several farmers report same issue | R2 | Opt-in per report |
| INC-10 | Wildlife location protection: no exact sensitive sites exposed | R2 | Tested with coarse coordinates |

### M13: Livestock (LVS)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| LVS-01 | Animal register: species, breed, sex, DOB or est. age, tag ID (optional), batch count for poultry and goats | R1 | Batch records supported |
| LVS-02 | Vaccination and deworming schedule, manual entry and reminders | R1 | Reminder 3 days before due |
| LVS-03 | Official vaccination camp listing (source-labelled) | R1 | Shows camp date, venue, source |
| LVS-04 | Fodder board: offer and request (peer-to-peer, no payment) | R1 | Expires after set date; location at village level |
| LVS-05 | Mortality report: date, species, count, photo, village, suspected cause (text only) | R2 | Routed to registered vet and block moderator. No diagnosis shown |
| LVS-06 | Veterinary directory: registered professionals only, with licence number and availability | R2 | Verified badge; reviewed quarterly |
| LVS-07 | Emergency contact display (official helplines, not app-initiated calls) | R1 | Source and verified_on shown |
| LVS-08 | Disease alerts from official notices (village or block) | R2 | Verified source only |
| LVS-09 | Livestock scheme discovery (central and TN) via SCH module | R1 | Uses same matcher |
| LVS-10 | Animal insurance enrolment guidance and claim reference | R2 | No insurance intermediation |
| LVS-11 | Animal welfare concern report routed to authorised channel | R2 | Sensitive content, moderator-only view |
| LVS-12 | Livestock trade listings | R3 | Lawful trade only; state rules checked per listing |

### M14: Mutual Assistance (HLP)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| HLP-01 | Offer types: seed, plant sharing, food, equipment time, labour, transport, water, fodder, veterinary camp, legal guidance, technical advice, training, disaster supplies | R2 | Category required |
| HLP-02 | Request types: same list, with urgency (normal, urgent) | R2 | Urgent requests pinned for affected block |
| HLP-03 | Exchange: resource swap between two members | R2 | Both sides confirm |
| HLP-04 | Volunteer sign-up for camps, harvest help | R2 | Organiser sees roster |
| HLP-05 | Status: open, matched, fulfilled, cancelled | R2 | Fulfilment count feeds KPIs |
| HLP-06 | Safety rules: no advance-payment requests; cash requests flagged | R2 | Keyword and report-based flag to moderator |
| HLP-07 | Matching suggestions by location and category; contact by consent | R2 | No contact sharing by default |

### M15: Knowledge and Events (KNW)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| KNW-01 | Articles (bilingual), editor-published, source cited | R1 | Source required |
| KNW-02 | Training and event listings (KVK, TNAU, dept camps) | R1 | Source and date required |
| KNW-03 | Research summaries from verified sources only | R3 | Citation required; "research is not a recommendation" label |

### M16: Administration and Governance (ADM)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| ADM-01 | Hierarchical admin scope: super admin, state, district, block, village coordinator, org admin, community admin | R1 | Scope enforced at API and DB row level |
| ADM-02 | User management: verify, suspend, reinstate (with reason) | R1 | Action audited |
| ADM-03 | Moderation queue with SLA and assignment | R1 | Items older than SLA escalated |
| ADM-04 | Broadcast notice to scope (state, district, block, group) with two-person approval | R1 | Approver cannot be sender |
| ADM-05 | Append-only audit log of sensitive actions | R1 | Logs include actor, scope, before and after, reason, IP hash |
| ADM-06 | KPI dashboard per role (see §10) | R1 | Data refresh at least hourly |
| ADM-07 | District coordinator cannot read private chats, banking or document vault | R1 | Tested with access-control test suite |
| ADM-08 | Official accounts provisioned only by authorised department contact | R1 | No self-serve official sign-up |

### M17: Notifications (NTF)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| NTF-01 | In-app notification centre, Tamil and English | R1 | Unread count accurate |
| NTF-02 | Web push (VAPID) for opted-in users | R1 | Works in installed PWA on iOS and Android [Verify iOS constraints] |
| NTF-03 | SMS for critical alerts via DLT-registered templates | R1 | Only registered templates send; template ID logged |
| NTF-04 | Quiet hours and daily caps per user | R1 | Enforced server-side |
| NTF-05 | WhatsApp channel for alerts | R3 | Only after WhatsApp Business policy review [Verify] |

### M18: Localisation and Accessibility (I18N)

| ID | Requirement | Rel | AC |
|---|---|---|---|
| I18N-01 | Tamil default, English toggle on every screen, switch without reload | R1 | Translation keys complete for release; missing key fails CI |
| I18N-02 | Noto Sans Tamil loaded (subset, woff2); line-height ≥ 1.6 for Tamil body | R1 | Visual test on low-end Android |
| I18N-03 | Body text ≥ 16 px; tap targets ≥ 48 px; contrast ≥ 4.5:1 | R1 | axe-core in CI; manual check |
| I18N-04 | Icon plus Tamil label on primary navigation | R1 | Usability test with 10 farmers |
| I18N-05 | Screen reader support (WCAG 2.1 AA) | R1 | Audit before pilot gate |
| I18N-06 | Architecture supports adding languages via config (no code change for strings) | R1 | Telugu stub tested in R5 |

---

## 6. Roles and Permissions

### 6.1 Role Catalogue

| Role | Scope | Can | Cannot |
|---|---|---|---|
| Farmer | Self | Profile, connect, chat, post, join communities, report, schemes, listings (R3) | Publish as official |
| Volunteer | Self + assigned event | Offer help, coordinate camp | Moderate |
| Village coordinator | Village | Assisted onboarding, basic help | View chats |
| Block moderator | Block | Verify members and grievances, moderate groups in block | Access private chats |
| District coordinator | District | Verify blocks and orgs, escalate, view aggregated dashboards | Read private chats, documents, bank data |
| State admin | State | Scheme approval, geo config, broadcast | Edit farmer identity |
| Scheme editor | Assigned schemes | Draft scheme records | Verify own entries |
| Scheme verifier | Assigned schemes | Approve scheme versions | Edit without record of edit |
| Content moderator | Platform or state | Flags, takedowns, appeals | Change scheme data |
| Org admin | Own org | Roster, org posts, lots (R3) | Other orgs' data |
| Community admin | Own community | Members, posts, polls, events | Remove other communities |
| Expert (agri or vet) | Domain | Post advisory (labelled), review directory items | Give patient-level diagnosis |
| Official (dept) | Dept scope | Respond to grievances, post official notices | Act outside dept |
| Marketplace admin | State (R3) | Seller verification, disputes | Payments (none in R3) |
| Security auditor | Read-only | Audit logs, access logs | Change data |
| Super admin | Platform | Config, integrations, role grants (two-person rule) | Routine moderation |

### 6.2 Access Principles

- Least privilege. Every role maps to a permission set; no implicit inheritance across scope.
- Row-level scope checks in service layer and in SQL policies (defence in depth).
- Two-person rule for: scheme publish, role grant to admin, mass deletion, broadcast to >1 district.
- Every privileged read of personal data is logged with purpose code.

---

## 7. Non-Functional Requirements

| Area | Requirement |
|---|---|
| Performance | p95 API read < 300 ms; directory search < 500 ms at 100k profiles; chat message fan-out < 1 s p95 for groups up to 500 |
| Scalability (R1) | 50k registered, 5k concurrent peak, 500 concurrent WebSocket per app instance target |
| Scalability (R5) | Design for 10M+ profiles via partitioning and read replicas; not built in R1 |
| Availability | 99.5% monthly for R1; 99.9% by R3 |
| Offline | Directory cache, scheme list, weather bulletins, price snapshot, saved items, drafts, message queue |
| Bandwidth | Initial app shell < 250 KB gzip JS; images ≤ 200 KB served; low-data mode toggle reduces images and autoplay |
| Device support | Android 8+ Chrome; iOS 16.4+ Safari (installed PWA for push); keyboard and screen sizes 360 px and up |
| Browser | Latest two versions Chrome, Edge, Firefox, Safari |
| Localisation | Tamil and English at R1; language packs config-driven |
| Accessibility | WCAG 2.1 AA |
| Security | OWASP ASVS Level 2 target; TLS 1.2+; encryption at rest for PII and attachments |
| Privacy | DPDP-aligned controls; data minimisation; purpose-bound processing |
| Backup | Postgres PITR; daily snapshot; restore test monthly |
| RTO / RPO | RTO 4 h; RPO 15 min (R1) |
| Maintainability | Modular monolith; ADRs for deviations; test coverage gates (see §14) |
| Observability | OpenTelemetry traces, structured logs (PII redacted), dashboards, alerts (see §13) |

---

## 8. Data Model

### 8.1 ERD (Core Domains)

```mermaid
erDiagram
  USER ||--o| FARMER_PROFILE : owns
  USER ||--o{ USER_ROLE : holds
  ROLE ||--o{ USER_ROLE : grants
  USER ||--o{ CONSENT : gives
  GEO_UNIT ||--o{ GEO_UNIT : parent_of
  GEO_UNIT ||--o{ FARMER_PROFILE : located_in
  FARMER_PROFILE ||--o{ FARMER_CROP : grows
  FARMER_PROFILE ||--o{ LIVESTOCK_BATCH : keeps
  FARMER_PROFILE ||--o{ CONNECTION : connects
  ORGANIZATION ||--o{ MEMBERSHIP : has
  FARMER_PROFILE ||--o{ MEMBERSHIP : joins
  ORGANIZATION ||--o{ COMMUNITY : hosts
  COMMUNITY ||--o{ COMMUNITY_MEMBER : has
  USER ||--o{ COMMUNITY_MEMBER : joins
  COMMUNITY ||--o{ POST : contains
  USER ||--o{ POST : writes
  POST ||--o{ COMMENT : has
  POST ||--o{ POLL : may_have
  CONVERSATION ||--o{ CONVERSATION_MEMBER : has
  CONVERSATION ||--o{ MESSAGE : contains
  MESSAGE ||--o{ ATTACHMENT : carries
  SCHEME ||--o{ SCHEME_VERSION : versions
  SCHEME_VERSION ||--o{ ELIGIBILITY_RULE : defines
  SCHEME_VERSION }o--|| SOURCE_DOCUMENT : cites
  USER ||--o{ SCHEME_SUBSCRIPTION : saves
  SCHEME ||--o{ SCHEME_SUBSCRIPTION : saved_as
  GRIEVANCE ||--o{ GRIEVANCE_EVENT : timeline
  GRIEVANCE ||--o{ GRIEVANCE_ENDORSEMENT : endorsed_by
  GRIEVANCE ||--o{ ATTACHMENT : evidence
  USER ||--o{ GRIEVANCE : raises
  INCIDENT ||--o{ INCIDENT_EVENT : timeline
  INCIDENT ||--o{ ATTACHMENT : evidence
  USER ||--o{ INCIDENT : reports
  WEATHER_BULLETIN }o--|| GEO_UNIT : covers
  COMMODITY ||--o{ PRICE_OBSERVATION : priced_as
  MARKET ||--o{ PRICE_OBSERVATION : recorded_at
  MARKET }o--|| GEO_UNIT : located_in
  USER ||--o{ AUDIT_LOG : acts
  USER ||--o{ MODERATION_ITEM : reported_or_assigned
```

### 8.2 Key Entities (R1 Fields, Abbreviated)

| Entity | Key fields | Notes |
|---|---|---|
| USER | id, phone_hash, phone_enc, status, language, created_at, deleted_at | phone_enc via KMS-managed key; phone_hash keyed HMAC for lookup |
| FARMER_PROFILE | user_id, name, village_geo_id, category, farming_type, land_band, water_source, verification_flags, visibility_json | Coarse location by default; precise geometry optional table |
| GEO_UNIT | id, level (state/district/taluk/block/panchayat/village), lgd_code (unique), name_en, name_ta, parent_id, enabled_for_pilot | Taluk and block are siblings under district, not parent-child |
| CONSENT | id, user_id, purpose, version, granted, granted_at, withdrawn_at | Append-only; latest row per purpose wins |
| ORGANIZATION | id, type, name_en, name_ta, district_geo_id, verification_status, evidence_attachment_id | Verification by district coordinator |
| COMMUNITY | id, org_id nullable, type, visibility, title_en, title_ta, state_scope | Tag taxonomy in lookup table |
| MESSAGE | id, conversation_id, sender_id, type, body, body_original_lang, client_msg_id (idempotency), created_at | Partition by month. Index (conversation_id, created_at) |
| SCHEME | id, code, status, current_version_id | Status changes are events |
| SCHEME_VERSION | id, scheme_id, version_no, benefits, contribution, deadline, official_url, source_document_id, verified_by, verified_on, effective_from, effective_to | Immutable after publish |
| ELIGIBILITY_RULE | id, scheme_version_id, field, operator, value, group_logic, rule_type (required/exclusion/preference) | Rule versioned with scheme |
| SOURCE_DOCUMENT | id, type (GO, circular, portal page, API), url, hash, fetched_at, issuing_dept | Hash detects silent changes |
| GRIEVANCE | id, user_id, category, status, geo_unit_id, responsible_authority_id, demand_or_entitlement, public_visibility | Status derived from events |
| GRIEVANCE_EVENT | id, grievance_id, type, actor_id, ref_no, office_id, occurred_at, evidence_id | Append-only; source of truth for timeline |
| INCIDENT | id, user_id, type, geo_unit_id, geo_point (nullable, consent), crop_or_animal, affected_qty, est_loss_amount, status | Loss is farmer-estimated; never shown as compensation |
| WEATHER_BULLETIN | id, geo_unit_id (block), issuer (DAMU/TNAU/IMD), issued_at, valid_from, valid_to, content_ta, content_en, raw_source_id | Immutable per issue |
| PRICE_OBSERVATION | id, market_id, commodity_id, variety, grade, min, modal, max, unit, arrival_date, source_run_id | Upsert on natural key |
| AUDIT_LOG | id, actor_id, action, entity_type, entity_id, scope, before_json, after_json, reason, ip_hash, created_at | Append-only; no UPDATE or DELETE grants |
| MODERATION_ITEM | id, type, target_ref, status, assignee_id, sla_due_at, outcome | SLA-driven queue |

### 8.3 Data Design Rules

1. **Append-only** for timelines (grievance, incident), consent, audit, scheme versions, price observations.
2. **Soft delete** for user content; **erasure job** pseudonymises personal fields and removes from search and cache within SLA, retaining legal minimum.
3. **State-scoped keys.** All geo and scheme data carry `state_id` or scope. Pan-India expansion adds rows, not schema.
4. **Tamil search.** Postgres default config has no Tamil stemmer [Likely]. Use `simple` FTS configuration + `pg_trgm` + `unaccent`. Evaluate Tamil-specific tokenisation before R4.
5. **Phone numbers** never in logs, never in search index, never in API responses except to the owner or accepted connection.
6. **Partitioning.** MESSAGE partitioned by month from R1. PRICE_OBSERVATION partitioned by year.

---

## 9. API and Integration Requirements

### 9.1 API Conventions

| Item | Standard |
|---|---|
| Style | REST, JSON, `/api/v1/...`; WebSocket at `/ws/v1/chat` |
| Contract | OpenAPI 3.1 generated from FastAPI; TypeScript client generated in CI; contract diff check blocks breaking change |
| Errors | RFC 9457 problem+json with `code`, `message_en`, `message_ta` |
| Idempotency | `Idempotency-Key` header required on POST for messages, reports, grievances, endorsements |
| Pagination | Cursor-based for feeds and messages |
| Rate limits | Per IP and per user; OTP: 3 per number per 10 min, 10 per day; chat: 30 msg per min per user |
| Versioning | Additive changes in v1; breaking change requires v2 and 6-month deprecation |

### 9.2 Key Endpoints (R1)

| Group | Examples |
|---|---|
| Auth | `POST /auth/otp/request`, `POST /auth/otp/verify`, `POST /auth/refresh`, `POST /auth/logout-all` |
| Profile | `GET/PUT /me/profile`, `POST /me/consents`, `POST /me/export`, `DELETE /me` |
| Geo | `GET /geo/units?level=&parent=` |
| Directory | `GET /directory/search`, `POST /connections`, `PATCH /connections/{id}` |
| Community | `POST /communities`, `POST /communities/{id}/join-requests`, `POST /communities/{id}/posts` |
| Chat | `GET /conversations`, `GET /conversations/{id}/messages`, WS `message.send`, `message.ack` |
| Feed | `GET /feed?tab=local|following|official&cursor=` |
| Schemes | `GET /schemes?status=`, `GET /schemes/{id}`, `POST /me/scheme-matches` (rules run server-side), `POST /admin/schemes/{id}/versions`, `POST /admin/schemes/versions/{id}/verify` |
| Weather | `GET /weather/blocks/{geo_id}/current` |
| Prices | `GET /prices?commodity=&market=&from=&to=` |
| Grievances | `POST /grievances`, `POST /grievances/{id}/endorse`, `GET /grievances/{id}/timeline`, `POST /admin/grievances/{id}/events` |
| Incidents | `POST /incidents`, `GET /incidents/{id}`, `POST /incidents/{id}/events` |
| Livestock | `GET/POST /me/livestock`, `POST /livestock/mortality-reports`, `GET /vets` |
| Help | `POST /help-posts`, `POST /help-posts/{id}/respond` |
| Admin | `GET /admin/moderation`, `POST /admin/broadcasts`, `GET /admin/audit` |

### 9.3 Integrations

| # | Source | Data | Method | Frequency | Risk and mitigation |
|---|---|---|---|---|---|
| I1 | AGMARKNET via data.gov.in | Daily commodity prices | REST API (API key) | 2x daily | Key registration [Verify]; rate limits; cache |
| I2 | e-NAM | Market data, trade info | Public pages or partner API | Daily | Terms of use [Verify]; use only where permitted |
| I3 | TNAU / DAMU (Gramin Krishi Mausam Seva) | Block agromet bulletins | Method TBD: API, scheduled fetch, or partner-uploaded file | Per bulletin | Access method unknown [Guessing]. Manual upload fallback with audit |
| I4 | IMD | District forecast and warnings | Public or partner feed | Per issue | Confirm usage terms; prefer district and block via TNAU |
| I5 | TN Agrisnet | Schemes, announcements | Human curation + change detection on pages and GOs | Daily check | Scraping terms [Verify]; hash-based change alerts |
| I6 | Central scheme portals (PM-KISAN, PMFBY, PMKSY, DAHD, myScheme) | Scheme details | Human curation; myScheme as reference | Weekly + on announcement | No automated eligibility decisions from third-party data |
| I7 | Bhashini (MeitY) | Translation, ASR, TTS (Tamil) | REST SDK | Real-time | Access and quota [Verify]; evaluate quality on agri corpus |
| I8 | SMS aggregator (DLT-registered) | OTP, critical alerts | REST | Real-time | DLT templates pre-registered; cost per OTP tracked |
| I9 | Push (FCM, Web Push) | Notifications | Standard | Real-time | Opt-in; quiet hours |
| I10 | LGD directory | Geo master | Export or API [Verify] | Quarterly | Change log; admin approval |
| I11 | Object storage (S3-compatible) | Media, documents | Presigned URLs | Real-time | Virus scan before serve |
| I12 | Telephony (masked call) | Masked calls | Provider API | R2 | Cost and consent |
| I13 | Email | Admin reports, password reset (if used) | SMTP | Scheduled | No farmer marketing |

### 9.4 Data Ingestion Pipeline (Scheme and Official Content)

1. **Collect:** API pulls, scheduled page fetch, document upload (GO PDFs).
2. **Extract:** HTML parse, PDF text, OCR only where needed.
3. **Normalise:** crop names, district and block (LGD), units, categories, dates.
4. **Verify:** source hash, effective dates, duplicate detection, human approval.
5. **Store:** Postgres, versioned; source documents in object storage.
6. **Distribute:** feed, alerts, matcher, search. Publish only after step 4 passes.

Each step writes an `IngestRun` record: source, started_at, status, row counts, errors.

---

## 10. KPIs and Admin Dashboards

### 10.1 Farmer Dashboard ("My Farm Home")

Shows **actionable items**, not charts: today's weather advisory for my block, schemes with deadline in 14 days, unread messages, open grievances or incidents with next action, nearby buyer or help requests (R3). Max 5 cards on first screen.

### 10.2 Admin KPI Set (Per Role)

| Scope | KPIs |
|---|---|
| Platform | DAU, WAU, MAU, 30/90/180-day retention, onboarding funnel, moderation SLA, OTP delivery success, job failure count |
| State | Verified farmers, active blocks, scheme records (verified, stale), grievance funnel, incident totals |
| District | Verified farmers by block, open grievances by category and age, incident heatmap (aggregated), org verifications pending |
| Block | Members by village, verification queue, group activity, urgent requests |
| Scheme | Records by status, stale records, publish queue age, alert open rate |

Illustrative dashboards in the reference doc are **demonstration data**. Do not ship placeholder numbers.

---

## 11. AI Layer

### 11.1 Agent Scope by Release

| Agent | Release | Approach | Note |
|---|---|---|---|
| Translation | R1 | Bhashini or evaluated alternative | Original always kept |
| Scheme matcher | R1 | **Rules engine, not LLM** | Explanation from rule trace |
| Government monitor | R1 | Change detection + human approval | Output is a draft, not a publication |
| News verification | R1 | Source allowlist + date check + human queue | Flags only |
| Weather explainer | R1 | Templates reviewed by agronomy expert | No free-generated weather advice |
| Grievance categoriser | R2 | Classifier suggests category; user confirms | Human confirm |
| Petition assistant | R2 | Template fill; LLM only for language polish with glossary | Must cite evidence fields |
| Damage pre-check | R2 | Rules (threshold, norms) | Not image-based |
| Tamil voice assistant | R4 | RAG over verified corpus (pgvector) | Refuses out-of-corpus questions |
| Crop disease screening | R4+ | Image model with expert referral | Only after expert partnership and validation |
| Livestock assistant | R4 | Info and vet referral | No diagnosis |
| Price intelligence | R3 | Statistical summary of ingested data | Not a price forecast |

Deferred or not built in R1: Farmer matching agent, marketplace matching agent, crop planning agent, research agent. Build only after usage data shows need.

### 11.2 Guardrails (Mandatory)

| Risk | Control |
|---|---|
| Wrong scheme info | Verified source, human approval, effective-date check |
| Wrong subsidy amount | Versioned rule, effective date validation |
| Wrong crop disease ID | Confidence threshold, expert referral |
| Dangerous pesticide advice | Approved guidance only; no dosage generation |
| Veterinary diagnosis | Hard refusal + vet referral |
| False compensation estimate | Rule-based calc; label "not approved amount" |
| Translation error | Original shown alongside |
| Fraudulent news | Source allowlist, date check, flag |
| PII leakage to LLM | PII stripped before prompt; no personal records in prompt context |
| Defamatory content | Moderation, report path, no naming officials without source |

### 11.3 RAG Pipeline (R4)

- Corpus: verified schemes, GOs, DAMU bulletins, ICAR/TNAU advisory, FAQ. No user posts in corpus.
- Chunking by section with metadata (source, version, effective date, language).
- Embeddings: multilingual model; **evaluate Tamil retrieval on a gold set of 200 questions before launch** [Guessing on model fit].
- Retrieval filtered by state, district, and effective date.
- Answer must cite source IDs; if no citation, system returns "not found, contact office".
- LLM behind adapter (provider swappable). Log prompts and outputs with PII redaction for eval.

---

## 12. Architecture

### 12.1 Logical Architecture

```
[Angular 19+ PWA (web) ──► Capacitor shell (R4)]
          │ HTTPS / WSS
          ▼
[API Gateway / Ingress: TLS, WAF rules, rate limit]
          │
          ▼
[FastAPI modular monolith]
  ├─ identity   ├─ consent   ├─ geo       ├─ directory
  ├─ orgs       ├─ community ├─ messaging ├─ feed
  ├─ schemes    ├─ weather   ├─ prices    ├─ grievance
  ├─ incidents  ├─ livestock ├─ help      ├─ notify
  ├─ admin      ├─ moderation├─ audit     └─ knowledge
          │
          ├── Redis (sessions, rate limit, WS pub/sub, cache)
          ├── Postgres 16 + PostGIS + pg_trgm (+ pgvector R4)
          ├── Object storage (S3-compatible, presigned URLs)
          └── Celery workers + beat (ingest, notify, erasure, SLA jobs)
                    │
                    └── External: data.gov.in, TNAU/DAMU, IMD, Bhashini, SMS aggregator, FCM
```

Why modular monolith: one deploy, one DB, clear module boundaries. Extract a service only when a module has a measured scaling or team-boundary reason (candidates: messaging, notifications).

### 12.2 Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Web | Angular 19+ standalone, signals, lazy routes, Angular Service Worker | No NgModules |
| UI | Angular Material (customised theme) + Tailwind utilities | Large targets, Tamil-safe typography |
| Admin tables | AG Grid (community features likely sufficient for R1) [Verify licence] | Virtualised grids for moderation and grievance |
| Charts | ECharts or AG Charts for admin | Simple charts only |
| i18n | Transloco (runtime EN/TA switch) | Keys in JSON, CI check for missing keys |
| State | Signals + services; NgRx only if needed | Avoid premature store |
| Offline | Service worker cache strategies, IndexedDB (Dexie) for queue and drafts | |
| API | FastAPI, Pydantic v2 | |
| ORM | SQLAlchemy 2.x async, Alembic migrations | |
| DB | PostgreSQL 16, PostGIS, pg_trgm, unaccent | pgvector R4 |
| Cache and realtime | Redis (cache, pub/sub, rate limits) | |
| Jobs | Celery + Redis broker, Celery beat | Dramatiq acceptable alternative |
| Auth | PyJWT, Argon2 (admin password if used), TOTP (pyotp) | Refresh token rotation with reuse detection |
| Files | Presigned upload; ClamAV scan worker; image compression client-side | |
| Testing | Pytest, testcontainers (Postgres+PostGIS); Vitest; Playwright (EN and TA); axe-core; k6 | |
| Quality | Ruff, mypy (strict on domain), ESLint, Prettier, Angular strict templates | |
| Security scans | Semgrep, pip-audit, npm audit, Gitleaks, Trivy for images | In CI |
| Container | Docker; docker-compose for local | |
| CI/CD | GitHub Actions; trunk-based; preview env per PR | |
| IaC | Terraform | Cloud region in India [Verify residency requirements] |
| Observability | OpenTelemetry, Prometheus, Grafana, Loki or cloud logs, Sentry (FE and BE) | |
| Mobile (R4) | Capacitor, FCM | |

### 12.3 Realtime Chat Design

- Client opens WS with short-lived ticket (60 s) obtained over HTTPS, not the access token in query string.
- Server publishes to Redis channel per conversation; each API instance subscribes to channels for its connected users.
- Message write first to Postgres, then fan-out; client acknowledges with `client_msg_id`. Retries use same id (idempotent).
- Reconnect: client sends last-seen message cursor; server backfills.
- Groups cap at 500 in R1; beyond that, use announcement channels or sharded groups.
- Heartbeats every 25 s; server closes idle sockets at 60 s.

### 12.4 Eligibility Engine Design

- Input: profile snapshot (versioned), scheme version ID, date.
- Evaluate: required rules (AND/OR groups), exclusions, preferences (score only).
- Output: status, reasons[], missing_fields[], rule_version, scheme_version_id, evaluated_at.
- Store result snapshot for audit when user saves or shares. Recompute on profile change.
- Unit tests per scheme version with golden-file fixtures. A scheme version cannot publish without a passing fixture set.

### 12.5 Deployment Topology

| Env | Purpose | Notes |
|---|---|---|
| Local | Docker compose with Postgres, Redis, MinIO, mock SMS | Seed data (synthetic farmers) |
| Preview | Per-PR ephemeral | Synthetic data only |
| Staging | Pilot rehearsal | Anonymised or synthetic. No real PII |
| Pilot prod | Dharmapuri and Krishnagiri | Real data under MoU |
| Scale prod | Later | Read replicas, multi-AZ |

Kubernetes not required for R1. Revisit at R3 if worker count or WS connections exceed single-host capacity (reference agrees).

---

## 13. Observability and Operations

| Area | Requirement |
|---|---|
| Traces | OTel spans across API, workers, DB, external APIs |
| Metrics | Request rate, latency, error rate; WS connections; queue depth; OTP success; ingest success; SLA queue age |
| Logs | JSON; PII redacted; request ID propagated; log retention 90 days |
| Alerts | Ingest failure > 2 runs; OTP delivery < 90% in 15 min; chat p95 > 2 s; scheme stale count > threshold; error rate > 2% |
| Runbooks | Price feed failure; weather bulletin stale; SMS provider outage; scheme wrong-publish rollback; grievance SLA breach |
| On-call | Business hours R1 pilot; extended hours during monsoon and calamity season |
| Content health | Dashboard: scheme records past verify-by date, sources changed, price freshness per market |
| Incident response | Severity matrix; postmortem blameless; notify DPO if personal data breach |

---

## 14. Testing and Quality Gates

| Level | Scope | Gate |
|---|---|---|
| Unit | Domain logic, eligibility rules, state machines (grievance, incident, scheme) | ≥ 85% coverage on domain modules |
| Integration | API against Postgres+PostGIS (testcontainers), Redis, storage | All R1 endpoints |
| Contract | OpenAPI diff, generated client compiles | No breaking change without version bump |
| Scheme fixtures | Golden tests per scheme version | 100% pass before publish |
| E2E | Playwright: OTP login, directory search, chat, scheme check, grievance raise (EN and TA) | Smoke in every PR; full nightly |
| Accessibility | axe-core per route; manual screen reader check per release | Zero critical violations |
| Performance | k6: directory search, WS fan-out, feed read at target load | Targets in §7 met |
| Security | SAST, dependency scan, secrets scan, DAST before pilot, third-party pen test before pilot | No critical or high open |
| Usability | Test with 10–15 farmers (Tamil) per release, including older users | Task success ≥ 80% on core flows |
| Data quality | Ingest reconciliation: row counts, null rates, outlier checks | Alert on breach |
| Content | Tamil translation review by native reviewer; agronomy text by expert | Sign-off recorded |

---

## 15. Security Requirements

| Area | Requirement |
|---|---|
| Authentication | OTP with rate limits; refresh rotation; device list; MFA for admins |
| Authorisation | RBAC plus scope; row-level checks; deny by default |
| Data at rest | Postgres and object storage encrypted; PII fields encrypted with KMS keys |
| Data in transit | TLS 1.2+; HSTS; secure cookies if used |
| Secrets | Cloud secret manager; no secrets in repo; rotation schedule |
| Input | Server-side validation (Pydantic); output encoding; CSP strict; file type sniffing |
| Uploads | Size limits; type allowlist; ClamAV; EXIF strip for public views; no executable content |
| Abuse | Rate limits; spam detection on posts and messages; report flow; fake account heuristics |
| Admin | Two-person rule for high-risk actions; break-glass access with logging and alert |
| Logging | No PII in logs; audit log append-only; tamper-evident (hash chain R2) |
| Vulnerability mgmt | Patch SLA: critical 7 days, high 30 days |
| Backup and DR | Tested restore monthly; cross-zone backups |
| Third parties | DPA-equivalent contracts; sub-processor list published |

---

## 16. Legal, Privacy and Governance

**Note:** This section lists obligations to verify with counsel. It is not legal advice.

| Area | Requirement | Verify with counsel |
|---|---|---|
| DPDP Act 2023 | Notice, consent, purpose limitation, data principal rights, grievance officer, breach notification | Commencement dates and rules (DPDP Rules notified 2025) [Verify] |
| Significant data fiduciary | Assess whether applicable at scale | [Verify] |
| IT Act 2000 and IT (Intermediary Guidelines) Rules 2021 | Intermediary obligations for user content: grievance officer, takedown timelines, reporting | Applicability and timelines [Verify] |
| Aadhaar | Do not store Aadhaar number; limit to what is authorised | [Verify] |
| TRAI DLT | Pre-registered SMS templates and sender IDs for all transactional and promotional SMS | Process and timelines [Verify] |
| Data localisation | Hosting in India preferred; confirm any sector rules | [Verify] |
| Agricultural inputs | Platform does not sell regulated inputs in R1–R2; R3 listings require licence fields | Licence types per input [Verify] |
| Livestock trade | State rules on animal transport and sale; animal welfare | [Verify] |
| Food products | Licensing for produce and processed foods (R3) | [Verify] |
| Consumer protection | Disclosures, complaints, dispute route (R3) | [Verify] |
| Political neutrality | No party branding; no forced membership; no political profiling | Internal policy |
| Content policy | Public civic code; moderation rules; appeals | Internal policy, legal review |
| Scheme info disclaimer | Not a government portal; not approval; verify with office | Legal wording |
| Official accounts | Authorised by department; no implied affiliation | Legal wording |
| Retention | Chat, incident, grievance, audit retention periods | Legal schedule |
| Governance | Grievance officer, DPO role, data processing register, DPIA before pilot | Appoint |

### 16.1 Pre-Pilot Legal Checklist

- [ ] Partner MoU signed (data roles, moderation responsibilities, withdrawal process).
- [ ] Privacy notice (Tamil and English) approved.
- [ ] Consent flows reviewed.
- [ ] Grievance officer named with contact published.
- [ ] Content policy and takedown process published.
- [ ] DPIA completed; risks accepted by owner.
- [ ] Terms of use with clear "not government service" language.
- [ ] Sub-processor list and contracts.

---

## 17. Risks and Mitigations

| # | Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|---|
| R-01 | Cold start: empty directory | High | High | Launch by block; partner onboarding; assisted registration camps | Product |
| R-02 | Low digital literacy | High | High | Voice, icons, assisted onboarding, Tamil UI | Design |
| R-03 | Poor connectivity | High | Medium | Offline-first, low-data mode, queues | Eng |
| R-04 | Misinformation in groups | High | High | Official labels, verified badges, moderation SLA, fact-check prompts | Ops |
| R-05 | Scheme data stale or wrong | Medium | Very high | Two-step publish, source hashing, stale detection, fixtures | Content |
| R-06 | Price data trusted as "your price" | Medium | High | Source and date, label, no "your price" | Product |
| R-07 | Community captured by political actors | High | High | Neutral templates, moderation, civic code, legal review | Legal |
| R-08 | Moderator churn | High | High | Stipend via partner; training; performance dashboard | Partner |
| R-09 | FPO sees app as competitor | Medium | High | Position as FPO-enabling; FPO-first commerce | Partnerships |
| R-10 | Phone number misuse (spam, loan agents) | High | High | Private by default; masked calls (R2); reporting | Eng |
| R-11 | Data breach | Low–Medium | Very high | Security controls §15; pen test; breach playbook | Security |
| R-12 | Government data access not granted | Medium | High | Manual upload path; partner data; early requests | Partnerships |
| R-13 | OTP cost and fraud | Medium | Medium | Rate limits, device checks, cost monitoring | Eng |
| R-14 | Wrong eligibility harms farmer | Medium | Very high | Rules engine, disclaimers, human verification, "verify with office" | Product |
| R-15 | Scope creep to marketplace early | High | High | Phase gates; BRD change control | Owner |
| R-16 | Wildlife or sensitive location exposure | Low | High | Coarse geo, no precise maps publicly | Eng |
| R-17 | Tamil rendering issues on older Android | Medium | Medium | Device testing; font subset; fallback | Eng |
| R-18 | Team bandwidth | High | High | Phase-gated scope; AI-assisted build with review discipline | Owner |

---

## 18. Release Acceptance Criteria (R1 Go-Live)

| # | Criterion | Evidence |
|---|---|---|
| G1 | All R1 FRs marked "Done" with AC met | Test report, traceability matrix |
| G2 | Zero critical or high open security findings | Pen test report |
| G3 | Accessibility: zero critical axe violations; manual SR check passed | Report |
| G4 | 100% of published scheme records have source URL, verified_on, verifier | DB query and report |
| G5 | Price cards show source and date on 100% of views | UI test |
| G6 | Consent and privacy notice live in Tamil and English | Screenshots |
| G7 | DPIA signed; grievance officer named | Document |
| G8 | Backup restore test passed in last 30 days | Runbook log |
| G9 | Usability: core flows ≥ 80% task success with 10+ farmers | Study report |
| G10 | Moderator training completed for all pilot blocks | Attendance record |
| G11 | Load test passes targets (§7) | k6 report |
| G12 | Runbooks published for top 5 incidents | Wiki |

---

## 19. Open Decisions for Owner

| # | Question | Default if no answer |
|---|---|---|
| OD-1 | Legal entity and ownership: nonprofit, FPO-linked, or commercial? | Assume commercial pilot under partner MoU; revisit |
| OD-2 | Pilot partner: which FPO, KVK, or cooperative in Dharmapuri and Krishnagiri? | Need at least one before R1 build starts |
| OD-3 | Government partnership level: MoU with TN Agriculture Department or independent? | Independent with public information; no government affiliation implied |
| OD-4 | Access route for DAMU bulletins: API, file, or partner? | Manual upload by partner until agreed |
| OD-5 | Access to AGMARKNET via data.gov.in (key) and e-NAM data terms | Apply now; use cached sample until granted |
| OD-6 | Bhashini access and quota | Evaluate; fall back to commercial Tamil ASR and translation |
| OD-7 | Cloud provider and India region | AWS, Azure, or GCP India region, choose by team familiarity |
| OD-8 | LLM provider for R4 (commercial vs open-weight self-hosted) | Behind adapter; decide at R4 |
| OD-9 | Brand name: Uzhavar Uravu or other | Use Uzhavar Uravu as working name; trademark search required |
| OD-10 | Retention periods for chat and incidents | Default 24 months chat, 7 years grievance record (legal to confirm) |
| OD-11 | Is e-Sevai CAN integration feasible, or manual self-declaration only? | Self-declaration with block verification |
| OD-12 | WhatsApp channel in R3 or later | Later; policy review first |
| OD-13 | Monetisation in R3+ (commission, subscriptions, CSR) | No charge to farmers. Decide with partner |

---

## 20. Glossary

| Term | Meaning |
|---|---|
| AGMARKNET | Agricultural marketing info network (prices) |
| CAN | Citizen Access Number (e-Sevai) [Verify] |
| CSC | Common Service Centre |
| DAMU | District AgroMet Unit |
| DLT | Distributed Ledger Technology; TRAI SMS template registry |
| DBT | Direct Benefit Transfer |
| e-NAM | National Agriculture Market (electronic trading) |
| FPO / FPC | Farmer Producer Organisation / Company |
| GO | Government Order |
| KVK | Krishi Vigyan Kendra |
| LGD | Local Government Directory (geo codes) |
| MIS-PSRF | Market Intervention Scheme, Price Stabilisation Revolving Fund |
| MSP | Minimum Support Price (notified) |
| PMFBY | Pradhan Mantri Fasal Bima Yojana |
| SDRF | State Disaster Response Fund |
| TNAU | Tamil Nadu Agricultural University |

---

# Part B: Antigravity IDE Build Kit

Antigravity-specific feature names and file conventions change. Items marked **[Verify]** must be checked in the current Antigravity docs before you rely on them.

## B1. Repository Layout (Monorepo)

```
uzhavar-uravu/
├── apps/
│   ├── web/                      # Angular 19+ standalone PWA
│   │   └── src/app/
│   │       ├── core/             # auth, http, i18n, offline, guards
│   │       ├── shared/           # ui kit, pipes, directives
│   │       └── features/         # lazy: directory, communities, chat, feed,
│   │                             #       schemes, weather, prices, grievances,
│   │                             #       incidents, livestock, help, admin
│   ├── api/                      # FastAPI modular monolith
│   │   └── app/
│   │       ├── main.py
│   │       ├── core/             # config, db, security, errors, telemetry
│   │       └── modules/          # identity, consent, geo, directory, orgs,
│   │                             #   community, messaging, feed, schemes,
│   │                             #   weather, prices, grievance, incidents,
│   │                             #   livestock, help, notify, moderation,
│   │                             #   admin, audit, knowledge
│   │           └── <module>/     # router.py, service.py, repo.py,
│   │                             # models.py, schemas.py, policies.py, tests/
│   ├── workers/                  # Celery tasks: ingest, notify, erasure, sla
│   └── ingest/                   # source adapters + normalisers
├── packages/
│   ├── api-client/               # generated TS client from OpenAPI
│   └── i18n/                     # shared ta/en keys (JSON)
├── data/
│   ├── seed/                     # synthetic users, geo sample
│   └── schemes/                  # YAML scheme records + fixtures (versioned)
├── infra/
│   ├── docker/                   # compose, Dockerfiles
│   └── terraform/
├── docs/
│   ├── brd/                      # this document
│   ├── adr/                      # ADR-0001 ...
│   ├── runbooks/
│   └── api/
├── .github/workflows/
├── AGENTS.md                     # agent rules (see B2) [Verify filename for Antigravity]
└── README.md
```

## B2. Agent Rules File (Paste Into Antigravity Rules Location)

```markdown
# TN-IFN Engineering Rules

## Stack (do not change without ADR)
- Frontend: Angular 19+ standalone components, signals, lazy routes. No NgModules.
- Backend: FastAPI, Pydantic v2, SQLAlchemy 2.x async, Alembic. Python 3.12.
- DB: PostgreSQL 16 + PostGIS + pg_trgm + unaccent. Redis. S3-compatible storage.
- Jobs: Celery + beat. Realtime: FastAPI WebSocket + Redis pub/sub.
- i18n: Transloco. Every user-facing string in ta and en. Missing key fails CI.

## Hard rules
1. Never store Aadhaar numbers. Never log phone numbers, OTPs, or tokens.
2. Eligibility is rules-only. No LLM decides eligibility.
3. Every scheme record needs source_url, source_document_id, verified_on, verifier. Publish blocked otherwise.
4. Public-facing government-style content must carry "not an official government service" label.
5. Timelines (grievance, incident, scheme status) are append-only events.
6. Every privileged action writes an audit_log row. Include scope and reason.
7. Scope checks in service layer and DB queries. Deny by default.
8. Phone numbers are never returned in API responses except to owner or accepted connection.
9. No payment code in R1–R3. No direct government API submission.
10. Precise location only with explicit consent. Wildlife areas coarse-grained only.

## Conventions
- Module boundaries: modules do not import each other's repo layer. Use service interfaces.
- Each module has tests/ with unit and integration tests.
- Every endpoint: Pydantic request and response models, idempotency key on POST writes.
- Errors: RFC 9457 problem+json with message_en and message_ta.
- Migrations: one per PR, reversible, tested against empty and seeded DB.

## Workflow
- Before coding: produce a short plan (files, endpoints, tables, tests). Wait for approval on R1+ modules.
- Keep PRs to one module or one vertical slice.
- Run tests and lint before reporting done. Never claim tests passed unless executed.
- Update docs/brd traceability (FR IDs) and add ADR for any deviation.
- Report: changed files, what and why, test results, risks, next step.
- Do not invent government data, scheme amounts, or dates. Use fixtures marked SYNTHETIC.

## Tamil and English
- Tamil text in code and fixtures must be reviewed; mark unreviewed strings with TODO-TA-REVIEW.
- Never auto-translate scheme or legal text into production without human review.
```

## B3. Build Sequence (Feed Antigravity One Prompt at a Time)

| Step | Prompt | Output | Done when |
|---|---|---|---|
| S0 | Scaffold monorepo, Docker compose, CI skeleton, lint, empty modules | Running hello-world web and API, CI green | `docker compose up` works; CI passes |
| S1 | Identity + consent + geo | OTP login, profile, consent, LGD geo import (synthetic) | Auth E2E passes; consent versioned |
| S2 | Directory + connections | Search, profile visibility, connection flow | Search p95 target on synthetic 100k |
| S3 | Orgs + communities + feed | Membership, community posts, feed tabs, official labels | Permission tests pass |
| S4 | Messaging | WS chat, voice note, offline queue, idempotency | Duplicate-free under forced disconnect |
| S5 | Schemes | Registry, two-step publish, matcher, checklist PDF | Golden fixtures 100% |
| S6 | Weather + prices + notifications | Ingest adapters (mocked), display, alerts, DLT template stub | Ingest runs logged; stale banner works |
| S7 | Grievance (R1 basic) + admin + audit | Raise, verify queue, petition PDF, audit | SLA and audit tests pass |
| S8 | Hardening | a11y, perf, security scans, runbooks | Gates G1–G12 in §18 |

## B4. Prompt Templates (Use Per Step)

### S0: Scaffold

```
ROLE: Senior full-stack engineer, Angular and FastAPI.
CONTEXT: Read AGENTS.md and BRD §12 (architecture), §B1 (layout).
TASK:
1. Create monorepo per B1. Angular standalone app with lazy routes for each feature folder (empty pages).
2. FastAPI app with module folders (empty routers), health endpoint, problem+json error handler, OTel setup stub.
3. docker-compose: postgres:16 with postgis, redis, minio, api, web.
4. Alembic initial migration (empty). pytest + testcontainers config.
5. GitHub Actions: lint, typecheck, unit tests, build for web and api.
CONSTRAINTS: No business logic yet. Pin versions. No secrets in repo.
OUTPUT: Plan first (files, versions). After approval, implement. Report changed files, test results, risks.
DONE WHEN: docker compose up healthy; CI green; both apps render placeholder with Tamil and English toggle.
```

### S1: Identity, Consent, Geo

```
ROLE: Senior backend engineer with security focus.
CONTEXT: BRD §5 M01 (AUTH-01..08), M02 (CON-01..05), M03 (GEO-01..04); §8.2 entities; §9.2 endpoints; §15 security.
TASK:
1. OTP request/verify with rate limits (AUTH-01), keyed phone hash + encrypted phone (never plaintext in logs).
2. JWT access (15 min) and refresh rotation with reuse detection and device list (AUTH-06).
3. Profile CRUD; language preference (AUTH-02).
4. Consent model: purposes, versions, append-only (CON-01, CON-05). Consent endpoints.
5. Geo tables per §8.2 with LGD codes; idempotent importer from a SYNTHETIC CSV. Enabled-block flag (GEO-03).
6. Assisted onboarding draft profile with 30-day expiry (AUTH-04).
7. Admin TOTP enrolment and enforcement for staff roles (AUTH-05).
CONSTRAINTS: No Aadhaar fields. Taluk and block are separate tables. OTP provider behind adapter with mock for dev.
TESTS: Unit (rate limit, expiry, rotation reuse), integration (testcontainers), contract (OpenAPI diff).
OUTPUT: Plan → approval → implementation → test results → traceability table (FR ID → test name).
DONE WHEN: All listed AC in §5 M01–M03 pass.
```

### S2: Directory

```
ROLE: Senior backend and frontend engineer.
CONTEXT: BRD §5 M04 (DIR-01..08); §8.2 FARMER_PROFILE; §12.2 PostGIS; §7 performance.
TASK:
1. Profile fields per DIR-01 with visibility per field (CON-02).
2. Search API with filters per DIR-02. Indexes on geo_unit, crop, livestock summary, organisation. Keyset pagination.
3. Connection model and state machine (request, accept, decline, block).
4. Phone never returned unless accepted connection (DIR-04). Test with negative cases.
5. Verification badges (DIR-06). Report and block (DIR-07).
6. Angular: search screen with Tamil labels, large filter chips, empty-state with "show popular in district".
CONSTRAINTS: Do not expose exact coordinates in search results. Coarse village only.
TESTS: Access control tests (other user, blocked user, admin scope). Search perf test with 100k synthetic profiles (k6 or pytest-benchmark).
DONE WHEN: DIR-01..08 AC pass; search p95 < 500 ms on synthetic 100k.
```

### S3–S7: Use Same Structure

For each, copy the S1 template and replace: CONTEXT (BRD section and FR IDs), TASK (numbered FR list), CONSTRAINTS (from §15, §16 and rules), TESTS (access tests, state machine tests, fixtures), DONE WHEN (AC IDs).

Specific constraints to add:

- **S5 Schemes:** scheme versions immutable; publish blocked without source_url, verified_on, verifier; editor ≠ verifier; golden fixtures per version.
- **S6 Weather and prices:** ingest adapters with recorded fixtures (no live calls in CI); IngestRun records; stale banner; price cards always show source and date.
- **S7 Grievance:** timeline events append-only; petition PDF bilingual with "community representation, not an official application" footer; demand/entitlement label mandatory.

## B5. Working With Antigravity Agents

- **Plan artifacts first.** Ask for an implementation plan and review it before code. Reject plans that touch more than one module.
- **Small vertical slices.** One FR group per run. Smaller diffs are easier to review and roll back.
- **Browser verification [Verify].** If your Antigravity build supports browser agents, use them for Tamil and English UI smoke checks and screenshot comparison. Do not treat screenshots as a substitute for automated a11y tests.
- **Terminal permissions [Verify].** Restrict auto-execution of destructive commands (DB drops, migrations on shared env). Run migrations only against local or preview DBs.
- **Secrets.** Never paste production credentials into agent context. Use env files excluded from git and mock providers in dev.
- **Context hygiene.** Start a fresh agent session per step. Carry state via docs/adr and docs/brd traceability, not chat memory.
- **Review gate.** Human reviews every PR touching auth, consent, scheme publish, audit, or eligibility. Use CODEOWNERS.
- **Stop conditions.** If an agent proposes a dependency with unclear licence, a new external integration, or any change to §0 decisions, stop and raise an ADR.

## B6. Definition of Done (Per FR)

- [ ] Code, Pydantic schemas, migrations (if any), tests at required levels
- [ ] Access control test (who can and cannot)
- [ ] Tamil and English strings present, reviewed flag set
- [ ] Audit log entry for privileged action
- [ ] Accessibility checks pass on new screen
- [ ] Telemetry: trace span and business metric
- [ ] PII check: no phone, Aadhaar, or precise location in logs or responses where not allowed
- [ ] BRD traceability row updated
- [ ] Docs updated (ADR for deviation, runbook for ops change)

---

## Part C: Next Steps (Owner)

1. Confirm or override §0 decisions D1–D9.
2. Resolve OD-1 to OD-4 before R0 exit. These block the build.
3. Approve R1 scope in §5 (only items marked R1).
4. Start DAMU and AGMARKNET access requests, DPIA, and partner MoU in parallel with S0.
5. Recruit and train pilot block moderators before S3.
6. Run S0 in Antigravity; review plan; then proceed through B3 steps.

*This document is a planning baseline, not a commitment to government data access, partner participation, or delivery dates. Scheme details, dates, and amounts must be verified against official sources before any publication.*
