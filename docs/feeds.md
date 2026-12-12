# BRD: UZHAVAR EXCHANGE & AGRICULTURAL EXPERT NETWORK

Document ID: DOC-26-UZHAVAR-EXCHANGE

Version: 1.0

Parent Application: Uzhavar Uravu

Module Type: New primary page with integrated submodules.

Suggested Route: /uzhavar-exchange

Initial Geography: Tamil Nadu

Future Geography: All India

Languages: Tamil and English

Development Environment: Google Antigravity IDE

Priority: P0

# 1. PRODUCT OBJECTIVE

Build a new Uzhavar Exchange page within the existing Uzhavar Uravu application.

The page must combine:

A. Facebook-style agricultural community feed.

B. Agricultural produce and buyer exchange.

C. Shared transportation and logistics matching.

D. Voice-first posting for farmers who cannot type or read.

E. Agricultural expert directory.

F. Ask an Expert agricultural problem-solving network.

G. Seed producers, nursery owners and plant service providers.

The platform must help farmers exchange produce, find buyers, reduce transportation costs, discover agricultural experts and obtain practical farming advice.

Do not build another generic social media application.

The primary objective is to solve actual agricultural problems.

# 2. ACT AS A MULTIDISCIPLINARY PRODUCT TEAM

Act as:

- Senior Product Manager.
- Agricultural Domain Expert.
- Agricultural Marketing Specialist.
- Agricultural Supply Chain Specialist.
- Rural Logistics Expert.
- Agricultural Extension Specialist.
- Horticulture Specialist.
- Plant Pathology Specialist.
- Soil Science Specialist.
- Seed Production Specialist.
- Nursery Management Specialist.
- Tamil Language UX Specialist.
- Accessibility Specialist.
- AI/ML Architect.
- GIS and Location Intelligence Architect.
- Frontend Architect.
- Backend Engineer.
- Database Engineer.
- Cybersecurity Engineer.
- QA Engineer.

Think through actual farmer workflows before implementation.

# 3. FIRST INSPECT THE EXISTING APPLICATION

Before coding:

1. Inspect the complete existing Uzhavar Uravu repository.
2. Understand the existing authentication and farmer directory.
3. Identify the existing marketplace and product listing functionality.
4. Identify existing social feed and community functionality.
5. Identify messaging and notification services.
6. Identify the existing Tamil and English translation architecture.
7. Identify location and map components.
8. Identify existing media upload and voice capabilities.
9. Identify Jobs & Services and Legal Services integrations.
10. Identify existing API and database patterns.

Reuse existing components.

Do not introduce duplicate user accounts, geographic masters, messaging systems or product catalogues.

Create DOC-26-UZHAVAR-EXCHANGE.md in the existing specification directory.

# 4. ADD NEW NAVIGATION

Add one primary navigation item:

UZHAVAR EXCHANGE | உழவர் பரிமாற்றம்

Route:

/uzhavar-exchange

Provide these five tabs:

1. Community Feed.
2. Produce & Buyers.
3. Shared Transport.
4. Ask an Expert.
5. Experts & Nurseries.

Provide My Posts as a separate accessible section.

Use one page with tabs and reusable components.

# 5. COMMUNITY FEED

Build a Facebook-style community feed.

Support these post types:

- I Have Produce.
- I Need Buyers.
- I Need Products.
- I Have Seeds.
- I Have Plants.
- I Need Transport.
- Share Transport.
- Vehicle Available.
- Need Storage.
- Have Storage.
- Need Agricultural Service.
- Offer Agricultural Service.

Every post must have a category, location, date, owner and relevant details.

Provide:

- Interested.
- Offer Price.
- Ask Question.
- Join Transport.
- Contact.
- Save.
- Share.
- Report.

Feed filters:

- All.
- Nearby.
- Following.
- Latest.
- Produce.
- Buyers.
- Transport.
- Seeds and Plants.
- Services.

Do not make engagement metrics the main feature.

