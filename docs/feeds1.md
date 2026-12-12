# PROJECT: UZHAVAR URAVU
## Complete Navigation Reorganisation and Farmer-First Social Feed Redesign

Act as a senior product designer, UX architect, React engineer and agricultural technology product specialist.

Redesign the existing Uzhavar Uravu application:

https://kiru6006.github.io/farmer-connect/

Repository: `kiru6006/farmer-connect`

The current application contains many useful features, but the navigation is crowded, the content is spread across too many top-level menus, and farmers cannot easily identify where to find a particular product, service, opportunity or support facility.

The objective is to reorganise the entire application into a clean, familiar, Facebook-style farmer community experience without removing, breaking or reducing any existing functionality.

**This is a navigation and experience redesign, not a new application or a feature-removal exercise.**

---

# 1. FIRST: AUDIT THE EXISTING APPLICATION

Before changing code, inspect the complete repository.

Review:

- `apps/web/src/components/Navbar.tsx`
- `apps/web/src/App.tsx`
- Every module under `apps/web/src/features/`
- All internal tabs, submenus, forms, buttons and workflows.
- Existing Zustand stores and React context providers.
- Existing routes and tab identifiers.
- Existing data masters and demo data.
- Backend API modules and database migrations.
- Existing mobile and desktop layouts.
- Existing language and role management.
- Existing tests.

The current top-level navigation includes:

1. Farm Home
2. Uzhavar Exchange
3. Employment
4. Legal Services
5. Directory
6. Communities
7. Chat & DPDP
8. Schemes
9. Grievances
10. FPO & Water
11. AI & Livestock
12. SDLC & Docs

Uzhavar Exchange already contains:

- Community Feed
- Produce & Buyers
- Shared Transport
- Ask an Expert
- Experts & Nurseries
- My Posts

Other modules contain additional internal actions and workflows.

Inspect all of them. Do not assume the above list represents every available feature.

Prepare an internal feature inventory and map every existing feature to its new navigation location before implementation.

**Mandatory:** Every existing feature must remain accessible after the redesign.

---

# 2. NEW PRIMARY NAVIGATION

Replace the current crowded 12-item navigation with five primary sections and one More menu.

## Desktop navigation

| Order | Main Menu | Purpose |
|---|---|---|
| 1 | Feed | Farmer social feed and updates |
| 2 | Market | Buy, sell and exchange agricultural products |
| 3 | Services | Find and request agricultural and rural services |
| 4 | Community | Farmer groups, discussions and collective activities |
| 5 | My Farm | Personal activities, requests, records and profile |
| 6 | More | Government support, legal assistance, directories and additional tools |

Use clear Tamil and English labels.

Suggested labels:

- Feed: முகப்பு / செய்திகள்
- Market: சந்தை
- Services: சேவைகள்
- Community: விவசாயிகள் குழுக்கள்
- My Farm: என் பண்ணை
- More: மேலும்

The navigation must be simple, consistent and immediately understandable.

Do not display all submenus simultaneously.

Use contextual tabs, dropdowns, drawers or side navigation inside the selected section.

---

# 3. FEED MUST BE THE DEFAULT LANDING PAGE

This is the most important change.

Whenever a farmer logs in, the first screen must show the farmer community feed.

Do not show the existing dashboard-style summary as the primary landing experience.

The feed should provide a familiar social-network experience, inspired by Facebook's content structure, while retaining Uzhavar Uravu's own identity and agricultural purpose.

## Feed layout

### A. Header

Display:

- Uzhavar Uravu logo.
- Search.
- Notifications.
- Messages.
- Language selector.
- User profile menu.

Remove unnecessary controls from the main header.

Move district, constituency and role selectors into suitable profile, location-filter or administrative settings.

Do not display technical role-switching controls to ordinary farmers.

### B. Feed introduction

Display a simple heading:

**விவசாயிகள் வலையமைப்பு | Farmer Community**

Show the farmer's selected location:

