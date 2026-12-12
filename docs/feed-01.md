# Uzhavar Uravu. Farmer Services Network

## 1. Objective

Build a comprehensive **Farmer Services Network** where farmers across Tamil Nadu can find, request, offer and access services required for agriculture, livestock, land, irrigation, machinery, transportation, legal issues and rural livelihoods.

The feature must support:

- Farmers looking for a service.
- Individuals and businesses providing services.
- Government departments and institutions offering farmer services.
- NGOs, volunteers and farmer organisations providing free assistance.
- Experts providing professional advice.
- Machinery owners offering equipment for rent.
- Local service providers who may have limited digital literacy.

The experience must be simple enough for a farmer to request help using voice in Tamil.

---

# 2. Complete Farmer Service Categories

Build the following service taxonomy. Each category must have its own subcategories, service types, filters and request workflow.

## A. Legal Services and Compensation Assistance

Farmers frequently face legal and administrative problems involving land, crops, livestock, insurance and government compensation.

| Service | Examples |
|---|---|
| Crop insurance claims | Crop loss, rejected claims, delayed settlement, incorrect assessment |
| Natural disaster compensation | Floods, droughts, cyclones, heavy rainfall, landslides |
| Land acquisition compensation | Government road projects, highways, railway projects, industrial projects |
| Compensation disputes | Low compensation, delayed payment, incorrect land valuation |
| Livestock loss compensation | Cattle, goats, sheep and poultry deaths due to eligible incidents |
| Wildlife damage compensation | Crop or livestock damage caused by wild animals |
| Electricity-related damages | Crop or livestock damage caused by electrical accidents |
| Government scheme disputes | Rejected applications, delayed benefits, eligibility disputes |
| Agricultural loan disputes | Recovery notices, bank disputes, loan documentation |
| Land ownership disputes | Patta, Chitta, Adangal, FMB, boundaries, inheritance |
| Land encroachment | Illegal occupation, boundary disputes and land recovery |
| Water rights disputes | Irrigation access, canal issues, water-sharing disputes |
| Contract disputes | Buyers, traders, suppliers, contractors and lease agreements |
| Tenancy and lease agreements | Agricultural land lease documentation and disputes |
| Legal notices and petitions | Preparing representations, complaints and legal notices |
| Court representation | Civil, revenue, consumer and other relevant proceedings |
| Government grievance assistance | Petition preparation, submission and follow-up |

**Important functionality**

- Find advocates by district and relevant legal practice area.
- Allow farmers to request a legal consultation.
- Support document uploads, including insurance policies, land records, compensation orders, photographs and rejection letters.
- Provide a case summary and document checklist.
- Track the stages of a compensation claim.
- Allow farmers to record claim amount, amount received, pending amount and rejection reason.
- Provide legal aid and eligible free legal assistance information.
- Connect farmers with appropriate legal aid institutions where verified.

**Legal compliance:** Advocate discovery and referrals must follow applicable Bar Council rules. Do not build public lawyer bidding, paid lead-selling, commission-based referrals or public advocate rating systems. Referrals should be farmer-initiated and consent-based.

## B. Veterinary and Livestock Services

Farmers need access to veterinary professionals for livestock treatment, prevention and animal management.

| Animal category | Services |
|---|---|
| Cows and buffaloes | Treatment, vaccination, pregnancy care, delivery assistance, infertility |
| Goats and sheep | Disease treatment, vaccination, deworming, breeding |
| Poultry and chickens | Disease diagnosis, vaccination, broiler and layer management |
| Dogs and cats | Treatment, vaccination, emergency care |
| Pigs | Disease treatment, vaccination and breeding |
| Other livestock | Animal-specific treatment and care |

Additional services:

- Emergency veterinary visits.
- Mobile veterinary clinics.
- Veterinary doctors visiting farms.
- Artificial insemination.
- Pregnancy diagnosis.
- Animal health certificates.
- Vaccination camps.
- Deworming services.
- Disease testing and laboratory referrals.
- Livestock feed consultation.
- Animal nutrition advice.
- Dairy productivity consultation.
- Fodder planning.
- Animal insurance assistance.
- Livestock death documentation and eligible compensation assistance.
- Poultry farm consultation.
- Animal shed hygiene and disease prevention.

