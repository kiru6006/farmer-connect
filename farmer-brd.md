# UZHAVAR URAVU | உழவர் உறவு

## Integrated Farmers Networking and Agricultural Intelligence Platform

Business Requirements Document (BRD) & Functional Requirements Specification (FRS)

| Document attribute   | Details                                                   |
| -------------------- | --------------------------------------------------------- |
| Document version     | 1.0                                                       |
| Product name         | Uzhavar Uravu                                             |
| Initial geography    | Tamil Nadu                                                |
| Future geography     | All Indian states and union territories                   |
| Initial platform     | Responsive web application and PWA                        |
| Future platform      | Android and iOS                                           |
| Primary language     | Tamil                                                     |
| Secondary language   | English                                                   |
| Business model       | Free core farmer services                                 |
| Development approach | Modular, API-first architecture                           |
| Document purpose     | Product design, engineering implementation and validation |

This specification converts the previously defined product vision into actionable requirements for product managers, business analysts, architects, developers, AI engineers, security engineers and QA teams.

# 1. Business problem statement

Farmers currently depend on fragmented communication channels, local associations, intermediaries, government websites and messaging groups to obtain agricultural information and services.

There is no single platform within the proposed operating model that connects farmer identities, community activities, product availability, collective demands, welfare opportunities and issue resolution.

| ID    | Business problem                                                    | Proposed solution                               |
| ----- | ------------------------------------------------------------------- | ----------------------------------------------- |
| BP-01 | Farmers cannot easily identify other farmers with similar interests | Searchable farmer directory                     |
| BP-02 | Farmer associations operate independently                           | Federated community network                     |
| BP-03 | Communication is fragmented across messaging groups                 | Integrated bilingual communication              |
| BP-04 | Farmers miss government scheme announcements                        | Verified scheme intelligence                    |
| BP-05 | Limited visibility of agricultural product prices                   | Market price comparison                         |
| BP-06 | Dependence on commercial intermediaries                             | Direct producer and buyer connectivity          |
| BP-07 | Crop damage compensation is difficult to track                      | Disaster and compensation case management       |
| BP-08 | Collective demands lack structured follow-up                        | Farmer rights and representation centre         |
| BP-09 | Agricultural resources remain underutilised                         | Equipment and resource sharing                  |
| BP-10 | Veterinary and animal welfare information is fragmented             | Livestock service network                       |
| BP-11 | Farmers struggle with technical and legal documents                 | Tamil-first AI assistance                       |
| BP-12 | Agricultural issues lack consolidated visibility                    | Geographic agricultural intelligence dashboards |
| BP-13 | Tenant farmers and agricultural workers may lack visibility         | Inclusive farmer registration                   |
| BP-14 | Agricultural misinformation spreads through informal channels       | Verified news and source validation             |
| BP-15 | Farmers cannot easily identify free services                        | Mutual assistance directory                     |

# 2. Product architecture by business domain

The application should be organised into 12 business domains and four supporting platform layers.

## UZHAVAR URAVU

Integrated Farmer Ecosystem

01

Farmer Directory

02

Community Network

03

Social Feed & Chat

04

Marketplace

05

Government Welfare

06

Rights & Grievances

07

Disaster & Relief

08

Water & Environment

09

Farm Management

10

Livestock Services

11

Mutual Assistance

12

Knowledge & Finance

Intelligence Layer

AI Agents · Analytics · Recommendation Engines

Integration Layer

Government · Market · Weather · Research Sources

Governance Layer

Administration · Privacy · Verification · Audit

Technology Layer

Web · Mobile · API · Database · Infrastructure

# 3. Business requirement priorities

| Priority | Meaning                                        |
| -------- | ---------------------------------------------- |
| P0       | Mandatory for the initial usable product       |
| P1       | Required for the operational platform          |
| P2       | Advanced capabilities after pilot validation   |
| P3       | National expansion and enterprise integrations |

The product should be designed for the full scope, but implemented in controlled phases. Attempting to build all modules simultaneously would create unnecessary cost, operational complexity and poor adoption.

# 4. User personas and access management

## 4.1 User types

| ID  | User role              | Primary responsibility                      |
| --- | ---------------------- | ------------------------------------------- |
| R01 | Farmer                 | Cultivation, networking and trading         |
| R02 | Tenant farmer          | Cultivation without land ownership          |
| R03 | Agricultural worker    | Employment and agricultural services        |
| R04 | Livestock farmer       | Animal husbandry                            |
| R05 | Consumer               | Purchase agricultural products              |
| R06 | Commercial buyer       | Bulk procurement                            |
| R07 | Supplier               | Sell agricultural inputs                    |
| R08 | Service provider       | Machinery, transport and technical services |
| R09 | FPO administrator      | Manage producer organisation                |
| R10 | Association leader     | Manage farmer communities                   |
| R11 | Agricultural expert    | Provide verified technical guidance         |
| R12 | Veterinarian           | Provide animal health guidance              |
| R13 | Legal volunteer        | Farmer rights assistance                    |
| R14 | Government officer     | Authorised official communication           |
| R15 | Village coordinator    | Assisted onboarding and local coordination  |
| R16 | Block administrator    | Block-level platform operations             |
| R17 | District administrator | District-level platform operations          |
| R18 | State administrator    | State-level platform administration         |
| R19 | National administrator | Multi-state administration                  |
| R20 | Super administrator    | Platform management                         |
| R21 | Content moderator      | Content verification and moderation         |
| R22 | Scheme verifier        | Government information verification         |
| R23 | Security auditor       | Security and privacy oversight              |
| R24 | Customer support       | User assistance                             |
| R25 | NGO / CSR organisation | Voluntary and institutional support         |

A single person may hold multiple approved roles. For example, a farmer may also be an association leader, machinery service provider and marketplace seller.

## 4.2 Access control matrix

| Capability                  | Farmer  | Community admin | District admin | Scheme verifier | Super admin   |
| --------------------------- | ------- | --------------- | -------------- | --------------- | ------------- |
| Manage own profile          | Yes     | Yes             | Yes            | Yes             | Yes           |
| Search farmers              | Yes     | Yes             | Scoped         | Yes             | Scoped        |
| Create posts                | Yes     | Yes             | Yes            | Yes             | Yes           |
| Create community            | Request | Yes             | Yes            | No              | Yes           |
| Moderate community          | No      | Own group       | Scoped         | No              | Yes           |
| List products               | Yes     | Own listings    | No             | No              | No            |
| Publish verified schemes    | No      | No              | No             | Yes             | Authorised    |
| Verify farmer profiles      | No      | Limited         | Scoped         | No              | Authorised    |
| View district analytics     | No      | Limited         | Yes            | No              | Yes           |
| Access private chats        | No      | No              | No             | No              | No by default |
| Manage platform permissions | No      | No              | No             | No              | Yes           |

Use RBAC combined with geographic and organisation-level access restrictions.

# 5. Module 01: Farmer registration and directory

Priority: P0 | Foundation module

## 5.1 Functional requirements

| ID        | Feature                | Functional requirement                                     |
| --------- | ---------------------- | ---------------------------------------------------------- |
| FR-01-001 | Registration           | Register using mobile number and OTP                       |
| FR-01-002 | Language               | Select Tamil or English during registration                |
| FR-01-003 | User classification    | Select one or more agricultural roles                      |
| FR-01-004 | Geographic mapping     | Select district, taluk, block, panchayat and village       |
| FR-01-005 | Farmer profile         | Manage personal and agricultural information               |
| FR-01-006 | Multiple farms         | Register multiple farms under one farmer                   |
| FR-01-007 | Crop registration      | Add crops and seasonal cultivation details                 |
| FR-01-008 | Livestock registration | Add animal categories and counts                           |
| FR-01-009 | Resource registration  | Add machinery, storage and other resources                 |
| FR-01-010 | Farmer verification    | Support multiple verification levels                       |
| FR-01-011 | Directory search       | Search farmers by geography, crop, livestock and interests |
| FR-01-012 | Connections            | Send, accept and reject connection requests                |
| FR-01-013 | Follow                 | Follow farmers and agricultural organisations              |
| FR-01-014 | Contact sharing        | Request permission to view contact information             |
| FR-01-015 | Privacy                | Configure profile visibility                               |
| FR-01-016 | Block user             | Restrict unwanted communication                            |
| FR-01-017 | Assisted registration  | Allow authorised coordinators to assist onboarding         |
| FR-01-018 | Profile completion     | Display missing optional profile information               |
| FR-01-019 | Account management     | Update, deactivate or request deletion                     |
| FR-01-020 | Farmer QR profile      | Generate an optional shareable public profile QR code      |

## 5.2 Farmer registration workflow

1. Language selection

   தமிழ் / English
2. Mobile authentication

   Enter number and validate OTP.
3. Privacy notice

   Explain personal data usage and sharing preferences.
4. Select agricultural role

   Farmer, tenant, livestock farmer, agricultural worker or other.
5. Select location

   State, district, taluk, block, panchayat and village.
6. Create agricultural profile

   Crops, livestock, interests and optional farm details.
7. Discover relevant network

   Nearby farmers, associations, communities and schemes.
8. Access personalised dashboard

## 5.3 Farmer verification levels

| Level | Verification                          | Access                                |
| ----- | ------------------------------------- | ------------------------------------- |
| V0    | Unverified visitor                    | Public information                    |
| V1    | Mobile number verified                | Standard farmer account               |
| V2    | Community or coordinator verification | Community-verified profile            |
| V3    | Supporting documents verified         | Document-verified profile             |
| V4    | Authorised institutional verification | Verified organisation or professional |

Document verification must be optional for ordinary networking. Land ownership documents should not be a mandatory condition for identifying as a farmer.

## 5.4 Farmer directory prototype

## உழவர் அடைவு | Find Farmers

Interactive prototype using fictional farmer records

DistrictAll

Farming categoryAll

6 farmers found

### M

Murugan

Palacode, Dharmapuri

Connect

Mango

3 acres

Seed sharing

### S

Selvi

Papanasam, Thanjavur

Connect

Paddy

2 acres

Traditional farming

### K

Kumar

Bargur, Krishnagiri

Connect

Mango

5 acres

Machinery rental

### L

Lakshmi

Rasipuram, Namakkal

Connect

Dairy

1 acres

Fodder sharing

### R

Ramasamy

Pollachi, Coimbatore

Connect

Coconut

4 acres

Nursery products

### M

Muthu

Harur, Dharmapuri

Connect

Millets

2 acres

Water conservation

Connection requests are simulated and do not contact real farmers.

## 5.5 Acceptance criteria

| Test ID | Validation                                             |
| ------- | ------------------------------------------------------ |
| AC-01   | User can register without email                        |
| AC-02   | Duplicate mobile registration is prevented             |
| AC-03   | Tamil and English profile information is supported     |
| AC-04   | Tenant farmer can register without land title          |
| AC-05   | Mobile number is hidden by default                     |
| AC-06   | Directory results respect privacy preferences          |
| AC-07   | District and village mappings are validated            |
| AC-08   | Blocked users cannot initiate new communication        |
| AC-09   | Account correction and deletion requests are supported |
| AC-10   | Profile changes create appropriate audit records       |