`Dharmapuri · Nallampalli`

Allow the farmer to change the feed location.

### C. Create Post Composer

Place a prominent post composer at the top.

Example:

"What do you want to share with other farmers?"

Tamil:

"மற்ற விவசாயிகளுடன் எதைப் பகிர விரும்புகிறீர்கள்?"

Provide large, clear action buttons:

| Action | Meaning |
|---|---|
| I Have Produce | Sell agricultural produce |
| I Need Products | Find seeds, fertilisers, plants or other inputs |
| I Need a Service | Request machinery, veterinary, labour or other services |
| I Offer a Service | Advertise an available service |
| Transport | Find or share transport |
| Find Workers | Post a job or find agricultural workers |
| Ask an Expert | Ask an agricultural or livestock question |
| Community Post | Share news, updates or general information |

Provide:

- Text post.
- Photo upload.
- Video upload.
- Voice recording.
- Tamil voice-to-text.
- Location selection.
- Category selection.
- Publish button.

Do not make farmers navigate to a different menu just to create a post.

The post composer should open a simple form or modal based on the selected post type.

---

# 4. FEED CONTENT AND FILTERS

The feed must combine relevant farmer-generated content from existing modules.

It should display:

- Produce available for sale.
- Buyers looking for agricultural products.
- Farmers looking for seeds and saplings.
- Machinery available for rent.
- Farmers requesting machinery.
- Veterinary service requests.
- Agricultural labour requirements.
- Jobs and employment opportunities.
- Transport sharing opportunities.
- Available vehicles with spare capacity.
- Agricultural expert questions.
- Expert answers.
- Nursery and seed provider updates.
- Farmer community updates.
- Important government scheme announcements.
- Relevant farmer support and collective requests.

Do not dump every type of information into one unfiltered list.

## Feed filters

Provide horizontal filter chips:

`For You | Nearby | Products | Services | Jobs | Transport | Experts | Community | Government`

Default filter: `For You`

The user should be able to switch filters instantly without navigating away from the feed.

Support:

- Recent posts.
- Nearby posts.
- Relevant crop-based posts.
- Relevant service-based posts.
- Location-based filtering.
- Saved posts.
- Search by keyword.
- Search in Tamil and English.

Use the existing district, taluk and village location masters.

Do not invent location data.

## Feed post card design

Each post should look like a clean social-network card.

Display only relevant information:

- Farmer or provider name.
- Profile image.
- Location.
- Time posted.
- Post category.
- Main title.
- Description.
- Product or service image.
- Quantity.
- Price, if applicable.
- Required date, if applicable.
- Availability status.
- Primary action button.
- Share, save and report actions.

Examples:

**Example 1: Produce available**

Tomato Available for Sale

- Farmer: Ramesh
- Location: Nallampalli, Dharmapuri
- Quantity: 1,000 kg
- Expected price: ₹22/kg
- Harvest date: 15 December

Actions: `Contact Farmer` · `I'm Interested` · `Save`

**Example 2: Machinery needed**

Paddy Harvester Required

- Location: Pennagaram
- Land area: 5 acres
- Required date: 18 December
- Operator required: Yes

Actions: `Find Available Harvesters` · `Respond`

**Example 3: Shared transport**

Vehicle Available: Dharmapuri to Hosur Market

- Vehicle capacity: 3,000 kg
- Available capacity: 1,200 kg
- Departure: 20 December
- Estimated sharing cost: ₹2/kg

Actions: `Join Transport` · `View Details`

**Example 4: Veterinary help**

Veterinary Doctor Required

- Animal: Goat
- Location: Krishnagiri
- Requirement: Farm visit
- Priority: Urgent

Actions: `Find Veterinary Help` · `Respond`

**Example 5: Expert question**

Why are my coconut trees producing poor-quality coconuts?

- Crop: Coconut
- Location: Dharmapuri
- Photos attached.

Actions: `View Question` · `Provide Advice`

Use clear category badges so farmers can understand the post type immediately.