**Required filters:**

- Animal type.
- Service required.
- Veterinary doctor or technician.
- Clinic or home visit.
- Emergency or normal appointment.
- District, taluk and village.
- Available date and time.
- Consultation fee.

Verify professional credentials and distinguish registered veterinary professionals from other animal-care providers.

## C. Seeds, Saplings and Nursery Services

| Service | Examples |
|---|---|
| Paddy seeds | Different varieties and cultivation requirements |
| Vegetable seeds | Tomato, brinjal, chilli, onion and other vegetables |
| Millet seeds | Ragi, maize, cumbu, cholam and other millets |
| Oilseed seeds | Groundnut, sesame, sunflower |
| Pulses | Black gram, green gram, red gram |
| Coconut saplings | Different varieties |
| Banana plants | Variety-specific planting material |
| Fruit plants | Mango, guava, jackfruit, lemon and others |
| Timber plants | Teak, mahogany and other suitable species |
| Flower plants | Jasmine, marigold, rose |
| Vegetable seedlings | Ready-to-plant seedlings |
| Organic planting material | Verified organic seed and sapling providers |

Related services:

- Seed selection guidance.
- Seed treatment.
- Seed germination testing.
- Nursery consultation.
- Bulk seed supply.
- Sapling delivery.
- Plantation services.
- Grafting and budding.
- Tissue culture plant supply.
- Plant disease identification.
- Government nursery information.

Each listing should identify whether it is a free exchange, commercial sale or government-supported supply.

For commercial providers, capture applicable licences, certifications, variety, batch, quantity and quality information. Do not claim that a seed or sapling is certified unless verified.

## D. Agricultural Machinery and Equipment Rental

This should be one of the strongest categories because farmers often need expensive machinery for only a few hours or days.

| Machinery category | Equipment and services |
|---|---|
| Land preparation | Tractor, cultivator, rotavator, disc plough, harrow |
| Seeding and planting | Seed drill, paddy transplanter, dibbler, planting machines |
| Spraying | Power sprayer, tractor-mounted sprayer, drone spraying |
| Irrigation | Water pumps, motor pumps, irrigation equipment |
| Harvesting | Combine harvester, paddy harvester, reaper, maize harvester |
| Cutting | Grass cutter, brush cutter, crop cutting equipment |
| Threshing | Paddy thresher, maize sheller, groundnut stripper |
| Cleaning | Grain cleaner, grader, winnowing machine |
| Processing | Rice mill, flour mill, oil extraction machine |
| Fodder preparation | Chaff cutter, fodder harvester, baler |
| Earthmoving | JCB, excavator, backhoe loader, bulldozer |
| Transport | Tractor trolley, mini truck, agricultural trailer |
| Coconut farming | Climbing equipment, coconut dehusking machines |
| Other equipment | Equipment specific to local crops and farming practices |

Every machinery listing must support:

- Available for rent or service contract.
- Hourly, daily or per-acre pricing.
- Operator included or not included.
- Fuel included or extra.
- Transportation charges.
- Minimum booking duration.
- Available dates.
- Operating area.
- Equipment capacity.
- Photos and condition.
- Owner contact and verification.
- Maintenance and safety information.

**Booking example:**

A farmer needs a paddy harvester for 5 acres in a particular village.

The platform should show available harvesters nearby, their approximate rental cost, available dates, operator details and estimated transport charges.

## E. Borewell, Well Digging and Water Management

| Service | Examples |
|---|---|
| Borewell drilling | Borewell rig operators and drilling contractors |
| Open well digging | New wells and well deepening |
| Borewell maintenance | Cleaning, flushing and repair |
| Motor installation | Agricultural pump installation |
| Motor repair | Submersible and surface pump repair |
| Pipeline installation | Agricultural water pipelines |
| Drip irrigation | Design, supply and installation |
| Sprinkler irrigation | Installation and maintenance |
| Water storage | Farm ponds, tanks and storage structures |
| Rainwater harvesting | Farm-level water conservation |
| Water testing | Water quality and suitability testing |
| Solar pumps | Solar agricultural pump installation and maintenance |
| Canal and field irrigation | Irrigation infrastructure services |