# 6. Module 02: Farmer community network

Priority: P0

## 6.1 Community classification

```
COMMUNITY NETWORK
│
├── Geographic Communities
│   ├── State
│   ├── District
│   ├── Block
│   └── Village
│
├── Crop Communities
│   ├── Paddy
│   ├── Mango
│   ├── Coconut
│   ├── Sugarcane
│   ├── Millets
│   └── Vegetables and Fruits
│
├── Farmer Rights Communities
│   ├── Loan Waiver
│   ├── MSP and Procurement
│   ├── Electricity
│   ├── Insurance
│   └── Compensation
│
├── Environmental Communities
│   ├── Water Conservation
│   ├── Lake Restoration
│   ├── Soil Protection
│   └── Natural Farming
│
├── Livestock Communities
│   ├── Dairy
│   ├── Goat and Sheep
│   ├── Poultry
│   └── Fisheries
│
└── Institutional Communities
    ├── Farmer Associations
    ├── FPOs
    ├── Cooperatives
    ├── NGOs
    └── Research Institutions
```

## 6.2 Functional requirements

| ID        | Requirement                                     | Priority |
| --------- | ----------------------------------------------- | -------- |
| FR-02-001 | Create public and private communities           | P0       |
| FR-02-002 | Discover communities by category and location   | P0       |
| FR-02-003 | Join, leave and request membership              | P0       |
| FR-02-004 | Assign community administrators and moderators  | P0       |
| FR-02-005 | Publish announcements and discussions           | P0       |
| FR-02-006 | Create community-specific group chats           | P0       |
| FR-02-007 | Conduct polls and member voting                 | P1       |
| FR-02-008 | Schedule meetings and events                    | P1       |
| FR-02-009 | Maintain meeting minutes and documents          | P1       |
| FR-02-010 | Create community demands and representations    | P1       |
| FR-02-011 | Connect communities with similar objectives     | P1       |
| FR-02-012 | Create subcommittees and working groups         | P1       |
| FR-02-013 | Maintain association office-bearer information  | P1       |
| FR-02-014 | Track community objectives and outcomes         | P1       |
| FR-02-015 | Manage member complaints and appeals            | P0       |
| FR-02-016 | Conduct cross-district collaborative activities | P2       |

## 6.3 Community dashboard

## நீர் பாதுகாப்பு விவசாயிகள் குழு

Water Conservation Farmers Community

Dharmapuri District

Members

# 1,240

Active issues

# 18

Resolved

# 12

Discussion

Members

Demands

Events

Documents

Polls

Current community initiatives

Village lake restoration

Community planning

Canal repair request

Representation submitted

Rainwater harvesting workshop

Event proposed

Illustrative community data.

# 7. Module 03: Social feed and messaging

Priority: P0

## 7.1 Social media requirements

| ID        | Requirement                                          |
| --------- | ---------------------------------------------------- |
| FR-03-001 | Publish text, images and video posts                 |
| FR-03-002 | Categorise posts by agricultural subject             |
| FR-03-003 | Like, comment, share and bookmark posts              |
| FR-03-004 | Follow farmers, communities and subjects             |
| FR-03-005 | Display chronological and personalised feeds         |
| FR-03-006 | Filter posts by district, crop and category          |
| FR-03-007 | Tag communities and agricultural topics              |
| FR-03-008 | Report misinformation, fraud and abusive content     |
| FR-03-009 | Identify verified institutional announcements        |
| FR-03-010 | Translate posts between Tamil and English            |
| FR-03-011 | Convert voice input to text                          |
| FR-03-012 | Read posts aloud in Tamil                            |
| FR-03-013 | Support agricultural question-and-answer discussions |
| FR-03-014 | Pin important community announcements                |
| FR-03-015 | Save draft posts during network interruptions        |

## 7.2 Messaging requirements

| ID        | Requirement                                |
| --------- | ------------------------------------------ |
| FR-03-016 | One-to-one private messaging               |
| FR-03-017 | Community group messaging                  |
| FR-03-018 | Share images, documents and voice notes    |
| FR-03-019 | Message delivery and read status           |
| FR-03-020 | Reply to specific messages                 |
| FR-03-021 | Search permitted message history           |
| FR-03-022 | Mute and block users                       |
| FR-03-023 | Manage group membership                    |
| FR-03-024 | Translate individual messages on request   |
| FR-03-025 | Queue messages during network outages      |
| FR-03-026 | Restrict unwanted commercial messages      |
| FR-03-027 | Send important administrator announcements |

The initial version should use authenticated WebSocket communication with persistent message storage, encryption in transit and at rest, and strict access controls. End-to-end encryption requires a separate design decision because it affects search, translation, multi-device access and abuse reporting.

# 8. Module 04: Agricultural marketplace

Priority: P0 for listings, P1 for transactions

## 8.1 Marketplace taxonomy

| Main category         | Subcategories                                             |
| --------------------- | --------------------------------------------------------- |
| Seeds                 | Paddy, millet, vegetable, pulse, traditional seeds        |
| Nursery               | Saplings, grafted plants, ornamental and medicinal plants |
| Fruits                | Mango, banana, guava, papaya, citrus                      |
| Vegetables            | Tomato, onion, brinjal, potato, greens                    |
| Grains                | Rice, wheat, millets, maize                               |
| Pulses                | Tur dal, urad dal, green gram, chickpea                   |
| Spices                | Turmeric, chilli, pepper, coriander                       |
| Flowers               | Jasmine, rose, marigold                                   |
| Plantation crops      | Coconut, tea, coffee, arecanut                            |
| Organic products      | Verified organic and natural farming produce              |
| Dairy                 | Milk, curd, butter, ghee                                  |
| Animal products       | Eggs, lawful animal products                              |
| Fodder                | Green fodder, dry fodder, silage                          |
| Farm inputs           | Compost, fertilizers, permitted pesticides                |
| Machinery             | Tractor, tiller, harvester, sprayer                       |
| Irrigation            | Pumps, pipes, drip systems                                |
| Processed products    | Flour, jaggery, honey, edible oils                        |
| Agricultural services | Harvesting, ploughing, transportation                     |
| Reusable materials    | Crates, containers, tools                                 |
| Surplus resources     | Free donations and exchanges                              |

## 8.2 Listing types

| Listing type       | Example                              |
| ------------------ | ------------------------------------ |
| Sell               | 500 kg mangoes available             |
| Buy                | Need 1,000 kg paddy                  |
| Rent               | Tractor available per hour           |
| Hire service       | Need agricultural labour             |
| Offer service      | Soil testing service                 |
| Exchange           | Exchange traditional seeds           |
| Donate             | Free coconut seedlings               |
| Request assistance | Need fodder for livestock            |
| Pre-harvest        | Expected banana harvest next month   |
| Collective sale    | Ten farmers selling combined produce |

## 8.3 Functional requirements

| ID        | Requirement                                    |
| --------- | ---------------------------------------------- |
| FR-04-001 | Create and manage product listings             |
| FR-04-002 | Record available quantity and measurement unit |
| FR-04-003 | Record price and negotiability                 |
| FR-04-004 | Upload product photographs                     |
| FR-04-005 | Specify harvest and availability dates         |
| FR-04-006 | Filter by product, district and distance       |
| FR-04-007 | Publish buyer requirements                     |
| FR-04-008 | Match buyers with relevant sellers             |
| FR-04-009 | Request quotation                              |
| FR-04-010 | Negotiate using private messaging              |
| FR-04-011 | Track listing availability                     |
| FR-04-012 | Expire outdated listings                       |
| FR-04-013 | Compare official market prices                 |
| FR-04-014 | Support equipment rentals                      |
| FR-04-015 | Enable collective purchases and sales          |
| FR-04-016 | Record transaction outcomes                    |
| FR-04-017 | Report suspicious or prohibited listings       |
| FR-04-018 | Manage quality-related disputes                |
| FR-04-019 | Integrate payment provider in a later release  |
| FR-04-020 | Connect transport and storage providers        |

## 8.4 Transaction workflow

For the first release, operate as a discovery and lead-generation marketplace. Do not hold customer money, guarantee transactions or manage payment escrow until commercial and legal requirements are established.

# 9. Module 05: Government schemes and policy intelligence

Priority: P0

The scheme registry must be designed to accommodate all Indian states without hardcoding individual schemes into frontend components.

## 9.1 Scheme master data

| Field                   | Description                                      |
| ----------------------- | ------------------------------------------------ |
| Scheme ID               | Unique identifier                                |
| Scheme name             | Tamil, English and original language             |
| Government              | Central or state government                      |
| Department              | Responsible department                           |
| Category                | Agriculture, livestock, finance, welfare         |
| Beneficiary type        | Farmer, tenant, women farmer, FPO or other       |
| Geography               | Applicable states and districts                  |
| Eligibility             | Structured eligibility criteria                  |
| Benefit type            | Subsidy, grant, insurance, service or loan       |
| Benefit amount          | Verified amount or calculation rule              |
| Application opening     | Effective opening date                           |
| Application closing     | Deadline, if applicable                          |
| Documents               | Required supporting documents                    |
| Application method      | Online or offline                                |
| Official URL            | Authoritative application source                 |
| Government order        | Original reference                               |
| Status                  | Announced, open, closed, revised or discontinued |
| Source publication date | Date published by authority                      |
| Last verified date      | Latest platform verification                     |
| Scheme version          | Historical version number                        |
| Verification status     | Draft, reviewed or published                     |

## 9.2 Functional requirements

| ID        | Requirement                                         |
| --------- | --------------------------------------------------- |
| FR-05-001 | Search schemes by category, department and location |
| FR-05-002 | Recommend potentially relevant schemes              |
| FR-05-003 | Provide Tamil and English summaries                 |
| FR-05-004 | Display official eligibility conditions             |
| FR-05-005 | Display required documents                          |
| FR-05-006 | Link to official application channels               |
| FR-05-007 | Save schemes to personal watchlist                  |
| FR-05-008 | Notify users of scheme deadlines                    |
| FR-05-009 | Record farmer-reported application status           |
| FR-05-010 | Monitor official announcement sources               |
| FR-05-011 | Extract scheme changes from government orders       |
| FR-05-012 | Prevent duplicate scheme records                    |
| FR-05-013 | Maintain historical versions                        |
| FR-05-014 | Require verification before publication             |
| FR-05-015 | Notify relevant users of revised eligibility        |
| FR-05-016 | Track scheme application guidance requests          |
| FR-05-017 | Report incorrect scheme information                 |
| FR-05-018 | Link policies to committee recommendations          |

## 9.3 Scheme matching logic

The eligibility engine should use deterministic rules for important eligibility conditions and AI for explanation.