Do not display long paragraphs, unnecessary statistics or multiple unrelated buttons.

---

# 5. MARKET: BUY AND SELL

Move all product and agricultural trading functionality under Market.

This section must contain:

### Subsections

1. Agricultural Produce
2. Buy Agricultural Products
3. Seeds and Saplings
4. Fertilisers and Crop Inputs
5. Nursery Products
6. FPO Bulk Marketplace
7. Farm Products and Groceries
8. My Listings
9. My Enquiries

Reuse the existing Uzhavar Exchange produce listing functionality and FPO marketplace.

Keep official market reference prices separate from farmer-posted selling prices.

Every listing must clearly distinguish:

- Asking price.
- Official reference price.
- Quantity available.
- Quantity required.
- Seller location.
- Buyer location.
- Listing status.

Do not create duplicate product databases or separate listing workflows where existing functionality can be reused.

---

# 6. SERVICES: FIND AGRICULTURAL AND RURAL SERVICES

Move service discovery and service requests into one consolidated section.

Create category-based navigation instead of displaying every service as a separate top-level menu.

### Service categories

1. Machinery Rental
   - Tractor
   - Harvester
   - Seed drill
   - Sprayer
   - Thresher
   - JCB
   - Excavator
   - Other agricultural equipment

2. Veterinary Services
   - Cattle
   - Buffalo
   - Goat and sheep
   - Poultry
   - Dogs and other animals
   - Emergency veterinary visits

3. Borewell and Irrigation
   - Borewell drilling
   - Open well digging
   - Pump installation
   - Motor repair
   - Drip irrigation
   - Sprinkler systems

4. Farm Labour
   - Planting
   - Harvesting
   - Weeding
   - Coconut climbing
   - Machinery operators

5. Legal and Compensation Assistance
   - Crop insurance claims
   - Land acquisition compensation
   - Natural disaster compensation
   - Livestock damage compensation
   - Land disputes
   - Legal consultations

6. Soil and Crop Advisory
   - Soil testing
   - Water testing
   - Pest identification
   - Plant disease guidance
   - Agricultural experts

7. Farm Construction
   - Fencing
   - Farm sheds
   - Farm ponds
   - Warehouses
   - Greenhouses

8. Transport and Logistics
   - Produce transportation
   - Shared transport
   - Machinery transport
   - Livestock transport

9. Storage and Processing
   - Cold storage
   - Warehousing
   - Grain cleaning
   - Milling
   - Packaging

10. Other Agricultural Services

### Service page layout

Display:

- Search for a service.
- Nearby service providers.
- Service categories.
- Free government services.
- Verified professionals.
- My service requests.
- My bookings.

Allow farmers to request a service directly from the feed or the Services section.

Keep the existing Legal Services and Employment modules and their detailed workflows.

They should be accessible through Services and must not be duplicated or rebuilt.

---

# 7. COMMUNITY: FARMER GROUPS AND COLLECTIVE ACTIVITIES

Move the existing Communities module into this section.

Organise it into:

1. My Groups
2. Discover Groups
3. Crop-Based Groups
4. District-Based Groups
5. Irrigation and Water Groups
6. Livestock Groups
7. Natural Farming Groups
8. Farmer Producer Organisations
9. Collective Farmer Issues
10. Community Events and Meetings

Preserve all existing group and community functionality.

Provide:

- Join group.
- Create group, subject to permissions.
- Group feed.
- Group discussions.
- Group announcements.
- Member list.
- Group documents.
- Report content.

Move direct messaging into a dedicated messages interface accessible from the global header.

Do not make the farmer enter Community just to read private messages.

---

# 8. MY FARM: PERSONAL WORKSPACE

Create a consolidated personal workspace.

It must contain:

### My Activity

- My Posts.
- My Product Listings.
- My Service Requests.
- My Quotations.
- My Bookings.
- My Transport Requests.
- My Jobs.
- My Saved Posts.
- My Enquiries.