Capture equipment capacity, service area, estimated charges and availability.

Do not promise borewell water availability or groundwater yield. Display suitable warnings and require the provider to state the basis of any estimate.

## F. Soil Testing, Crop Advisory and Agricultural Experts

| Service | Examples |
|---|---|
| Soil testing | Soil fertility, pH and nutrient analysis |
| Water testing | Irrigation water quality |
| Leaf testing | Nutrient deficiency analysis |
| Plant disease diagnosis | Fungal, bacterial and viral disease identification |
| Pest identification | Insects and crop damage |
| Fertiliser guidance | Nutrient planning and application guidance |
| Organic farming | Organic cultivation practices |
| Natural farming | Natural farming methods and inputs |
| Crop planning | Suitable crops based on local conditions |
| Coconut advisory | Quality, pest attacks, yield and nutrition |
| Paddy advisory | Crop health, pests and cultivation |
| Horticulture advisory | Fruit, vegetable and plantation crops |
| Greenhouse farming | Protected cultivation |
| Farm visits | Expert inspection and recommendations |
| Laboratory referrals | Soil, water, plant and disease testing |

Support experts from:

- Tamil Nadu Agricultural University.
- Krishi Vigyan Kendras.
- ICAR institutions.
- Government agriculture departments.
- Horticulture departments.
- Qualified private agricultural consultants.
- Experienced farmers and community contributors.

Clearly distinguish qualified professionals, institutional experts and experienced farmers. Do not label every experienced farmer as a scientist or certified expert.

## G. Farm Labour and Agricultural Workers

| Service | Examples |
|---|---|
| Planting workers | Paddy planting, seedling transplantation |
| Harvesting workers | Paddy, coconut, banana and vegetable harvesting |
| Weeding workers | Manual and mechanical weeding |
| Irrigation workers | Field irrigation and water management |
| Spraying workers | Crop spraying and pest control |
| Pruning workers | Tree and plantation maintenance |
| Coconut climbers | Coconut harvesting |
| Livestock workers | Cattle and goat care |
| Farm supervisors | Daily farm operations |
| Seasonal labour groups | Bulk agricultural labour requirements |
| Skilled operators | Tractor, harvester and machinery operators |

Allow farmers to request individual workers or a complete labour team.

## H. Agricultural Construction and Farm Infrastructure

| Service | Examples |
|---|---|
| Farm fencing | Barbed wire, chain link, solar fencing |
| Farm sheds | Cattle sheds, poultry sheds, goat sheds |
| Storage construction | Agricultural warehouses and godowns |
| Farm roads | Internal road construction and repair |
| Land levelling | Earthwork and field preparation |
| Farm ponds | Construction and maintenance |
| Drainage | Field drainage and water channels |
| Retaining structures | Farm-level soil retention |
| Greenhouses | Polyhouse and shade-net construction |
| Vermicompost units | Construction and installation |
| Biogas plants | Farm biogas systems |
| Solar infrastructure | Solar panels and farm electrification |

Include contractor verification, quotations, material estimates, work schedules and completion records.

## I. Transport, Logistics and Shared Transport

| Service | Examples |
|---|---|
| Produce transportation | Farm to market |
| Tractor transport | Tractor and trailer |
| Mini truck | Small produce loads |
| Heavy vehicles | Bulk agricultural goods |
| Cold-chain transport | Perishable agricultural products |
| Livestock transport | Safe animal transportation |
| Machinery transport | Movement of harvesters and equipment |
| Shared transport | Sharing vehicle capacity with other farmers |
| Market delivery | Delivery to wholesale markets and buyers |

Important functions:

- Farmer enters produce quantity and pickup location.
- Selects destination market or buyer.
- Sees available vehicles and spare capacity.
- Finds farmers travelling in the same direction.
- Requests to share transport.
- Views estimated individual transport cost.
- Confirms the booking with other participants.
- Tracks booking and delivery status.

Prevent vehicle overbooking. A farmer expressing interest must not be treated as having a confirmed booking.

## J. Storage, Cold Storage and Warehousing