```
Farmer Profile
      │
      ▼
Location Eligibility
      │
      ▼
Beneficiary Category
      │
      ▼
Land / Crop / Livestock Conditions
      │
      ▼
Income / Age / Other Conditions
      │
      ▼
Application Window Validation
      │
      ▼
Eligibility Assessment
      │
      ├── Potentially eligible
      ├── Additional information required
      └── Does not meet recorded criteria
```

Unknown profile information must not automatically result in rejection.

## 9.4 Scheme publication approval

| Stage                   | Responsible role          |
| ----------------------- | ------------------------- |
| Source detected         | Monitoring service        |
| Content extracted       | AI extraction service     |
| Data normalised         | Scheme processing service |
| Original source checked | Scheme verifier           |
| Eligibility reviewed    | Authorised reviewer       |
| Translation reviewed    | Tamil content reviewer    |
| Published               | Scheme administrator      |
| Changes monitored       | Monitoring service        |
| Corrections published   | Scheme administrator      |

## 9.5 Policy and committee recommendations registry

Create a dedicated knowledge base with the following relationships:

```
Government Committee
    └── Committee Report
          └── Recommendation
                ├── Agricultural category
                ├── Intended beneficiaries
                ├── Government acceptance status
                ├── Related policy
                ├── Related government order
                ├── Implementing department
                ├── Applicable scheme
                └── Verified implementation outcome
```

The initial research catalogue should include the National Commission on Farmers, the Committee on Doubling Farmers' Income, agricultural marketing reform studies and relevant Tamil Nadu agricultural policy documents.

A source-verification exercise is required before publishing individual recommendations as confirmed facts.

# 10. Module 06: Farmer rights and grievance management

Priority: P1

## 10.1 Case categories and ownership

| Issue                           | Primary authority to identify                       | Supporting entities                |
| ------------------------------- | --------------------------------------------------- | ---------------------------------- |
| Wildlife crop damage            | Forest Department                                   | Revenue, district administration   |
| Flood crop loss                 | Revenue and disaster authorities                    | Agriculture Department             |
| Canal water shortage            | Water Resources Department                          | Water user associations            |
| Agricultural loan waiver demand | Relevant government and lending authorities         | Cooperation Department             |
| Crop insurance rejection        | Insurer and applicable grievance authority          | Agriculture Department             |
| Seed quality                    | Seed regulatory authorities                         | Agriculture Department             |
| Fertilizer shortage             | Agriculture Department                              | Licensed suppliers                 |
| Electricity connection          | Electricity distribution authority                  | Local officials                    |
| MSP procurement issue           | Applicable procurement agency                       | Agricultural marketing authorities |
| Livestock disease               | Animal Husbandry Department                         | Veterinary professionals           |
| Land acquisition                | Acquiring authority and competent revenue officials | Legal professionals                |
| Industrial pollution            | Pollution Control Board                             | District administration            |
| Scheme rejection                | Implementing department                             | Grievance authority                |

These are initial routing categories. Actual jurisdiction must be validated for the particular location, scheme and circumstances.

## 10.2 Case lifecycle

1

DRAFT

Farmer creates issue

2

SUBMITTED

Issue entered into the platform

3

COMMUNITY_VERIFIED

Evidence checked by authorised reviewers

4

REPRESENTATION_READY

Documents prepared

5

OFFICIALLY_SUBMITTED

Official acknowledgment recorded

6

UNDER_REVIEW

Authority response or farmer-reported progress

7

ACTION_RECORDED

Response or action evidence available

8

RESOLVED / CLOSED

Outcome recorded and farmer confirmation obtained

## 10.3 Functional requirements

| ID        | Requirement                                  |
| --------- | -------------------------------------------- |
| FR-06-001 | Register individual agricultural issues      |
| FR-06-002 | Register collective community demands        |
| FR-06-003 | Attach supporting evidence                   |
| FR-06-004 | Identify potentially responsible authority   |
| FR-06-005 | Link multiple farmers to the same issue      |
| FR-06-006 | Collect voluntary endorsements               |
| FR-06-007 | Prepare bilingual representations            |
| FR-06-008 | Record official acknowledgment numbers       |
| FR-06-009 | Assign internal case coordinators            |
| FR-06-010 | Track elapsed time and follow-up reminders   |
| FR-06-011 | Record official responses                    |
| FR-06-012 | Track escalations                            |
| FR-06-013 | Identify duplicate community issues          |
| FR-06-014 | Record compensation or other relief received |
| FR-06-015 | Confirm outcomes with affected farmers       |
| FR-06-016 | Reopen unresolved cases                      |
| FR-06-017 | Generate anonymised district-level analytics |
| FR-06-018 | Preserve case activity history               |

## 10.4 Collective demand dashboard

| Information                          | Example                                   |
| ------------------------------------ | ----------------------------------------- |
| Demand title                         | Repair agricultural irrigation canal      |
| Affected villages                    | 8 villages                                |
| Participating farmers                | 420                                       |
| Estimated agricultural area affected | 780 acres                                 |
| Community coordinator                | Assigned association member               |
| Responsible authority                | Relevant Water Resources Division         |
| Requested action                     | Canal inspection and repair               |
| Evidence                             | Photos, statements and supporting records |
| Official acknowledgment              | Pending                                   |
| Current status                       | Representation prepared                   |
| Next action                          | Official submission                       |

All figures are illustrative. Collective demand endorsements must be voluntary, and publicly visible records should not expose individual supporters without permission.

# 11. Module 07: Disaster and compensation management

Priority: P1

## 11.1 Incident classification master

| Main category    | Subcategories                                              |
| ---------------- | ---------------------------------------------------------- |
| Wildlife         | Elephant, wild boar, monkey, deer, gaur                    |
| Natural calamity | Flood, drought, cyclone, heavy rain, hailstorm             |
| Crop damage      | Pest infestation, plant disease, crop failure              |
| Livestock loss   | Disease, predator attack, accidental death                 |
| Infrastructure   | Dam, canal, bund or irrigation failure                     |
| Environmental    | Water contamination, industrial pollution                  |
| Accidents        | Fire, electrical accident, agricultural machinery incident |

## 11.2 Functional requirements

| ID        | Requirement                                         |
| --------- | --------------------------------------------------- |
| FR-07-001 | Register agricultural damage incidents              |
| FR-07-002 | Capture incident location and time                  |
| FR-07-003 | Record affected crops and acreage                   |
| FR-07-004 | Record livestock deaths and injuries                |
| FR-07-005 | Attach photographic and documentary evidence        |
| FR-07-006 | Calculate farmer-reported estimated loss            |
| FR-07-007 | Identify potentially relevant relief schemes        |
| FR-07-008 | Provide official reporting guidance                 |
| FR-07-009 | Record inspection and assessment details            |
| FR-07-010 | Track insurance claim references                    |
| FR-07-011 | Record sanctioned compensation separately           |
| FR-07-012 | Record payment receipt                              |
| FR-07-013 | Send follow-up reminders                            |
| FR-07-014 | Aggregate anonymised village-level incidents        |
| FR-07-015 | Generate geographic risk heatmaps                   |
| FR-07-016 | Connect farmers with emergency community assistance |
| FR-07-017 | Maintain compensation rule versions                 |
| FR-07-018 | Generate incident summary reports                   |

## 11.3 Loss and compensation calculator

## Agricultural loss assessment

Demonstration of a configurable assessment engine

Affected acreage

Estimated loss per acre (₹)

Assumed damage percentage

100%

Illustrative relief rate per acre (₹)

Estimated economic loss

# ₹1,25,000

Illustrative relief

# ₹62,500

Uncovered estimated loss

# ₹62,500

● Illustrative relief● Uncovered loss

This is a simplified example, not an official compensation formula. Actual eligibility, damage thresholds, rates and ceilings depend on applicable government orders and assessments.

# 12. Module 08: Water conservation and irrigation

Priority: P1

| ID        | Functional requirement                               |
| --------- | ---------------------------------------------------- |
| FR-08-001 | Maintain village water body directory                |
| FR-08-002 | Register farm irrigation sources                     |
| FR-08-003 | Display verified reservoir and rainfall information  |
| FR-08-004 | Publish authorised canal water release information   |
| FR-08-005 | Report damaged canals and irrigation infrastructure  |
| FR-08-006 | Create community water conservation projects         |
| FR-08-007 | Track lake restoration requests                      |
| FR-08-008 | Identify irrigation subsidy opportunities            |
| FR-08-009 | Maintain farm water usage records                    |
| FR-08-010 | Provide crop-specific irrigation guidance            |
| FR-08-011 | Match farmers offering voluntary water assistance    |
| FR-08-012 | Track community water conservation outcomes          |
| FR-08-013 | Display historical rainfall information              |
| FR-08-014 | Identify drought-prone areas using reliable datasets |

## Water resource entity classification

| Resource             | Information required                      |
| -------------------- | ----------------------------------------- |
| Lake                 | Name, capacity where available, condition |
| Reservoir            | Published capacity and current storage    |
| Canal                | Name, jurisdiction, condition             |
| Open well            | Private farm record, optional depth       |
| Borewell             | Private farm record, optional yield       |
| Farm pond            | Storage capacity and usage                |
| Rainwater harvesting | Technology and implementation status      |
| Irrigation equipment | Type, capacity and condition              |

Public geographic data must be separated from confidential farm-level resource information.

# 13. Module 09: Farm management and agricultural intelligence

Priority: P1–P2

## 13.1 Crop master data

Every crop should maintain the following information:

| Category           | Attributes                                      |
| ------------------ | ----------------------------------------------- |
| Identity           | Crop name, local Tamil name, scientific name    |
| Classification     | Cereals, pulses, vegetables, fruits, plantation |
| Geography          | Suitable agro-climatic zones                    |
| Season             | Planting and harvesting seasons                 |
| Soil               | Suitable soil and pH range                      |
| Water              | Irrigation requirements                         |
| Seeds              | Varieties and seed sources                      |
| Nutrition          | Expert-approved nutrient requirements           |
| Protection         | Common pests and diseases                       |
| Economics          | Estimated cultivation cost and yield benchmarks |
| Government support | Related schemes and insurance                   |
| Market             | Commodity codes and price history               |
| Storage            | Recommended storage conditions                  |
| Knowledge          | Verified research and cultivation references    |

## 13.2 Functional requirements

| ID        | Requirement                                       |
| --------- | ------------------------------------------------- |
| FR-09-001 | Create farm and land parcel records               |
| FR-09-002 | Maintain seasonal cultivation records             |
| FR-09-003 | Record sowing and expected harvest dates          |
| FR-09-004 | Maintain farm activity diary                      |
| FR-09-005 | Track seed and input expenses                     |
| FR-09-006 | Track labour and machinery costs                  |
| FR-09-007 | Record irrigation activity                        |
| FR-09-008 | Store soil test results                           |
| FR-09-009 | Report crop disease symptoms                      |
| FR-09-010 | Provide preliminary image-based disease screening |
| FR-09-011 | Connect farmers with agricultural experts         |
| FR-09-012 | Record harvest quantities                         |
| FR-09-013 | Record produce sales                              |
| FR-09-014 | Calculate farm-level income and profit            |
| FR-09-015 | Compare seasonal productivity                     |
| FR-09-016 | Generate crop activity reminders                  |
| FR-09-017 | Link relevant weather advisories                  |
| FR-09-018 | Provide post-harvest storage guidance             |