### My Records

- Farmer Profile.
- Farm Details.
- Land and Crop Details.
- Livestock Register.
- Veterinary Records.
- Insurance Information.
- Agricultural Equipment.
- Documents.

### My Support

- My Legal Cases.
- My Compensation Claims.
- My Government Grievances.
- My Scheme Applications.

Show meaningful statuses and next actions.

Do not expose confidential legal records or personal documents to other farmers.

---

# 9. MORE: GOVERNMENT SUPPORT AND ADDITIONAL FEATURES

Move secondary and specialised modules into a structured More menu.

Organise it into groups.

### Government Support

- Government Schemes and Subsidies.
- Scheme Eligibility.
- Government Announcements.
- Farmer Grievances.
- Compensation Support.
- Government Service Information.

### Legal Support

- Legal Services.
- Crop Insurance Claims.
- Land Acquisition.
- Compensation Assistance.
- Know Your Rights.
- My Legal Cases.

The existing legal module must remain accessible with its privacy and professional compliance controls.

### People and Organisations

- Farmer Directory.
- FPO Directory.
- Agricultural Institutions.
- Veterinary Institutions.
- Seed and Nursery Providers.
- Volunteers and Contributors.

### Agricultural Intelligence

- Uzhavar AI Assistant.
- Weather Advisory.
- Crop Advisory.
- Livestock AI and Information.
- Market Reference Prices.
- Water and Irrigation Registry.

### Administration and Technical

- Admin Dashboard.
- Provider Verification.
- Content Moderation.
- Service Demand Analytics.
- SDLC and Documentation.
- Architecture and Technical Documents.

Technical documentation must not appear in the normal farmer navigation.

Make it accessible only to authorised administrator, developer or technical roles.

---

# 10. UZHAVAR AI ACCESS

Do not isolate the AI assistant inside a crowded top-level menu.

Provide a consistent, easily accessible Ask Uzhavar AI button.

It should be available from:

- Feed.
- Market.
- Services.
- Community.
- My Farm.

Support:

- Tamil and English questions.
- Voice input.
- Crop-related questions.
- Livestock-related questions.
- Scheme information.
- Government document search.
- Agricultural service discovery.

Keep the existing grounded-answer and safety controls.

AI-generated information must be clearly distinguished from verified government information and professional advice.

---

# 11. REDESIGN THE HEADER

The current header contains too many controls and takes too much screen space.

Redesign it with a clean structure.

### Desktop header

Left:
- Logo.
- Uzhavar Uravu name.

Centre:
- Feed.
- Market.
- Services.
- Community.
- My Farm.
- More.

Right:
- Search.
- Messages.
- Notifications.
- Language.
- Profile.

Move location settings and role administration into appropriate settings menus.

Keep the pilot/demo disclaimer visible but subtle. Do not allow the banner to dominate the screen.

### Mobile header

Keep only:

- Logo.
- Search.
- Notifications.
- Profile.

Use a fixed bottom navigation with five items:

1. Feed
2. Market
3. Services
4. Community
5. My Farm

Provide More through a clearly visible item inside the profile or navigation drawer without overcrowding the bottom bar.

Do not place 12 navigation buttons in the mobile bottom navigation.

Ensure the layout works at 360px width.

---

# 12. VISUAL DESIGN SYSTEM

The current application should become easier to consume.

Use a modern social-network design with an agricultural identity.

### Design principles

- Clean white or very light background.
- Green and earthy accent colours.
- Clear typography.
- Strong visual hierarchy.
- Moderate card borders and shadows.
- Consistent spacing.
- Simple icons.
- Clear category colours.
- Readable Tamil typography.
- Responsive images.
- Large touch targets.
- Minimal unnecessary text.

Preserve the existing design system where practical, but improve its visual consistency.

Avoid:

- Large dashboard banners.
- Too many cards on one screen.
- Dense tables on farmer-facing pages.
- Repeated headings.
- Long descriptive paragraphs.
- Excessive statistics.
- Multiple unrelated sections on one screen.
- Technical terminology in farmer-facing menus.
- Overloaded navigation.
- Tiny buttons.
- Horizontal scrolling for primary navigation.

The feed must feel like a modern social platform, not a government portal or an enterprise administration dashboard.

---

# 13. FEED RELEVANCE AND PERSONALISATION

The feed should prioritise useful information.

Use these signals:

- Farmer's district and village.
- Selected crops.
- Livestock interests.
- Products available nearby.
- Products requested nearby.
- Service requirements.
- Groups joined.
- Followed providers and experts.
- Recent interactions.

Provide a location filter:

`My Village | My Taluk | My District | Tamil Nadu`

Do not assume that every farmer wants to see every type of content.

Allow farmers to hide categories they do not want to see.

Provide controls such as:

- Show more like this.
- Hide this category.
- Save for later.
- Report post.

Do not implement opaque or engagement-only ranking. Relevance, recency, proximity and safety should guide the initial feed ordering.

---

# 14. NOTIFICATIONS AND MESSAGES

Create a unified notification centre.

Examples:

- A buyer responded to your produce listing.
- A nearby farmer wants to share transport.
- A veterinary doctor responded to your request.
- A provider sent a quotation.
- An expert answered your question.
- A new scheme announcement is available.
- Your service booking is confirmed.
- Someone replied to your community post.

Notification cards must open the relevant record directly.

Keep messages separate from public feed comments.

Respect user privacy and existing access controls.

---

# 15. PRESERVE ALL EXISTING FUNCTIONALITY

This requirement is critical.

Do not delete, replace or silently disable any existing module.

Use the following migration mapping:

| Existing module | New location |
|---|---|
| Farm Home | Feed and relevant personal summary in My Farm |
| Uzhavar Exchange Feed | Feed |
| Produce & Buyers | Market |
| Shared Transport | Feed, Market and Services as appropriate |
| Ask an Expert | Feed and Agricultural Intelligence |
| Experts & Nurseries | Services and People Directory |
| My Posts | My Farm |
| Employment | Services and My Farm |
| Legal Services | Services and More / Legal Support |
| Farmer Directory | More / People and Organisations |
| Communities | Community |
| Chat & DPDP | Global Messages and Privacy Settings |
| Schemes | More / Government Support |
| Grievances | More / Government Support and My Farm |
| FPO Marketplace | Market |
| Water Registry | More / Agricultural Intelligence |
| AI & Livestock | Uzhavar AI, My Farm and Services |
| SDLC & Docs | Admin / Technical only |

Where the same feature is accessible from multiple relevant places, reuse the same underlying component, data and workflow.

Do not create duplicate modules simply because a feature appears in more than one section.

---

# 16. TECHNICAL IMPLEMENTATION RULES

Use the existing technology stack:

- React 19.
- TypeScript.
- Vite.
- Tailwind CSS v4.
- Lucide React.
- Zustand and existing React context providers.
- Existing FastAPI backend.
- Existing PostgreSQL and PostGIS architecture.

Follow the existing component and state-management conventions.

### Implementation requirements

1. Refactor `Navbar.tsx` into the new navigation structure.
2. Update `App.tsx` and module rendering only where required.
3. Create reusable navigation groups and menu components.
4. Convert the existing Farm Home into the new Feed landing experience, reusing suitable data and components.
5. Integrate existing Uzhavar Exchange feed posts into the default feed.
6. Preserve existing post, product, service, transport and expert data.
7. Keep existing store providers and state persistence intact.
8. Preserve existing tab functionality and deep links where possible.
9. Add redirects or compatibility mappings for old navigation identifiers if needed.
10. Keep Tamil and English translations complete.
11. Ensure all buttons and navigation actions work.
12. Add loading, empty, error and success states.
13. Ensure keyboard accessibility and screen-reader labels.
14. Avoid unnecessary dependencies.
15. Do not make unrelated backend or database changes.
16. Do not fabricate user activity, provider availability or market data.
17. Clearly label synthetic data as DEMO DATA.
18. Keep admin and technical features role-protected.
19. Ensure confidential legal and personal records remain private.
20. Do not change the existing application identity or remove the pilot disclaimer.