Prioritise relevant agricultural matches.

# 6. VOICE-FIRST POSTING

This is a mandatory core feature.

Farmers must be able to create posts without typing.

Implement:

1. Audio recording.
2. Tamil speech recognition.
3. English speech recognition.
4. Regional Tamil speech support.
5. Automatic language detection.
6. Agricultural terminology recognition.
7. Quantity extraction.
8. Crop and product extraction.
9. Price extraction.
10. Date extraction.
11. District and taluk extraction.
12. Destination extraction.
13. Post category identification.
14. Structured information generation.
15. Tamil voice read-back.
16. Voice-based confirmation.
17. Automatic post creation.

Example:

Farmer says:

"என்னிடம் ஆயிரம் கிலோ தக்காளி உள்ளது. தர்மபுரி மாவட்டம் காரிமங்கலத்தில் இருக்கிறது. ஓசூர் சந்தைக்கு கொண்டு செல்ல வாகனம் தேவை."

Expected structured output:

Post type: Need Transport.

Produce: Tomato.

Quantity: 1,000 kg.

District: Dharmapuri.

Taluk: Karimangalam.

Destination: Hosur.

Requirement: Shared or independent transportation.

If the AI cannot identify an essential field, ask the farmer to clarify.

Never invent quantities, prices, destinations or locations.

Do not publish an uncertain transcription without confirmation.

Preserve the original audio if the farmer consents.

Support audio-only posts where speech recognition fails.

Provide text-to-speech for users who cannot read.

Provide large controls and a simple confirmation interface.

# 7. GEOGRAPHIC MASTER

Implement the complete Tamil Nadu geographic directory.

Do not hardcode locations.

Use authoritative geographic masters and unique government codes.

IMPORTANT:

Maintain separate geographic hierarchies.

Revenue:

State > District > Taluk > Firka > Revenue Village.

Rural local government:

State > District > Development Block > Village Panchayat > Habitation.

Maintain relationships between revenue and local-government locations.

Use:

- LGD codes.
- Government district masters.
- Revenue taluk masters.
- Rural development block masters.
- Village Panchayat masters.
- Habitation masters.
- Tamil and English names.

Support all current Tamil Nadu districts.

The system must support future district and administrative boundary changes.

Build a geographic administration screen to update masters without code changes.

# 8. LOCATION AND MAP

Provide:

- GPS-based location detection with permission.
- Manual location selection.
- Interactive map.
- Draggable location marker.
- Pickup location.
- Destination.
- Distance calculation.
- Nearby post discovery.
- Nearby markets.
- Nearby experts.
- Nearby transport providers.

Use the existing map provider if available.

Do not expose precise farm coordinates in public posts.

Public users should see village or approximate location.

Exact pickup details must only be shared with authorised participants after consent.

Allow location correction before publication.

# 9. PRODUCE AND BUYER EXCHANGE

Create structured produce listings.

Fields:

- Crop or produce name.
- Variety.
- Quantity.
- Unit.
- Quality or grade.
- Harvest date.
- Availability period.
- Expected price.
- Negotiable price.
- District.
- Taluk.
- Village.
- Pickup location.
- Photographs.
- Optional voice description.

Support kg, quintal, tonne, bag, crate, bundle and other configurable units.

Allow buyers to post requirements.

Example:

A farmer has 1,000 kg of tomatoes.

Another buyer needs 2,000 kg.

Allow them to negotiate and agree on quantity and price.

Support partial quantity allocation.

Prevent the same available quantity from being confirmed with multiple buyers.

Maintain listing status:

- Draft.
- Open.
- Partially Matched.
- Matched.
- Sold.
- Expired.
- Cancelled.

Do not introduce payment escrow in the initial release.

Use existing messaging for negotiation.

# 10. SHARED TRANSPORTATION

This is a critical feature.

Support three independent workflows:

A. Farmer needs a vehicle.

B. Vehicle owner has spare capacity.