## 13.3 Agricultural value chain

1\. Pre-cultivation

Land

Soil testing

Crop selection

Seed procurement

2\. Cultivation

Sowing

Irrigation

Nutrition

Labour

3\. Crop protection

Pests

Diseases

Weather risks

Wildlife

4\. Harvest

Machinery

Labour

Yield

Quality grading

5\. Post-harvest

Storage

Processing

Transport

Packaging

6\. Commercialisation

Market prices

Buyers

Sales

Profit

# 14. Module 10: Livestock and allied agricultural services

Priority: P1

## 14.1 Species and breed master

| Species   | Example Tamil Nadu breeds or categories            |
| --------- | -------------------------------------------------- |
| Cattle    | Kangayam, Bargur, Umbalachery, Pulikulam, Alambadi |
| Buffalo   | Toda and other recognised breeds                   |
| Goat      | Salem Black, Kanni Adu, Kodi Adu                   |
| Sheep     | Mecheri, Madras Red, Vembur, Ramnad White          |
| Poultry   | Native chicken, commercial layers and broilers     |
| Fisheries | Freshwater, marine and aquaculture categories      |
| Bees      | Managed bee colonies                               |
| Other     | Pigs, rabbits and silkworms                        |

Breed information should be validated against recognised livestock and research institutions.

## 14.2 Functional requirements

| ID        | Requirement                                      |
| --------- | ------------------------------------------------ |
| FR-10-001 | Register individual animals or livestock batches |
| FR-10-002 | Record species and breed                         |
| FR-10-003 | Record age and identification                    |
| FR-10-004 | Maintain vaccination history                     |
| FR-10-005 | Send vaccination reminders                       |
| FR-10-006 | Maintain animal health records                   |
| FR-10-007 | Record milk and other production                 |
| FR-10-008 | Track breeding and pregnancy details             |
| FR-10-009 | Discover veterinary service providers            |
| FR-10-010 | Publish verified vaccination camp information    |
| FR-10-011 | Report suspected animal disease                  |
| FR-10-012 | Find feed and fodder suppliers                   |
| FR-10-013 | Match free fodder assistance                     |
| FR-10-014 | Discover livestock welfare schemes               |
| FR-10-015 | Record livestock insurance information           |
| FR-10-016 | Track animal mortality and compensation cases    |
| FR-10-017 | Publish compliant livestock listings             |
| FR-10-018 | Maintain livestock-related expense records       |

Veterinary AI should assist with education, symptom collection and professional referral. It should not independently prescribe medicines or replace veterinary examinations.

# 15. Module 11: Farmer mutual assistance

Priority: P0

This module should receive the same visibility as the commercial marketplace.

## 15.1 Service categories

| Category                 | Offer or request                        |
| ------------------------ | --------------------------------------- |
| Free seeds               | Traditional and surplus seed sharing    |
| Free saplings            | Nursery plant donations                 |
| Free machinery           | Temporary voluntary equipment usage     |
| Free labour              | Community farm assistance               |
| Free transport           | Voluntary transport                     |
| Free food                | Surplus agricultural produce            |
| Free fodder              | Animal feed support                     |
| Free water               | Emergency voluntary assistance          |
| Free legal services      | Legal awareness and eligible assistance |
| Free veterinary camps    | Professional voluntary services         |
| Free agricultural advice | Expert consultations                    |
| Free training            | Workshops and agricultural education    |
| Disaster support         | Emergency supplies                      |
| Community volunteering   | Lake restoration and local initiatives  |

## 15.2 Functional requirements

| ID        | Requirement                             |
| --------- | --------------------------------------- |
| FR-11-001 | Create assistance offer                 |
| FR-11-002 | Create assistance request               |
| FR-11-003 | Specify quantity and availability       |
| FR-11-004 | Specify location and service radius     |
| FR-11-005 | Match compatible offers and requests    |
| FR-11-006 | Request consent-based contact sharing   |
| FR-11-007 | Reserve available resources             |
| FR-11-008 | Confirm assistance received             |
| FR-11-009 | Close fulfilled or expired requests     |
| FR-11-010 | Report fraudulent requests              |
| FR-11-011 | Coordinate volunteer activities         |
| FR-11-012 | Generate community contribution reports |

# 16. Module 12: Knowledge, news, employment and finance

Priority: P0 for information, P2 for advanced services

| Submodule                | Functional capabilities                                     |
| ------------------------ | ----------------------------------------------------------- |
| Agriculture news         | Daily bilingual news, source verification, district filters |
| Government announcements | Budgets, GOs, circulars and policy changes                  |
| Research library         | Agricultural papers and simplified summaries                |
| Expert questions         | Farmer-to-expert question and answer                        |
| Training                 | Workshops, online courses, field demonstrations             |
| Employment               | Agricultural labour and rural job listings                  |
| Entrepreneurship         | Food processing and rural business opportunities            |
| Credit information       | Agricultural credit guidance                                |
| Insurance                | Crop and livestock insurance guidance                       |
| Financial literacy       | Farm budgeting and debt management                          |
| Farm accounting          | Income and expense tracking                                 |
| Cooperative information  | Membership and cooperative services                         |
| Legal awareness          | Farmer rights and relevant legislation                      |
| Committee reports        | Recommendations and implementation status                   |

## Agricultural news content lifecycle

```
Official / Credible News Source
          ↓
Publication Date Validation
          ↓
Duplicate Detection
          ↓
Agricultural Relevance Classification
          ↓
Tamil and English Summary
          ↓
Source and Fact Verification
          ↓
Publication Approval
          ↓
Personalised Farmer Feed
```

Government announcements must be clearly separated from news reports, political promises, committee proposals and user opinions.

# 17. Complete screen inventory

The screen inventory is intended for frontend implementation and UX design.

## 17.1 Farmer and public screens

| Screen ID | Screen name                    | Priority |
| --------- | ------------------------------ | -------- |
| SCR-001   | Public landing page            | P0       |
| SCR-002   | Language selection             | P0       |
| SCR-003   | Login and OTP verification     | P0       |
| SCR-004   | Farmer registration wizard     | P0       |
| SCR-005   | Profile completion             | P0       |
| SCR-006   | Farmer home dashboard          | P0       |
| SCR-007   | Farmer directory               | P0       |
| SCR-008   | Farmer public profile          | P0       |
| SCR-009   | My connections                 | P0       |
| SCR-010   | Contact requests               | P0       |
| SCR-011   | Community discovery            | P0       |
| SCR-012   | Community details              | P0       |
| SCR-013   | Community membership           | P0       |
| SCR-014   | Create community               | P0       |
| SCR-015   | Social feed                    | P0       |
| SCR-016   | Create post                    | P0       |
| SCR-017   | Post details                   | P0       |
| SCR-018   | Private chat                   | P0       |
| SCR-019   | Group chat                     | P0       |
| SCR-020   | Notifications                  | P0       |
| SCR-021   | Marketplace home               | P0       |
| SCR-022   | Product categories             | P0       |
| SCR-023   | Product details                | P0       |
| SCR-024   | Create product listing         | P0       |
| SCR-025   | My listings                    | P0       |
| SCR-026   | Buyer requirements             | P0       |
| SCR-027   | Market price comparison        | P0       |
| SCR-028   | Equipment rental               | P1       |
| SCR-029   | Quotation management           | P1       |
| SCR-030   | Transaction history            | P1       |
| SCR-031   | Government scheme directory    | P0       |
| SCR-032   | Scheme details                 | P0       |
| SCR-033   | Recommended schemes            | P0       |
| SCR-034   | Saved schemes                  | P0       |
| SCR-035   | Application tracker            | P1       |
| SCR-036   | Government order library       | P0       |
| SCR-037   | Raise agricultural issue       | P1       |
| SCR-038   | Collective demand details      | P1       |
| SCR-039   | My grievances                  | P1       |
| SCR-040   | Grievance timeline             | P1       |
| SCR-041   | Representation preparation     | P1       |
| SCR-042   | Report damage                  | P1       |
| SCR-043   | Damage assessment              | P1       |
| SCR-044   | Compensation tracker           | P1       |
| SCR-045   | Disaster alerts                | P1       |
| SCR-046   | Weather dashboard              | P0       |
| SCR-047   | Crop-specific weather advisory | P1       |
| SCR-048   | Water resource directory       | P1       |
| SCR-049   | Water issue reporting          | P1       |
| SCR-050   | My farms                       | P1       |
| SCR-051   | Add land parcel                | P1       |
| SCR-052   | Crop management                | P1       |
| SCR-053   | Farm activity diary            | P1       |
| SCR-054   | Soil test records              | P1       |
| SCR-055   | Crop disease reporting         | P2       |
| SCR-056   | Farm profitability             | P1       |
| SCR-057   | Livestock dashboard            | P1       |
| SCR-058   | Register animal                | P1       |
| SCR-059   | Animal health records          | P1       |
| SCR-060   | Vaccination calendar           | P1       |
| SCR-061   | Veterinary directory           | P1       |
| SCR-062   | Animal marketplace             | P2       |
| SCR-063   | Free services directory        | P0       |
| SCR-064   | Offer assistance               | P0       |
| SCR-065   | Request assistance             | P0       |
| SCR-066   | Assistance tracker             | P1       |
| SCR-067   | Volunteer events               | P1       |
| SCR-068   | Agriculture news               | P0       |
| SCR-069   | Research library               | P1       |
| SCR-070   | Committee recommendations      | P1       |
| SCR-071   | Training and events            | P1       |
| SCR-072   | Expert directory               | P1       |
| SCR-073   | Ask Uzhavar AI                 | P1       |
| SCR-074   | Financial welfare              | P1       |
| SCR-075   | Agricultural employment        | P2       |
| SCR-076   | User settings                  | P0       |
| SCR-077   | Privacy controls               | P0       |
| SCR-078   | Report user or content         | P0       |
| SCR-079   | Help and support               | P0       |
| SCR-080   | Account deletion               | P0       |

## 17.2 Administration screens