---

# 17. RESPONSIVE DESIGN REQUIREMENTS

Test the redesigned application at:

- 360px mobile.
- 390px mobile.
- 430px mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.

Mobile requirements:

- Five-item bottom navigation.
- Large post composer actions.
- Single-column feed.
- Readable Tamil text.
- Full-width cards.
- No horizontal page overflow.
- Touch-friendly filters.
- Compact post actions.
- Easy voice recording.
- Accessible menus.

Desktop requirements:

- Horizontal primary navigation.
- Central feed column.
- Optional left contextual navigation.
- Optional right sidebar for relevant information.
- Consistent content width.
- Clear visual separation between feed and side content.

Do not force the desktop three-column layout onto mobile.

---

# 18. ACCEPTANCE TESTS

The redesign is not complete until all of these scenarios work.

1. A farmer logs in and immediately sees the feed.
2. A farmer can see nearby produce listings.
3. A farmer can filter the feed to show only service requests.
4. A farmer can find a harvester request without opening unrelated menus.
5. A farmer can publish produce for sale from the feed.
6. A farmer can ask an agricultural expert from the feed.
7. A farmer can find a veterinary service through Services.
8. A farmer can access existing legal assistance workflows.
9. A farmer can access existing employment and worker features.
10. A farmer can access existing schemes and grievance features.
11. A farmer can access farmer groups and community discussions.
12. A farmer can access private messages from the global header.
13. A farmer can see their own listings, bookings and requests in My Farm.
14. A farmer can access the FPO marketplace under Market.
15. A farmer can access the water registry and Uzhavar AI through More.
16. An administrator can access technical documentation and admin features.
17. Tamil and English navigation work correctly.
18. Mobile navigation works without overflow.
19. Existing stores, workflows and data are preserved.
20. No existing feature becomes inaccessible after the redesign.

---

# 19. FINAL IMPLEMENTATION AND QUALITY REVIEW

After implementation:

1. Run all existing frontend tests.
2. Run all existing backend tests if backend files were changed.
3. Run the production build.
4. Resolve TypeScript errors.
5. Resolve broken imports and routes.
6. Check all navigation actions.
7. Test the feed filters.
8. Test post creation and existing post interactions.
9. Test all module entry points.
10. Test responsive layouts.

Create an implementation status report with:

| Area | Status | Details |
|---|---|---|
| Navigation redesign | Done / Partial / Pending | |
| Feed redesign | Done / Partial / Pending | |
| Market integration | Done / Partial / Pending | |
| Services integration | Done / Partial / Pending | |
| Community integration | Done / Partial / Pending | |
| My Farm workspace | Done / Partial / Pending | |
| More menu | Done / Partial / Pending | |
| Mobile experience | Done / Partial / Pending | |
| Tamil and English | Done / Partial / Pending | |
| Existing feature preservation | Done / Partial / Pending | |
| Tests and production build | Done / Partial / Pending | |

List any feature that remains incomplete or inaccessible.

Do not report a visual placeholder as a completed workflow.

---

# FINAL PRODUCT DIRECTION

Uzhavar Uravu must feel like a farmer's daily digital community.

When a farmer opens the application, the first experience should be:

- What are other farmers selling?
- Who is looking for products?
- What services are available nearby?
- Who needs agricultural workers?
- Which vehicles have spare transport capacity?
- What questions are farmers asking?
- What useful information is being shared?

The farmer should not need to understand the application's internal module structure.

**Show the relevant information first. Organise features behind clear categories. Keep the feed central. Keep every existing feature accessible. Reduce navigation complexity without reducing product capability.**

Implement the redesign in the existing repository without breaking the current application.