C. Farmer wants to share an existing vehicle with other farmers.

Capture:

- Vehicle type.
- Total capacity.
- Available capacity.
- Current load.
- Pickup location.
- Destination.
- Intermediate stops.
- Route.
- Departure date.
- Expected arrival.
- Total vehicle rent.
- Loading charges.
- Unloading charges.
- Weight or volume.
- Per-unit estimated sharing cost.
- Driver or vehicle provider verification.
- Vehicle registration and applicable transport credentials.
- Contact preferences.

Implement matching based on:

- Nearby pickup.
- Common destination.
- Compatible route.
- Departure date.
- Available vehicle capacity.
- Vehicle type.
- Cargo compatibility.

Allow partial bookings.

Example:

A 5-tonne vehicle has 2 tonnes occupied and 3 tonnes available.

Three nearby farmers can reserve the remaining capacity.

Prevent overbooking through transactional backend validation.

Calculate estimated transport cost sharing.

Allow participants to agree on the final allocation.

Support cancellation and capacity release.

Do not implement a complex transport ERP or fleet management system in this phase.

The platform is a matching and coordination service.

# 11. AGRICULTURAL EXPERT NETWORK

Create an expert directory.

Categories:

- Coconut.
- Mango.
- Banana.
- Paddy.
- Vegetables.
- Horticulture.
- Organic farming.
- Soil science.
- Plant pathology.
- Pest management.
- Irrigation.
- Seed production.
- Nursery management.
- Grafting.
- Floriculture.
- Sericulture.
- Fisheries.
- Animal husbandry.
- Poultry.
- Agricultural machinery.
- Post-harvest management.
- Marketing.
- Food processing.

Support:

- Agricultural scientists.
- KVK specialists.
- Veterinary professionals.
- Progressive farmers.
- Experienced cultivators.
- Seed producers.
- Nursery owners.
- Retired agricultural professionals.
- Agricultural entrepreneurs.
- Volunteers.

Allow multiple areas of expertise.

# 12. EXPERT PROFILE

Capture:

- Name.
- Profile photograph.
- Profile category.
- District.
- Taluk.
- Village.
- Primary expertise.
- Secondary expertise.
- Crops handled.
- Years of experience.
- Qualifications.
- Institution affiliation.
- Professional registration, where applicable.
- Supporting documents.
- Practical experience notes.
- Service radius.
- Languages.
- Online availability.
- Farm visit availability.
- Free or paid services.
- Service pricing.
- Contact preferences.

Implement separate verification levels:

- Identity verified.
- Qualification verified.
- Professional registration verified.
- Institution verified.
- Practical experience reviewed.
- Community contributor.

Do not display unverified contributors as qualified scientists or professionals.

# 13. ASK AN EXPERT

Build an agricultural question-and-answer system.

Farmers can submit:

- Text.
- Voice.
- Photographs.
- Videos.
- Documents.

Automatically classify the question by crop, location and problem category.

Example:

A coconut farmer reports poor coconut quality and insect attacks.

The application should collect:

- Crop.
- Variety.
- Tree age.
- District.
- Taluk.
- Village.
- Problem description.
- Symptoms.
- Affected area.
- Irrigation details.
- Soil information.
- Previous treatments.
- Photos and videos.
- Problem duration.

Allow farmers to skip information they do not know.

Notify relevant experts.

Support:

- Expert responses.
- Follow-up questions.
- Supporting photographs.
- Field visit requests.
- Laboratory testing referrals.
- Expert recommendations.
- Source references.
- Farmer feedback.

Allow multiple experts to contribute.

Keep preliminary advice separate from verified field diagnosis.

Do not allow AI to prescribe pesticides or treatment doses without authoritative verification.

# 14. SEED AND NURSERY NETWORK

Create a dedicated directory for:

- Traditional seed producers.
- Vegetable seed producers.
- Paddy seed producers.
- Coconut nurseries.
- Mango nurseries.
- Banana planting material.
- Fruit nurseries.
- Tree nurseries.
- Grafting specialists.
- Organic input producers.
- Free seed volunteers.