- Agricultural warehouse booking.
- Cold storage availability.
- Onion and potato storage.
- Grain storage.
- Seed storage.
- Fruit and vegetable storage.
- Drying facilities.
- Grain cleaning and grading.
- Packaging facilities.
- Storage quality inspection.
- Warehouse transport.
- Temporary farm-level storage.

Capture capacity, commodity types, available space, storage duration, pricing and location.

## K. Agricultural Processing and Value Addition

- Rice milling.
- Flour milling.
- Oil extraction.
- Coconut processing.
- Groundnut processing.
- Turmeric processing.
- Spice grinding.
- Fruit processing.
- Vegetable dehydration.
- Milk processing.
- Dairy product manufacturing.
- Packaging and labelling.
- Food quality testing.
- FSSAI-related compliance assistance where applicable.
- Small-scale food processing unit setup.

## L. Farm Finance, Insurance and Government Benefits

- Crop insurance enrolment assistance.
- Insurance renewal assistance.
- Claim application assistance.
- Claim status tracking.
- Rejected insurance claim assistance.
- Agricultural loan application assistance.
- Kisan Credit Card assistance.
- Subsidy application assistance.
- Drip irrigation subsidy assistance.
- Farm machinery subsidy assistance.
- Solar pump scheme assistance.
- Livestock insurance assistance.
- Government scheme eligibility guidance.
- Documentation support.
- Application submission assistance.
- Bank and institutional coordination.

Show only schemes and eligibility information supported by verified official sources. Never guarantee approval or payment.

## M. Electricity and Farm Utility Services

- Agricultural electricity connection assistance.
- New service connection documentation.
- Electricity billing disputes.
- Transformer-related complaints.
- Power supply interruption complaints.
- Agricultural motor connection.
- Pump motor repair.
- Electrical wiring.
- Solar power installation.
- Electrical safety inspection.
- Water pump automation.

## N. Animal Feed and Livestock Infrastructure

- Cattle feed supply.
- Goat feed supply.
- Poultry feed supply.
- Fodder supply.
- Silage preparation.
- Mineral mixture supply.
- Feed quality testing.
- Cattle shed construction.
- Poultry shed construction.
- Goat farm setup.
- Dairy farm setup.
- Poultry farm consultation.
- Livestock waste management.

## O. Fisheries and Aquaculture Services

Where relevant to the farmer's location:

- Fish seed supply.
- Fish pond construction.
- Pond cleaning.
- Aerator installation.
- Fish disease consultation.
- Fish feed supply.
- Fisheries equipment rental.
- Aquaculture advisory.
- Fish transportation.
- Fisheries insurance and scheme assistance.

## P. Marketing, Buyers and Business Support

- Find buyers for agricultural produce.
- Wholesale market connections.
- FPO and cooperative connections.
- Direct buyer connections.
- Export market guidance.
- Product grading.
- Quality certification assistance.
- Packaging.
- Branding.
- Digital marketing.
- Retail distribution.
- Value-added product business support.
- Farmer producer company setup guidance.
- Business registration and compliance assistance.

## Q. Training, Volunteers and Community Support

- Agricultural training.
- Organic farming training.
- Machinery operation training.
- Livestock management training.
- Digital literacy assistance.
- Government application assistance.
- Volunteer farm visits.
- Farmer-to-farmer knowledge sharing.
- Women farmer support.
- Youth agricultural entrepreneurship.
- Free agricultural consultations.
- NGO and community assistance.

---

# 3. Application Navigation and User Experience

Create a primary page:

**Farmer Services | விவசாய சேவைகள்**

Suggested route: `/farmer-services`

Do not show all services as a long text list. Use a visual category-based interface.

### Main screen

Display the following:

1. Search for a service.
2. Speak to request a service.
3. Browse service categories.
4. Nearby service providers.
5. My service requests.
6. Emergency assistance.
7. Free government and community services.

### Category cards

Each card must have:

- Category icon.
- Short Tamil and English name.
- One-line purpose.
- Number of available providers, if actual data exists.
- Number of open requests, if actual data exists.
- Find service button.
- Request service button.

Example:

| Category | Display purpose |
|---|---|
| Legal Help | Insurance claims, compensation and land disputes |
| Veterinary | Treatment for cattle, goats, sheep and poultry |
| Seeds & Plants | Seeds, saplings and nursery providers |
| Machinery | Tractor, harvester, JCB and equipment rental |
| Borewell & Irrigation | Borewell, well digging, pumps and drip irrigation |
| Crop Experts | Soil testing, pests, diseases and crop guidance |
| Farm Labour | Planting, harvesting and field workers |
| Transport | Produce delivery and shared vehicle booking |
| Storage | Cold storage, warehouses and drying facilities |
| Finance & Schemes | Loans, subsidies, insurance and applications |
| Construction | Farm sheds, fencing, ponds and infrastructure |
| Marketing | Buyers, processing, packaging and market access |

Keep the initial screen focused. Use subcategories only after the farmer selects a category.

---

# 4. Farmer Service Request Workflow

Every service category should use a common request engine with category-specific fields.

### Step 1: Select service

Example: Veterinary → Cow → Emergency treatment.

### Step 2: Describe the problem

Allow three methods:

- Type a description.
- Record a voice message.
- Upload photographs or documents.

### Step 3: Capture location

Allow:

- Current GPS location.
- Manual district, taluk and village selection.
- Map pin selection.
- Farm address.

Use the existing location master wherever available.

Keep the revenue geography and local-government geography separate. Do not assume that a taluk and a development block are interchangeable.

### Step 4: Service requirements

Collect only the fields needed for the selected service.

Examples:

**Machinery request**
- Equipment required.
- Land area.
- Date and time.
- Number of hours or days.
- Operator required.
- Fuel included or excluded.

**Veterinary request**
- Animal type.
- Number of animals.
- Symptoms.
- Emergency status.
- Farm visit or clinic visit.
- Photos or videos.

**Legal assistance**
- Problem category.
- Relevant district.
- Incident date.
- Compensation or claim amount, if applicable.
- Existing application or case status.
- Documents available.

**Borewell request**
- Type of work.
- Farm location.
- Estimated depth, if known.
- Site access.
- Required date.

### Step 5: Match providers

Show suitable providers based on:

- Service category.
- Exact service capability.
- Distance.
- Availability.
- Service area.
- Price or quotation.
- Verification status.
- Provider type.
- Language.

Do not show fabricated availability, prices or provider counts.

### Step 6: Contact and confirmation

Allow:

- Call provider.
- Send in-app message.
- Request quotation.
- Accept quotation.
- Schedule visit.
- Confirm booking.
- Cancel request.

### Step 7: Track service

Use these statuses:

`DRAFT → SUBMITTED → MATCHING → PROVIDER_RESPONDED → QUOTATION_RECEIVED → ACCEPTED → SCHEDULED → IN_PROGRESS → COMPLETED`

Also support:

`CANCELLED`, `REJECTED`, `EXPIRED`, `DISPUTED`.

The system must distinguish a request, a quotation and a confirmed booking.

---

# 5. Provider Registration and Service Management

Allow the following provider types:

- Individual service provider.
- Registered business.
- Veterinary professional.
- Advocate.
- Agricultural expert.
- Machinery owner.
- Equipment rental business.
- Nursery or seed supplier.
- Farmer group.
- FPO.
- Cooperative society.
- NGO.
- Volunteer.
- Government institution.
- Training institution.

### Provider profile

Capture:

- Name or organisation name.
- Provider type.
- Contact details.
- Profile photo or organisation logo.
- District and service locations.
- Services offered.
- Tamil and English support.
- Working hours.
- Availability calendar.
- Service pricing.
- Travel charges.
- Free or paid service.
- Experience.
- Qualifications.
- Registration or licence details, where applicable.
- Verification documents.
- Photos and service portfolio.

### Verification levels

Use clear verification badges:

| Level | Meaning |
|---|---|
| Basic Profile | Contact details submitted |
| Identity Verified | Identity checked |
| Business Verified | Business documents checked |
| Professional Verified | Professional qualification or registration checked |
| Institution Verified | Affiliation with an institution confirmed |
| Community Contributor | Community participation recorded |

Do not give every provider the same verified badge.

Do not display sensitive identity documents publicly.

---

# 6. Voice-First Tamil Service Request

This is a core requirement.