| Screen ID | Screen name                         |
| --------- | ----------------------------------- |
| ADM-001   | State command centre                |
| ADM-002   | District command centre             |
| ADM-003   | Village and block analytics         |
| ADM-004   | User management                     |
| ADM-005   | Farmer verification queue           |
| ADM-006   | Organisation verification           |
| ADM-007   | Role and permission management      |
| ADM-008   | Geographic master management        |
| ADM-009   | Community moderation                |
| ADM-010   | Content moderation queue            |
| ADM-011   | Product master management           |
| ADM-012   | Marketplace moderation              |
| ADM-013   | Marketplace disputes                |
| ADM-014   | Scheme master management            |
| ADM-015   | Scheme approval queue               |
| ADM-016   | Government source configuration     |
| ADM-017   | Government order management         |
| ADM-018   | News verification queue             |
| ADM-019   | Farmer grievance analytics          |
| ADM-020   | Disaster and compensation analytics |
| ADM-021   | Wildlife incident heatmap           |
| ADM-022   | Water resource analytics            |
| ADM-023   | Livestock intelligence              |
| ADM-024   | Mutual assistance analytics         |
| ADM-025   | AI monitoring and evaluation        |
| ADM-026   | Notification management             |
| ADM-027   | Security and audit logs             |
| ADM-028   | Data privacy request management     |
| ADM-029   | System configuration                |
| ADM-030   | Operational support dashboard       |

Total planned screen inventory: 110 logical screens. Some screens can share layouts, components and routes. They do not need to become 110 separately developed applications.

# 18. Web application design system

The main desktop application should use left navigation, a central working area and a contextual right panel.

உழவர் உறவு

Uzhavar Uravu

தமிழ் / EN

Home

Farmers

Community

Market

Schemes

Rights

Relief

My Farm

Livestock

Help

News

My Farmer Network

Connect. Trade. Collaborate.

# 126

Farmers nearby

# 8

New schemes

# 14

Buyer demands

# 9

Help offers

Community feed