Capture:

- Product.
- Crop.
- Variety.
- Quantity.
- Price.
- Free or paid.
- Location.
- Availability.
- Germination information, where applicable.
- Certification.
- Lot or batch details.
- Photographs.
- Pickup or delivery.

Provide seed exchange and free seed sharing.

Apply relevant commercial seed and planting-material compliance requirements.

# 15. OFFICIAL AGRICULTURAL KNOWLEDGE INTEGRATION

Provide integration points for:

- TNAU.
- ICAR.
- KVKs.
- TANUVAS.
- Tamil Nadu Agriculture Department.
- Horticulture Department.
- Agricultural Engineering Department.
- Agricultural Marketing Department.
- Soil testing laboratories.
- Seed certification authorities.

Create an institutional expert directory.

Preserve the distinction between:

Official institution expert.

Verified professional.

Experienced progressive farmer.

Community volunteer.

Do not falsely imply that a community contributor represents a government institution.

# 16. MARKET AND AGRICULTURAL DATA

Create integration-ready components for:

- Uzhavar Sandhai prices.
- Regulated market prices.
- eNAM.
- FPO networks.
- Collection centres.
- Cold storage.
- Wholesale markets.
- Logistics providers.

Display official market prices with their source and publication date.

Display farmer-posted asking prices separately.

Do not invent live market prices.

Use permitted APIs or official published data sources.

Do not scrape restricted systems.

# 17. ADMINISTRATION

Create an administration workspace for:

- Post moderation.
- Category management.
- Geographic master management.
- Expert verification.
- Seed and nursery verification.
- Transport provider verification.
- Fraud reports.
- Duplicate posts.
- Fake product reports.
- User complaints.
- Institutional directory management.

Provide aggregate analytics:

- Produce available by district.
- Buyer demand by crop.
- Unmatched produce.
- Transport demand.
- Available vehicle capacity.
- Shared transport matches.
- Expert requests.
- Pending agricultural questions.
- Active experts.
- Seed and nursery availability.
- Free services provided.

Do not expose private farmer information to general administrators.

# 18. DATABASE

Create modular tables using existing application conventions.

Suggested tables:

exchange_posts

exchange_post_categories

produce_listings

buyer_requirements

transport_requests

transport_offerings

transport_routes

transport_allocations

transport_bookings

agri_products

agri_product_offerings

expert_profiles

expert_specialisations

expert_credentials

expert_availability

expert_service_offerings

farmer_queries

farmer_query_media

expert_responses

expert_response_references

farm_visit_requests

location_master

location_relationships

market_master

post_interactions

post_reports

Reuse existing:

- Users.
- Farmer profiles.
- Authentication.
- Geography.
- Media storage.
- Messaging.
- Notifications.
- Audit logs.

Create migrations, indexes, foreign keys and appropriate transaction constraints.

# 19. API

Base route:

/api/v1/exchange

Suggested endpoints:

GET /posts

POST /posts

GET /posts/{id}

PATCH /posts/{id}

POST /posts/{id}/interactions

POST /produce

GET /produce

POST /buyers/requirements

POST /transport/requests

POST /transport/offerings

GET /transport/matches

POST /transport/allocations

POST /transport/bookings

POST /experts

GET /experts

GET /experts/{id}

POST /experts/credentials

POST /queries

GET /queries

GET /queries/{id}

POST /queries/{id}/responses

POST /queries/{id}/followups

POST /farm-visits

GET /locations

GET /markets

POST /voice/transcribe

POST /voice/extract

POST /voice/confirm

Use appropriate authentication, authorisation and ownership validation.

# 20. UI DESIGN

Preserve the existing Uzhavar Uravu visual system.

Requirements:

- Light background.
- Green and earthy colours.
- Tamil and English.
- Mobile-first responsive design.
- Large touch targets.
- Simple icons.
- Clear post categories.
- Short descriptions.
- Image-first cards.
- Voice playback.
- Minimal form fields.
- Accessible controls.
- Low-bandwidth support.
- Fast loading.

The feed should look like a practical agricultural community, not an administrative dashboard.

Avoid lengthy text in cards.

Show the actual information farmers need:

What is available?

What is required?

How much?

Where?

When?

What is the price?

How can I respond?

# 21. SECURITY AND TRUST

Implement:

- Verified mobile accounts.
- Consent-based location.
- Approximate public location.
- Private exact pickup details.
- Spam protection.
- Duplicate post detection.
- Fraud reporting.
- Expert credential verification.
- Transport provider verification.
- Seed and nursery compliance checks.
- Secure private messaging.
- Media upload restrictions.
- User blocking.
- Moderation workflows.
- Audit logging.

Do not guarantee product quality, transportation availability or expert advice.

Clearly distinguish a listing, an expression of interest and a confirmed agreement.

# 22. DEMONSTRATION DATA

Create synthetic demonstration data covering multiple Tamil Nadu districts.

Include:

- 100 produce posts.
- 50 buyer requirements.
- 30 shared transport listings.
- 20 vehicle providers.
- 50 agricultural experts.
- 30 seed and nursery providers.
- 50 agricultural questions.
- 100 expert responses.

Include realistic examples for Dharmapuri, Krishnagiri, Salem, Erode, Coimbatore, Thanjavur, Madurai and other districts.

Use valid geographic master data.

Clearly mark synthetic records as DEMO.

Never create fake real-world professional credentials or contact numbers.

# 23. ACCEPTANCE TESTS

1. Farmer can create a post without typing.
2. Tamil voice can be transcribed.
3. Farmer can confirm post through voice.
4. Post displays the correct category.
5. Post displays correct district and village.
6. User can manually correct location.
7. Farmer can publish produce availability.
8. Buyer can express interest.
9. Partial produce quantity can be allocated.
10. Vehicle owner can publish spare capacity.
11. Farmer can request shared transportation.
12. System prevents vehicle overbooking.
13. Multiple farmers can join a common route.
14. Transport costs can be estimated and agreed.
15. Expert can register.
16. Expert can add multiple specialisations.
17. Professional verification works separately from community verification.
18. Farmer can raise an agricultural question.
19. Expert can provide a response.
20. Farmer can ask follow-up questions.
21. Seed and nursery providers can publish availability.
22. Free and paid services are distinguishable.
23. Official market prices are separated from user-posted prices.
24. Public feed does not expose exact farm coordinates.
25. Tamil and English interface works.
26. Existing marketplace and farmer directory continue working.
27. All information persists in the database.
28. All critical security and functional tests pass.

# 24. DEFINITION OF DONE

Do not mark this feature complete when only the frontend has been implemented.

The module must have:

- Working backend.
- Persistent database.
- Functional voice workflow.
- Geographic matching.
- Working community feed.
- Produce and buyer matching.
- Shared transport allocation.
- Expert directory.
- Agricultural question-and-answer workflow.
- Seed and nursery directory.
- Role-based permissions.
- Tamil and English support.
- Automated tests.

# 25. IMPLEMENTATION STRATEGY

Implement in this order:

Sprint 1:
Community feed, post categories, location masters and produce listings.

Sprint 2:
Voice posting, Tamil transcription, confirmation and map integration.

Sprint 3:
Transport requirements, vehicle availability, route matching and shared allocation.

Sprint 4:
Expert directory, profiles, credentials and agricultural questions.

Sprint 5:
Seed and nursery network, notifications, moderation and analytics.

Sprint 6:
Integration testing, accessibility, security and performance.

Before starting each sprint, inspect existing components and reuse them.

After each sprint, update the specification with:

- Completed features.
- Partially completed features.
- Pending features.
- Blocked features.
- Test results.
- Known limitations.

Do not rewrite working modules or introduce unnecessary technology.