Many farmers may not be comfortable typing or navigating complex forms.

Provide a large microphone button:

**"பேசி சேவை கேளுங்கள்"**

Example voice input:

"எனக்கு தர்மபுரி மாவட்டம் நல்லம்பள்ளி பகுதியில் ஐந்து ஏக்கர் நிலத்தில் நெல் அறுவடை செய்ய ஹார்வெஸ்டர் வேண்டும். அடுத்த வாரம் தேவை."

The system should:

1. Record the farmer's voice with consent.
2. Transcribe Tamil speech.
3. Identify the requested service.
4. Extract district, taluk and village if stated.
5. Extract land area, quantity, date and equipment requirements.
6. Identify missing information.
7. Ask only necessary follow-up questions.
8. Convert the request into structured fields.
9. Read the summary aloud in Tamil.
10. Ask the farmer to confirm before publishing.

Use Tamil text-to-speech for read-back.

Provide large buttons:

- சரி, பதிவு செய்யவும்.
- மாற்ற வேண்டும்.
- மீண்டும் பேசவும்.

If transcription fails, preserve the audio and allow a volunteer-assisted request.

Never publish an uncertain location, price, date or quantity without confirmation.

---

# 7. Provider Discovery and Search

Build strong filters:

- District.
- Taluk.
- Village.
- Distance.
- Service category.
- Subcategory.
- Free or paid.
- Available now.
- Home or farm visit.
- Verified provider.
- Price range.
- Tamil-speaking provider.
- Emergency availability.

Search must support Tamil and English terms.

Examples:

- JCB, ஜேசிபி, excavator.
- Borewell, ஆழ்துளை கிணறு.
- Veterinary doctor, கால்நடை மருத்துவர்.
- Harvester, அறுவடை இயந்திரம்.
- Coconut saplings, தென்னை கன்றுகள்.

Use a searchable synonym dictionary rather than relying entirely on AI.

---

# 8. Admin and Governance

Create an admin service-management module.

Administrators must be able to:

- Create and update service categories.
- Create subcategories.
- Enable or disable services.
- Review provider registrations.
- Verify credentials.
- Review reported providers.
- Handle service disputes.
- Moderate inappropriate content.
- View service demand by district and taluk.
- Identify areas with insufficient service providers.
- Publish verified government and institutional services.
- Manage free-service and volunteer listings.

### Service demand intelligence

Build useful reports:

- Most requested services by district.
- Machinery shortages by region.
- Veterinary service gaps.
- Areas without nearby seed suppliers.
- Borewell and irrigation service demand.
- Legal assistance demand.
- Pending farmer service requests.
- Average provider response time.
- Completed and cancelled requests.
- Free versus paid service usage.

Only calculate these metrics from actual recorded data.

---

# 9. Data Model and Technical Integration

Before coding, inspect the existing repository and identify reusable components.

Do not rebuild existing farmer profiles, login, location masters, messaging, notifications, document uploads, marketplace or expert directory.

Extend existing modules wherever possible.

Suggested entities:

- `service_categories`
- `service_subcategories`
- `service_types`
- `service_providers`
- `provider_verifications`
- `provider_service_areas`
- `provider_availability`
- `provider_pricing`
- `service_requests`
- `service_request_media`
- `service_request_quotes`
- `service_bookings`
- `service_booking_status_history`
- `service_reviews`
- `service_disputes`
- `service_emergency_flags`
- `service_voice_transcripts`
- `service_admin_audit_logs`

Use the existing database conventions and naming patterns if equivalent tables already exist.

### Integration requirements

Connect the service module to:

- Existing farmer identity and profiles.
- Existing district, taluk and village masters.
- Existing messaging.
- Existing notification system.
- Existing file and document storage.
- Existing farmer marketplace.
- Existing expert directory.
- Existing transport and machinery listings, if already implemented.

Avoid creating duplicate provider, product, location or messaging records.

---

# 10. Security, Trust and Safety

Implement:

- Role-based access control.
- Provider verification.
- Consent before sharing farmer contact details.
- Privacy controls for farm location.
- Secure document storage.
- Audit history for important changes.
- Spam and duplicate request detection.
- Provider reporting.
- Service dispute handling.
- Clear cancellation rules.
- No public display of private legal or medical documents.