[Rice close up, India](https://images.openai.com/static-rsc-4/0sfCfizp-49hihxm36ATm5C9JiUkPF6YUPSrE32u1eEJaWSTD6HKrUN34UTbxe_b-jSKIu8WFrEkf1r8QOh5h_Bk1dC6kEGLK3oqrlDQZ58HdpxdBJVVqH60RmnwgphTwMA4-IajH3NXZwy_hf4UOA-8Tin7DSgWRPEy3DL7rQefGBvxQsC2p6Kj6UfgkLhm?purpose=inline)

New agricultural community discussion

LikeCommentShare

Weather

Local advisory

Market prices

PaddyMangoTomato

Ask Uzhavar AI

Conceptual desktop layout with demonstration content.

## 18.1 Design tokens

Primary green

\#276749

Agricultural yellow

\#F4C542

Earth brown

\#795548

Page background

\#F7F9F5

Critical alert

\#B42318

Information blue

\#247BA0

| Component     | Design requirement                      |
| ------------- | --------------------------------------- |
| Tamil font    | Noto Sans Tamil                         |
| English font  | Inter or equivalent readable font       |
| Body text     | Minimum recommended 16px                |
| Touch targets | At least 44px for key controls          |
| Icons         | Consistent and supported by text labels |
| Forms         | Simple step-by-step inputs              |
| Alerts        | Severity label, icon and colour         |
| Tables        | Mobile card view where appropriate      |
| Navigation    | Role-based sidebar                      |
| Accessibility | Target WCAG 2.2 AA                      |
| Themes        | Light theme by default                  |
| Mobile        | Bottom navigation for primary actions   |

# 19. Database architecture and specification

## 19.1 Logical database domains

Use PostgreSQL as the primary database. Organise tables by domain rather than placing all application information into a single unstructured collection.

| Schema       | Responsibility                   | Major tables                                            |
| ------------ | -------------------------------- | ------------------------------------------------------- |
| identity     | Authentication and authorisation | users, roles, permissions, user_roles                   |
| geography    | Administrative hierarchy         | states, districts, taluks, blocks, panchayats, villages |
| farmer       | Farmer and farm information      | farmer_profiles, farms, land_parcels, farmer_interests  |
| organisation | Associations and institutions    | organisations, memberships, office_bearers              |
| network      | Social connections               | connections, follows, blocked_users                     |
| community    | Groups and activities            | communities, members, events, polls                     |
| social       | Posts and engagement             | posts, comments, reactions, bookmarks                   |
| messaging    | Communication                    | conversations, participants, messages                   |
| marketplace  | Commercial activity              | products, listings, requirements, quotations            |
| market_data  | Official market intelligence     | markets, commodities, daily_prices                      |
| welfare      | Government schemes               | schemes, scheme_versions, eligibility_rules             |
| policy       | Committee recommendations        | committees, reports, recommendations                    |
| grievance    | Farmer issues                    | grievances, demands, endorsements, case_events          |
| disaster     | Damage and compensation          | incidents, assessments, claims, claim_events            |
| irrigation   | Water management                 | water_bodies, water_reports, irrigation_sources         |
| cultivation  | Farm management                  | crops, crop_seasons, farm_activities, soil_tests        |
| livestock    | Animal management                | animals, breeds, vaccinations, health_records           |
| assistance   | Free services                    | help_offers, help_requests, assistance_matches          |
| knowledge    | News and research                | news_articles, sources, research_documents              |
| finance      | Farm accounting                  | expenses, income, financial_records                     |
| notification | Alerts                           | notifications, preferences, delivery_attempts           |
| governance   | Platform operations              | verification_tasks, moderation_cases, audit_logs        |
| intelligence | AI services                      | ai_requests, retrieved_sources, feedback, evaluations   |

## 19.2 Core entity relationship diagram

Conceptual domain relationships. The detailed relational schema must use explicit foreign keys and membership tables.

## 19.3 Farmer profile table

Table: farmer.farmer_profiles

| Column             | Data type    | Requirement                    |
| ------------------ | ------------ | ------------------------------ |
| id                 | UUID         | Primary key                    |
| user_id            | UUID         | Unique foreign key             |
| display_name       | VARCHAR(150) | Required                       |
| preferred_language | VARCHAR(10)  | Required                       |
| farmer_category    | VARCHAR(50)  | Required                       |
| district_id        | UUID         | Required for TN farmer profile |
| taluk_id           | UUID         | Conditional                    |
| block_id           | UUID         | Conditional                    |
| village_id         | UUID         | Conditional                    |
| experience_years   | INTEGER      | Optional                       |
| farming_type       | VARCHAR(50)  | Optional                       |
| profile_photo_key  | TEXT         | Optional                       |
| bio                | TEXT         | Optional                       |
| verification_level | SMALLINT     | Default V1 after OTP           |
| profile_visibility | VARCHAR(20)  | Default restricted             |
| contact_visibility | VARCHAR(20)  | Default private                |
| created_at         | TIMESTAMPTZ  | Required                       |
| updated_at         | TIMESTAMPTZ  | Required                       |
| deleted_at         | TIMESTAMPTZ  | Optional                       |

Sensitive contact information should remain in the identity domain, not be duplicated across public farmer records.

## 19.4 Community table

Table: community.communities

| Column                | Data type      |
| --------------------- | -------------- |
| id                    | UUID           |
| name_ta               | VARCHAR(250)   |
| name_en               | VARCHAR(250)   |
| description           | TEXT           |
| category_id           | UUID           |
| owner_organisation_id | UUID, nullable |
| geography_id          | UUID, nullable |
| visibility            | VARCHAR(20)    |
| membership_policy     | VARCHAR(20)    |
| verification_status   | VARCHAR(30)    |
| created_by            | UUID           |
| created_at            | TIMESTAMPTZ    |
| updated_at            | TIMESTAMPTZ    |
| status                | VARCHAR(20)    |

Memberships, permissions and office-bearer assignments should be separate tables.

## 19.5 Marketplace listing table

Table: marketplace.listings

| Column                 | Data type     |
| ---------------------- | ------------- |
| id                     | UUID          |
| seller_id              | UUID          |
| product_id             | UUID          |
| listing_type           | VARCHAR(30)   |
| title                  | VARCHAR(250)  |
| description            | TEXT          |
| quantity_available     | NUMERIC(14,3) |
| measurement_unit_id    | UUID          |
| unit_price             | NUMERIC(14,2) |
| currency               | CHAR(3)       |
| price_negotiable       | BOOLEAN       |
| minimum_order_quantity | NUMERIC(14,3) |
| harvest_date           | DATE          |
| available_from         | TIMESTAMPTZ   |
| expires_at             | TIMESTAMPTZ   |
| location_id            | UUID          |
| quality_grade          | VARCHAR(50)   |
| certification_status   | VARCHAR(30)   |
| status                 | VARCHAR(30)   |
| created_at             | TIMESTAMPTZ   |
| updated_at             | TIMESTAMPTZ   |

All money calculations must use decimal values rather than binary floating-point arithmetic.

## 19.6 Government scheme version table

Table: welfare.scheme_versions

| Column              | Data type   |
| ------------------- | ----------- |
| id                  | UUID        |
| scheme_id           | UUID        |
| version_number      | INTEGER     |
| name_ta             | TEXT        |
| name_en             | TEXT        |
| department_id       | UUID        |
| official_reference  | TEXT        |
| source_document_id  | UUID        |
| benefits            | JSONB       |
| eligibility_summary | TEXT        |
| application_url     | TEXT        |
| application_open    | TIMESTAMPTZ |
| application_close   | TIMESTAMPTZ |
| effective_from      | DATE        |
| effective_to        | DATE        |
| publication_status  | VARCHAR(30) |
| verified_by         | UUID        |
| verified_at         | TIMESTAMPTZ |
| created_at          | TIMESTAMPTZ |

Eligibility rules should be separately versioned and associated with the correct scheme version.

## 19.7 Grievance table

Table: grievance.grievances

| Column                    | Data type     |
| ------------------------- | ------------- |
| id                        | UUID          |
| case_number               | VARCHAR(50)   |
| reported_by               | UUID          |
| category_id               | UUID          |
| title                     | VARCHAR(250)  |
| description               | TEXT          |
| location_id               | UUID          |
| estimated_loss            | NUMERIC(16,2) |
| affected_area_acres       | NUMERIC(12,3) |
| priority                  | VARCHAR(20)   |
| responsible_department_id | UUID          |
| official_reference        | VARCHAR(150)  |
| assigned_coordinator_id   | UUID          |
| status                    | VARCHAR(40)   |
| visibility                | VARCHAR(20)   |
| created_at                | TIMESTAMPTZ   |
| updated_at                | TIMESTAMPTZ   |
| closed_at                 | TIMESTAMPTZ   |

Case status history, evidence attachments and official responses must be maintained in related tables rather than overwriting the original records.

## 19.8 Mandatory database standards

| Standard       | Requirement                                       |
| -------------- | ------------------------------------------------- |
| Identifiers    | UUID                                              |
| Timestamps     | UTC storage, local display                        |
| Currency       | Decimal and explicit currency                     |
| Geography      | Stable codes and validated relationships          |
| Language       | UTF-8 Unicode                                     |
| Audit          | Sensitive change and access history               |
| Deletion       | Retention-controlled deletion or anonymisation    |
| Security       | Schema-level and application-level restrictions   |
| Search         | Appropriate indexes and Tamil search evaluation   |
| Data migration | Alembic version-controlled migrations             |
| Backup         | Encrypted backups and tested restoration          |
| Scalability    | Partition high-volume event tables when justified |

# 20. API architecture

All APIs should be versioned from the first release.

Base path: `/api/v1`

## 20.1 Authentication and identity APIs

| Method | Endpoint                     | Purpose                    |
| ------ | ---------------------------- | -------------------------- |
| POST   | `/auth/otp/request`          | Request login OTP          |
| POST   | `/auth/otp/verify`           | Verify OTP                 |
| POST   | `/auth/refresh`              | Refresh session            |
| POST   | `/auth/logout`               | Terminate session          |
| GET    | `/users/me`                  | Current user details       |
| PATCH  | `/users/me`                  | Update user                |
| GET    | `/users/me/privacy`          | Privacy preferences        |
| PUT    | `/users/me/privacy`          | Update privacy preferences |
| POST   | `/users/me/deletion-request` | Request account deletion   |

## 20.2 Farmer and community APIs

| Method | Endpoint                    |
| ------ | --------------------------- |
| POST   | `/farmers`                  |
| GET    | `/farmers`                  |
| GET    | `/farmers/{id}`             |
| PATCH  | `/farmers/me`               |
| POST   | `/connections`              |
| PATCH  | `/connections/{id}`         |
| POST   | `/communities`              |
| GET    | `/communities`              |
| GET    | `/communities/{id}`         |
| POST   | `/communities/{id}/join`    |
| GET    | `/communities/{id}/members` |
| POST   | `/communities/{id}/events`  |
| POST   | `/communities/{id}/polls`   |
| POST   | `/posts`                    |
| GET    | `/feed`                     |
| POST   | `/posts/{id}/comments`      |
| POST   | `/posts/{id}/report`        |

## 20.3 Marketplace and welfare APIs

| Method | Endpoint                          |
| ------ | --------------------------------- |
| GET    | `/products/categories`            |
| POST   | `/marketplace/listings`           |
| GET    | `/marketplace/listings`           |
| PATCH  | `/marketplace/listings/{id}`      |
| POST   | `/marketplace/requirements`       |
| GET    | `/marketplace/matches`            |
| POST   | `/marketplace/quotations`         |
| GET    | `/market-prices`                  |
| GET    | `/market-prices/history`          |
| GET    | `/schemes`                        |
| GET    | `/schemes/{id}`                   |
| GET    | `/schemes/recommended`            |
| POST   | `/schemes/{id}/eligibility-check` |
| POST   | `/scheme-applications`            |
| PATCH  | `/scheme-applications/{id}`       |
| GET    | `/government-orders`              |

## 20.4 Additional domain APIs

| Domain                    | Endpoint group            |
| ------------------------- | ------------------------- |
| Grievances                | `/grievances`             |
| Collective demands        | `/demands`                |
| Disaster incidents        | `/incidents`              |
| Compensation              | `/claims`                 |
| Irrigation                | `/water-resources`        |
| Farm management           | `/farms`                  |
| Crop management           | `/crop-seasons`           |
| Livestock                 | `/animals`                |
| Veterinary services       | `/veterinary-services`    |
| Free assistance           | `/assistance`             |
| Weather                   | `/weather`                |
| News                      | `/news`                   |
| Research                  | `/research`               |
| Committee recommendations | `/policy-recommendations` |
| Messaging                 | `/conversations`          |
| Notifications             | `/notifications`          |
| Administration            | `/admin`                  |
| AI assistance             | `/ai`                     |
| WebSocket                 | `/ws/v1`                  |

## 20.5 API behaviour standards

Each API must implement authentication, authorisation, input validation, pagination where appropriate, predictable error responses and request correlation identifiers.

Important create operations should support idempotency to prevent duplicate records when rural internet connectivity causes repeated submissions.

# 21. Event-driven application workflows

The initial modular monolith should publish internal domain events using a transactional outbox. These can later be moved to a message broker if required.

| Event                    | Trigger                           | Automated action                    |
| ------------------------ | --------------------------------- | ----------------------------------- |
| FarmerRegistered         | New user completes registration   | Recommend local communities         |
| ConnectionRequested      | Farmer requests connection        | Notify recipient                    |
| CommunityJoined          | Membership approved               | Update group access                 |
| ProductListed            | New product published             | Match buyer requirements            |
| ProductExpired           | Listing validity ends             | Remove from active results          |
| SchemePublished          | Verified scheme becomes available | Identify relevant farmer profiles   |
| SchemeUpdated            | Eligibility or deadline changes   | Notify saved users                  |
| GrievanceSubmitted       | Farmer raises issue               | Notify coordinator                  |
| DisasterReported         | Incident registered               | Identify relevant relief guidance   |
| ClaimStatusUpdated       | Case progress recorded            | Notify affected farmer              |
| HelpRequested            | Free assistance request created   | Match available offers              |
| WeatherAlertReceived     | Official warning collected        | Notify affected geographic users    |
| VaccinationDue           | Reminder date reached             | Notify livestock owner              |
| ContentReported          | User flags content                | Create moderation case              |
| PrivacyDeletionRequested | Account deletion request          | Initiate retention-aware processing |

# 22. AI architecture and implementation specification

Avoid starting with 20 autonomous agents. Begin with five controlled AI workflows that solve measurable problems.

Tamil / English User Input

Text · Voice · Image · Document

AI Gateway

Authentication · Consent · PII Filtering · Rate Limits

Intent Classifier

Language Processor

Knowledge Retrieval

Deterministic Rule Engine

Scheme Assistant

News Verification

Farmer Matching

Grievance Assistant

Agricultural Knowledge

Weather Explanation

Verification and Safety Layer

Source grounding · Effective dates · Confidence · Human approval

Verified Response with Next Action

## 22.1 AI and non-AI decision matrix

| Use case                         | Recommended implementation                     |
| -------------------------------- | ---------------------------------------------- |
| OTP validation                   | Deterministic application logic                |
| Farmer location search           | SQL and geographic queries                     |
| Farmer verification              | Rules and human verification                   |
| Scheme eligibility               | Rules engine                                   |
| Scheme explanation               | RAG-based LLM                                  |
| Tamil translation                | Evaluated translation model                    |
| Speech recognition               | Speech-to-text model                           |
| Crop disease identification      | Validated computer vision model                |
| Market price comparison          | Deterministic calculations                     |
| Price forecasting                | Statistical or ML model after sufficient data  |
| Similar grievance identification | Semantic search                                |
| News summarisation               | Grounded LLM                                   |
| Government document extraction   | OCR, parsers and structured LLM extraction     |
| Buyer-seller matching            | Filters and ranking algorithms                 |
| Suspicious listings              | Rules followed by ML when labelled data exists |
| Damage estimation                | Structured calculations and expert assessment  |

## 22.2 AI workflow contracts

| Workflow            | Input                        | Output                            | Validation                     |
| ------------------- | ---------------------------- | --------------------------------- | ------------------------------ |
| Scheme extraction   | Official document            | Structured scheme record          | Schema and human review        |
| Scheme matching     | Farmer profile and rules     | Eligibility assessment            | Deterministic conditions       |
| Tamil assistant     | Farmer question              | Grounded Tamil response           | Source references              |
| Grievance assistant | Issue and supporting details | Category and draft representation | Farmer review                  |
| News summariser     | Verified source              | Bilingual summary                 | Fact consistency               |
| Farmer matching     | Search and preferences       | Ranked eligible matches           | Privacy checks                 |
| Crop screening      | Image and crop context       | Possible conditions               | Confidence and expert referral |
| Weather advisory    | Official advisory            | Simplified explanation            | Date and location checks       |

## 22.3 AI evaluation requirements

| Metric                                             | Proposed initial target                             |
| -------------------------------------------------- | --------------------------------------------------- |
| Published scheme source traceability               | 100%                                                |
| Deterministic eligibility rule tests               | 100% pass                                           |
| Unsupported eligibility claims in release test set | Zero                                                |
| Tamil translation quality                          | Reviewed by Tamil-speaking evaluators               |
| Retrieval relevance                                | At least 90% on curated evaluation set              |
| Government document extraction                     | At least 95% field-level accuracy on test documents |
| Sensitive data leakage                             | Zero in defined security test cases                 |
| Harmful agricultural advice                        | Zero in defined release test cases                  |
| Source effective-date validation                   | 100% for published time-sensitive claims            |

These are proposed release quality gates, not claims of achieved model accuracy.

# 23. External data and integration specifications

| Integration                   | Data                              | Initial integration method               | Frequency         |
| ----------------------------- | --------------------------------- | ---------------------------------------- | ----------------- |
| Tamil Nadu Agriculture portal | Schemes and announcements         | Approved feeds or monitored public pages | Daily             |
| Tamil Nadu government orders  | Policy and relief changes         | Document monitoring                      | Daily             |
| AGMARKNET / data.gov.in       | Commodity prices                  | Available API                            | Daily             |
| e-NAM                         | Market information                | Permitted public data or partnership     | As available      |
| IMD                           | Forecasts and warnings            | Authorised feed or official publications | According to feed |
| TNAU                          | Crop advisories                   | Verified knowledge ingestion             | Daily / weekly    |
| Forest Department             | Wildlife compensation policies    | Official document monitoring             | Daily             |
| Animal Husbandry              | Livestock schemes and alerts      | Official sources                         | Daily             |
| ICAR                          | Agricultural research             | Approved publication sources             | Weekly            |
| PIB                           | Government announcements          | Official feed or public monitoring       | Daily             |
| NABARD                        | Rural finance and FPO information | Public information                       | Weekly            |
| Bhashini                      | Tamil speech and translation      | Subject to API access                    | On demand         |
| SMS provider                  | OTP and optional alerts           | Commercial API                           | On demand         |
| Web push                      | Notifications                     | Browser push service                     | Event-based       |
| Payment provider              | Future marketplace payments       | Authorised PSP                           | Future phase      |

External integrations should be implemented through adapters so the provider can be replaced without changing the core application.

Dependency: Government API access, licensing, rate limits and redistribution permissions must be confirmed separately. Do not claim direct government case submission or real-time official application tracking until an authorised integration exists.

# 24. Security and privacy requirements

| ID          | Requirement                                     |
| ----------- | ----------------------------------------------- |
| NFR-SEC-001 | TLS for all external communication              |
| NFR-SEC-002 | Encryption at rest for sensitive information    |
| NFR-SEC-003 | MFA for privileged administrators               |
| NFR-SEC-004 | OTP rate limiting and abuse protection          |
| NFR-SEC-005 | Role and geographic access enforcement          |
| NFR-SEC-006 | Private phone numbers by default                |
| NFR-SEC-007 | Consent-based contact sharing                   |
| NFR-SEC-008 | Malware scanning for uploaded files             |
| NFR-SEC-009 | Short-lived signed URLs for private evidence    |
| NFR-SEC-010 | Audit sensitive record access                   |
| NFR-SEC-011 | Prevent insecure direct object references       |
| NFR-SEC-012 | Protect against XSS, CSRF and injection         |
| NFR-SEC-013 | Secrets management                              |
| NFR-SEC-014 | Dependency vulnerability scanning               |
| NFR-SEC-015 | Backup and disaster recovery                    |
| NFR-SEC-016 | User account deletion and correction            |
| NFR-SEC-017 | Privacy notices in Tamil and English            |
| NFR-SEC-018 | Restrict bulk farmer contact export             |
| NFR-SEC-019 | Content moderation and appeal workflow          |
| NFR-SEC-020 | AI prompt injection and data leakage protection |

### Important data privacy decision

Farmer participation in associations, collective demands and grievance campaigns can expose sensitive personal circumstances.

The system must not create political affiliation scores, publicly rank farmers by protest participation or share community membership information with unrelated commercial or government users.

# 25. Non-functional requirements

These are engineering targets for the pilot, subject to infrastructure and budget validation.

| Category                 | Target                                                     |
| ------------------------ | ---------------------------------------------------------- |
| Initial user capacity    | 10,000 registered users                                    |
| Concurrent usage         | 500 active users under load testing                        |
| API latency              | p95 under 500 ms for standard database operations          |
| Directory search         | Under two seconds for pilot dataset                        |
| Message delivery         | Under two seconds while connected, under normal conditions |
| Availability             | 99.5% monthly pilot target                                 |
| Mobile responsiveness    | Support common low-cost smartphone screen sizes            |
| Accessibility            | WCAG 2.2 AA target                                         |
| Language coverage        | Tamil and English for all core screens                     |
| Offline capability       | Cached information and queued drafts                       |
| Recovery point objective | One hour for production pilot                              |
| Recovery time objective  | Four hours for production pilot                            |
| Scaling                  | Horizontal API scaling                                     |
| Observability            | Logs, metrics, tracing and alerts                          |
| Maintainability          | Modular domain structure                                   |
| Browser support          | Current major mobile and desktop browsers                  |

# 26. Engineering repository structure

A monorepo will simplify the initial AI-assisted development workflow.

```
uzhavar-uravu/
│
├── apps/
│   ├── web/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   ├── farmers/
│   │   │   │   ├── communities/
│   │   │   │   ├── feed/
│   │   │   │   ├── messaging/
│   │   │   │   ├── marketplace/
│   │   │   │   ├── schemes/
│   │   │   │   ├── grievances/
│   │   │   │   ├── disaster/
│   │   │   │   ├── irrigation/
│   │   │   │   ├── farms/
│   │   │   │   ├── livestock/
│   │   │   │   ├── assistance/
│   │   │   │   ├── news/
│   │   │   │   └── admin/
│   │   │   ├── components/
│   │   │   ├── layouts/
│   │   │   ├── services/
│   │   │   ├── hooks/
│   │   │   └── locales/
│   │   │       ├── ta.json
│   │   │       └── en.json
│   │   └── tests/
│   │
│   └── mobile/                 # Future release
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── identity/
│   │   ├── geography/
│   │   ├── farmers/
│   │   ├── communities/
│   │   ├── social/
│   │   ├── messaging/
│   │   ├── marketplace/
│   │   ├── welfare/
│   │   ├── grievances/
│   │   ├── disaster/
│   │   ├── irrigation/
│   │   ├── cultivation/
│   │   ├── livestock/
│   │   ├── assistance/
│   │   ├── knowledge/
│   │   ├── finance/
│   │   ├── governance/
│   │   ├── integrations/
│   │   └── workers/
│   ├── migrations/
│   └── tests/
│
├── intelligence/
│   ├── workflows/
│   ├── retrieval/
│   ├── prompts/
│   ├── rules/
│   ├── guardrails/
│   └── evaluations/
│
├── packages/
│   ├── ui/
│   ├── api-client/
│   ├── shared-types/
│   └── translations/
│
├── data/
│   ├── masters/
│   ├── synthetic/
│   ├── fixtures/
│   └── source-registry/
│
├── infrastructure/
│   ├── docker/
│   ├── monitoring/
│   └── deployment/
│
├── docs/
│   ├── requirements/
│   ├── architecture/
│   ├── api/
│   ├── security/
│   └── testing/
│
├── docker-compose.yml
├── .env.example
├── README.md
└── AGENTS.md
```

# 27. Tamil Nadu master data requirements

The quality of the master data will determine whether the application can operate across districts.

| Master category          | Required data                                              |
| ------------------------ | ---------------------------------------------------------- |
| Administrative geography | States, districts, taluks, blocks, panchayats and villages |
| Agricultural geography   | Agro-climatic zones and cultivation regions                |
| Crops                    | Crop names, Tamil names, categories and varieties          |
| Animals                  | Species, breeds and production categories                  |
| Products                 | Agricultural commodity categories                          |
| Measurement units        | Kg, quintal, tonne, litre, acre, hectare                   |
| Farming types            | Traditional, organic, natural, commercial, integrated      |
| Farmer categories        | Owner, tenant, leaseholder, worker                         |
| Organisations            | Associations, FPOs, cooperatives and NGOs                  |
| Government departments   | Central, state and district authorities                    |
| Government schemes       | Scheme definitions and versions                            |
| Agricultural markets     | Regulated markets and procurement centres                  |
| Services                 | Machinery, labour, veterinary and technical services       |
| Damages                  | Crop and livestock damage categories                       |
| Grievances               | Issue categories and routing rules                         |
| Water resources          | Reservoirs, rivers, canals, lakes and tanks                |
| Languages                | Tamil, English and future regional languages               |
| News sources             | Official and verified agricultural publications            |

Use official Local Government Directory codes where applicable. Do not rely on manually entered district and village names as the only identifiers.

## 27.1 Demonstration data requirements

For the initial PoC, generate fictional data across Tamil Nadu to demonstrate all major workflows.

| Entity                | Proposed seed records |
| --------------------- | --------------------- |
| Farmer profiles       | 1,000                 |
| Farmer associations   | 50                    |
| Communities           | 100                   |
| Community posts       | 500                   |
| Agricultural products | 250                   |
| Marketplace listings  | 300                   |
| Buyer requirements    | 100                   |
| Free service offers   | 100                   |
| Assistance requests   | 75                    |
| Crop master records   | 100                   |
| Livestock records     | 200                   |
| Farmer grievances     | 150                   |
| Disaster incidents    | 100                   |
| Compensation cases    | 75                    |
| Expert profiles       | 50                    |
| Demonstration chats   | 100 conversations     |

Synthetic profiles, transactions and case records must be clearly labelled. Government scheme records used in public demonstrations should either be verified or explicitly marked as examples.

# 28. Quality assurance strategy

| Test category           | Coverage                                      |
| ----------------------- | --------------------------------------------- |
| Unit testing            | Domain services and business rules            |
| Integration testing     | Database, messaging and external adapters     |
| API testing             | Validation, pagination and response contracts |
| End-to-end testing      | Complete farmer and administrator journeys    |
| Security testing        | Authentication and access control             |
| Privacy testing         | Contact visibility and consent                |
| Tamil language testing  | Translation, Unicode, fonts and search        |
| Accessibility testing   | Keyboard usage, contrast and screen readers   |
| Mobile testing          | Responsive and low-bandwidth experience       |
| Performance testing     | Search, feed and concurrent messaging         |
| AI evaluation           | Grounding, factuality and safety              |
| Recovery testing        | Backup and restore                            |
| User acceptance testing | Farmers, community leaders and coordinators   |

## 28.1 Critical end-to-end test scenarios

| ID     | Scenario                                                             | Expected result                         |
| ------ | -------------------------------------------------------------------- | --------------------------------------- |
| E2E-01 | Tenant farmer registers in Tamil                                     | Account successfully created            |
| E2E-02 | Farmer searches mango growers                                        | Relevant permitted profiles returned    |
| E2E-03 | Farmer requests connection                                           | Recipient receives request              |
| E2E-04 | Farmer joins water conservation group                                | Membership rules enforced               |
| E2E-05 | Farmer creates produce listing                                       | Searchable listing published            |
| E2E-06 | Buyer creates matching requirement                                   | Relevant sellers identified             |
| E2E-07 | Farmer offers free seedlings                                         | Assistance offer discoverable           |
| E2E-08 | New scheme is verified and published                                 | Relevant notifications generated        |
| E2E-09 | Scheme deadline changes                                              | Version retained and users notified     |
| E2E-10 | Farmer reports wildlife damage                                       | Incident case created                   |
| E2E-11 | Coordinator prepares collective petition                             | Farmer review required                  |
| E2E-12 | Farmer registers cow vaccination                                     | Reminder created                        |
| E2E-13 | District administrator accesses another district's restricted record | Access denied                           |
| E2E-14 | Unconnected user requests private phone number                       | Consent required                        |
| E2E-15 | AI receives unsupported scheme question                              | Uncertainty disclosed                   |
| E2E-16 | Internet disconnects during submission                               | Draft retained without duplicate record |
| E2E-17 | User requests account deletion                                       | Controlled deletion process initiated   |

# 29. Development roadmap and sprint backlog

Assuming two-week sprints and a small team of four to six engineers.

## Product delivery phases

Foundation

Sprints 1–2

Farmer directory

Sprints 3–4

Community and chat

Sprints 5–6

Marketplace and help

Sprints 7–8

Schemes and weather

Sprints 9–10

Rights and relief

Sprints 11–12

Farm and livestock

Sprints 13–14

AI and pilot hardening

Sprints 15–16

Indicative 16-sprint roadmap. Parallel development may reduce elapsed time.

## 29.1 Sprint-wise implementation

| Sprint | Deliverables                                                       |
| ------ | ------------------------------------------------------------------ |
| S01    | Repository, database, design system, authentication                |
| S02    | Geography masters, roles, permissions, Tamil translation framework |
| S03    | Farmer registration, profile and farm classification               |
| S04    | Directory search, connections, contact privacy                     |
| S05    | Communities, associations, membership                              |
| S06    | Social feed, private and group messaging                           |
| S07    | Product master, marketplace and buyer requirements                 |
| S08    | Free services, resource matching and market prices                 |
| S09    | Government scheme registry and scheme verification                 |
| S10    | News ingestion, weather, notifications                             |
| S11    | Grievances, collective demands and petitions                       |
| S12    | Disaster reporting and compensation tracker                        |
| S13    | Farm diary, irrigation and farm accounting                         |
| S14    | Livestock profiles, vaccination and veterinary services            |
| S15    | Tamil AI assistant, RAG and scheme extraction                      |
| S16    | Security, performance, UAT and operational readiness               |

# 30. India expansion architecture

The application should not contain Tamil Nadu-specific logic embedded inside core business services.

| Component             | Tamil Nadu release        | India expansion                     |
| --------------------- | ------------------------- | ----------------------------------- |
| Language              | Tamil, English            | Additional regional languages       |
| Geography             | Tamil Nadu hierarchy      | Configurable state hierarchies      |
| Schemes               | Tamil Nadu and central    | State-specific scheme registries    |
| Administration        | State and district admins | Federated state administrations     |
| Crops                 | Tamil Nadu master         | National crop and variety catalogue |
| Markets               | Tamil Nadu markets        | State and national markets          |
| Wildlife compensation | Tamil Nadu rules          | Jurisdiction-specific rules         |
| Livestock             | Tamil Nadu breed focus    | National breed database             |
| Legal compliance      | Tamil Nadu and central    | State-specific legal variations     |
| Weather               | Tamil Nadu coverage       | All India coverage                  |

India Farmers Network

Common technology and national services

Tamil Nadu

TamilInitial launch

Karnataka

KannadaFuture expansion

Andhra Pradesh

TeluguFuture expansion

Kerala

MalayalamFuture expansion

Maharashtra

MarathiFuture expansion

Other States

Regional languagesFuture expansion

State → District → Local Administration → Village → Farmer

# 31. Engineering specification document inventory

Maintain separate version-controlled specification files rather than asking an AI coding agent to implement the entire application from a single long prompt.

| Document | Filename                     | Purpose                                  |
| -------- | ---------------------------- | ---------------------------------------- |
| DOC-00   | `MASTER-INDEX.md`            | Document relationships and scope         |
| DOC-01   | `PRODUCT-VISION-BRD.md`      | Business requirements                    |
| DOC-02   | `FUNCTIONAL-REQUIREMENTS.md` | Module-level features                    |
| DOC-03   | `SYSTEM-ARCHITECTURE.md`     | Architecture and technology              |
| DOC-04   | `DATABASE-SPECIFICATION.md`  | Tables and relationships                 |
| DOC-05   | `API-CONTRACTS.md`           | API specifications                       |
| DOC-06   | `IDENTITY-RBAC.md`           | User access management                   |
| DOC-07   | `FARMER-DIRECTORY.md`        | Farmer registration and networking       |
| DOC-08   | `COMMUNITY-SOCIAL-CHAT.md`   | Social platform requirements             |
| DOC-09   | `MARKETPLACE.md`             | Commerce and trading                     |
| DOC-10   | `GOVERNMENT-SCHEMES.md`      | Welfare and policy intelligence          |
| DOC-11   | `GRIEVANCE-RELIEF.md`        | Farmer rights and compensation           |
| DOC-12   | `FARM-WATER-LIVESTOCK.md`    | Agricultural operations                  |
| DOC-13   | `MUTUAL-ASSISTANCE.md`       | Free services and support                |
| DOC-14   | `AI-WORKFLOWS-ML.md`         | AI agents and ML requirements            |
| DOC-15   | `EXTERNAL-INTEGRATIONS.md`   | Government and external data             |
| DOC-16   | `UI-UX-SCREEN-INVENTORY.md`  | Screens and design system                |
| DOC-17   | `SECURITY-PRIVACY.md`        | Legal and cybersecurity                  |
| DOC-18   | `QA-TEST-STRATEGY.md`        | Test cases and quality gates             |
| DOC-19   | `MASTER-DATA-SEED.md`        | Master and synthetic data                |
| DOC-20   | `DEVOPS-DEPLOYMENT.md`       | Deployment infrastructure                |
| DOC-21   | `SPRINT-BACKLOG.md`          | Development execution                    |
| DOC-22   | `INDIA-EXPANSION.md`         | National scaling                         |
| DOC-23   | `POLICY-SOURCE-REGISTRY.md`  | Scheme and committee source verification |

# 32. Master prompt for Claude Code, Codex or Antigravity

Copy the following prompt into the coding environment to initiate Phase 1.

# PROJECT: UZHAVAR URAVU - INTEGRATED FARMERS NETWORK

## ROLE

Act as a cross-functional product engineering team consisting of:

- Product Manager
- Agricultural Domain Expert
- Business Analyst
- Solution Architect
- React Frontend Architect
- Python Backend Architect
- Database Engineer
- AI/ML Engineer
- Tamil Language UX Specialist
- Legal and Data Privacy Specialist
- Cybersecurity Engineer
- QA Automation Engineer
- DevOps Engineer

## PRODUCT OBJECTIVE

Build a production-oriented, Tamil Nadu-first farmers networking platform called Uzhavar Uravu (உழவர் உறவு), designed for future expansion across India.

The platform must connect farmers, agricultural associations, FPOs, buyers, sellers, experts, government information sources, livestock owners and voluntary service providers.

It must not be a static dashboard. Build functional workflows, persistent data, role-based access, verified information management and actionable user journeys.

## TECHNOLOGY STACK

- React + TypeScript + Vite
- Tailwind CSS + reusable UI components
- React Router
- TanStack Query
- Python FastAPI
- SQLAlchemy 2
- Pydantic
- PostgreSQL
- PostGIS
- Alembic
- Redis when needed
- WebSocket messaging
- Docker Compose
- Pytest
- Vitest
- Playwright
- Tamil and English internationalisation

Design APIs for future React Native mobile application integration.

## DEVELOPMENT INSTRUCTIONS

1. Inspect the existing repository before making changes.
2. Identify existing features, dependencies and reusable components.
3. Preserve functioning features and avoid unnecessary rewrites.
4. Create a modular architecture with clear domain boundaries.
5. Create version-controlled requirements and architecture specification files.
6. Create database migrations and synthetic demonstration data.
7. Implement backend APIs before connecting frontend workflows.
8. Implement permissions on the server, not only in frontend navigation.
9. Add automated tests for every critical workflow.
10. Update documentation and the implementation status after each milestone.

## PHASE 1 SCOPE

Implement only the following modules first:

### A. Authentication and Administration

- Mobile OTP authentication with a clearly labelled local development mock provider.
- Farmer, buyer, community administrator, district administrator and super administrator roles.
- Geographic access restrictions.
- Login, logout and session management.
- User profile and privacy settings.

### B. Tamil Nadu Geographic Master

- State.
- District.
- Taluk.
- Block.
- Panchayat.
- Village.
- Validated geographic relationships.
- Configurable geographic structure for future states.

### C. Farmer Registration

- Tamil or English language selection.
- Farmer category selection.
- Personal profile.
- Agricultural profile.
- Crop details.
- Livestock information.
- Farm resources.
- Community interests.
- Profile visibility.
- Verification status.

Land ownership must not be mandatory for farmer registration.

### D. Farmer Directory

- Search by farmer name, district, village, crop, livestock and agricultural interests.
- Filter farmers by category and verification level.
- View permitted farmer profile information.
- Send and accept connection requests.
- Follow farmers.
- Request contact information.
- Block and report users.

Contact numbers must be private by default.

### E. Community Management

- Create and discover agricultural communities.
- Public and private membership.
- Community categories.
- Community administrators.
- Join, leave and approve membership.
- Community posts and announcements.
- Membership and moderation controls.

### F. Farmer Dashboard

Display actual database-backed information:

- Nearby registered farmers.
- Relevant agricultural communities.
- Connection requests.
- Latest community posts.
- Agricultural profile summary.
- Important notifications.
- Future module navigation clearly marked as planned where not implemented.

## USER EXPERIENCE

- Tamil-first interface with English language switching.
- Light background.
- Forest green, yellow and earthy brown visual identity.
- Responsive desktop and mobile layouts.
- Large readable Tamil typography.
- Simple registration forms.
- Accessible controls.
- Low-bandwidth-friendly screens.

Do not use hardcoded dashboard numbers when database-backed data can be calculated.

## DATA AND SECURITY

- Use synthetic farmer identities and fictional phone numbers for development.
- Clearly distinguish demonstration data from verified public information.
- Do not collect real Aadhaar numbers.
- Do not expose private contact information through public APIs.
- Validate every user input.
- Prevent unauthorised cross-district access.
- Add audit records for administrative actions.
- Use environment variables for secrets.
- Prevent OTP abuse and insecure direct object references.
- Implement consent-based information sharing.

## FUTURE MODULES

Design extension points for:

- Social feed and messaging.
- Agricultural marketplace.
- Free services and resource exchange.
- Government schemes.
- Agricultural news.
- Weather.
- Farmer grievances.
- Collective demands.
- Disaster compensation.
- Water conservation.
- Crop management.
- Livestock services.
- Financial welfare.
- Tamil AI assistant.
- National expansion.

Do not implement all future modules during Phase 1.

## REQUIRED DELIVERABLES

- Architecture overview.
- Repository structure.
- Database ER diagram.
- Database migrations.
- OpenAPI specification.
- Working web application.
- Working backend APIs.
- Synthetic seed dataset.
- Role-based dashboards.
- Automated tests.
- Docker Compose configuration.
- Local installation instructions.
- Security checklist.
- Implementation status document.

## DEFINITION OF DONE

A user must be able to register, log in, select Tamil or English, create a farmer profile, search other farmers, request a connection, join a community and publish a community post.

An authorised administrator must be able to manage permitted users and communities without accessing confidential private data.

All critical workflows must have automated tests.

Do not mark a feature complete merely because its frontend screen exists. A feature is complete only when UI, API, database persistence, permissions, validation and tests are working.

Begin with a repository assessment and implementation plan. Then implement Phase 1 in small, independently testable increments.

# 33. Final recommended scope

The complete application has a large product scope. For the first operational release, focus on these eight capabilities.

## MVP release checklist

0 of 8

Authentication, geography and role-based administration

Farmer registration and searchable contact directory

Farmer associations and interest-based communities

Tamil and English social feed and messaging

Agricultural marketplace and buyer requirements

Free services and mutual assistance

Verified government schemes, news and weather

Privacy, security and platform moderation

&#x20;Copy MVP checklist

## 34. Recommended implementation decisions

| Decision               | Recommendation                          | Reason                                                        |
| ---------------------- | --------------------------------------- | ------------------------------------------------------------- |
| First platform         | Responsive PWA                          | Lower development cost and immediate mobile access            |
| Backend                | Modular monolith                        | Simpler development and operations                            |
| Initial database       | PostgreSQL                              | Reliable relational and geographic data                       |
| Farmer identity        | Mobile OTP                              | Accessible onboarding                                         |
| Marketplace            | Discovery and direct negotiation        | Avoid premature payment complexity                            |
| Government integration | Verified information and official links | No dependency on restricted APIs                              |
| AI implementation      | Controlled RAG and rule-based workflows | Reduce hallucination risk                                     |
| Farmer privacy         | Restricted contact directory            | Prevent spam and commercial misuse                            |
| Pilot location         | Dharmapuri and Krishnagiri              | Validate networking, horticulture and water-related use cases |
| National expansion     | Configurable state architecture         | Avoid rebuilding core services                                |

Current deliverable status: BRD, functional requirements, 110-screen inventory, conceptual database specification, API inventory, AI architecture, security requirements, testing strategy and development prompt are defined.

These are design specifications, not an implemented application. The technology choices, pilot locations, delivery targets and synthetic data volumes are proposed assumptions. Detailed government scheme verification, official data acquisition, field interviews and regulatory assessment remain necessary before public launch.

The next development milestone should be DOC-07: Farmer Directory and Networking, implemented as a fully functional web application with authentication, Tamil Nadu geographic master data, farmer profiles, search, connections and community membership.