For veterinary emergencies, show clear guidance to contact an appropriate veterinary professional promptly. Do not let an AI chatbot delay emergency treatment.

For crop treatment and pesticide guidance, do not generate dosage instructions from an unclear photograph alone. Require appropriate diagnosis and authoritative guidance.

For legal services, clearly distinguish legal information, document assistance and professional legal advice.

---

# 11. Implementation Plan

Build in phases without disrupting the existing application.

| Phase | Scope | Completion criteria |
|---|---|---|
| 1 | Service categories and subcategories | Complete searchable taxonomy |
| 2 | Provider registration and profiles | Provider onboarding and verification |
| 3 | Farmer service requests | Create, edit and track requests |
| 4 | Search and provider matching | Location and service-based discovery |
| 5 | Quotations and bookings | Provider responses and booking workflow |
| 6 | Tamil voice requests | Voice-to-structured-request with confirmation |
| 7 | Admin and service intelligence | Verification, moderation and demand reports |
| 8 | Advanced integrations | Government institutions, expert referrals and external services |

---

# 12. Acceptance Criteria

Do not mark this feature complete unless the following work:

1. A farmer can find a veterinary doctor for a goat in their village.
2. A farmer can request a harvester for a specified area and date.
3. A farmer can find a JCB or borewell operator nearby.
4. A farmer can find seed and sapling suppliers.
5. A farmer can request legal help for a rejected crop insurance claim.
6. A farmer can request help with land acquisition compensation.
7. A farmer can find workers for planting and harvesting.
8. A farmer can request transport for agricultural produce.
9. A farmer can find free government or community services.
10. A provider can register, list services and manage availability.
11. A provider can receive and respond to service requests.
12. A farmer can compare quotations and confirm a booking.
13. A farmer can submit a request using Tamil voice.
14. The system reads the structured request back in Tamil before submission.
15. An administrator can verify providers and handle complaints.
16. All location and provider information is based on real records or clearly labelled demo data.

---

# 13. ANTIGRAVITY IMPLEMENTATION INSTRUCTIONS

Act as a senior product architect, React engineer, backend engineer and agricultural technology domain specialist.

Your task is to implement the **Farmer Services Network** inside the existing Uzhavar Uravu application.

Follow these instructions strictly:

1. First inspect the complete existing repository, application routes, components, database schema, authentication, design system and existing modules.
2. Identify what is already implemented. Reuse it.
3. Do not create duplicate farmer profiles, provider directories, location masters, chat systems or notifications.
4. Do not replace the existing application or redesign unrelated screens.
5. Implement the feature as a separate, integrated module.
6. Use the existing technology stack and architectural conventions.
7. Use the route `/farmer-services` unless an equivalent route already exists.
8. Build reusable category, provider, request, quotation and booking components.
9. Make the interface responsive for mobile devices.
10. Support Tamil and English throughout the feature.
11. Use large buttons, simple language and minimal text.
12. Make voice-based service requests a first-class feature, not a later decorative addition.
13. Implement actual workflows. Do not create buttons that only look functional.
14. Do not fabricate providers, professional credentials, prices, locations or availability.
15. If demo records are needed, label them clearly as DEMO DATA.
16. Do not mark backend-dependent functions as completed if only frontend mockups exist.
17. Add proper loading, empty, error and success states.
18. Add form validation, permissions and audit history.
19. Test the complete farmer-to-provider workflow.
20. Provide a final implementation report showing completed, partially completed, pending and blocked items.

### Expected final deliverables

- Complete service category and subcategory navigation.
- Farmer service discovery screen.
- Provider registration and profile screens.
- Service request creation and tracking.
- Provider quotation and booking workflow.
- Tamil voice-first service request.
- Provider verification and admin management.
- Responsive mobile interface.
- Database changes and API integration.
- Test results.
- Implementation status report.

### Final instruction

Think from the perspective of a farmer who needs help today, not from the perspective of a software developer who wants to display categories.

The farmer should be able to answer three questions immediately:

1. What service do I need?
2. Who can provide it near my village?
3. How can I get that service?

Build the module around those three questions. Keep the interface practical, reliable and easy to use.