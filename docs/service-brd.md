# FEATURE ADDENDUM: FARMER LEGAL SERVICES AND COMPENSATION CONNECT

## DOCUMENT ID

DOC-25-FARMER-LEGAL-CONNECT

## OBJECTIVE

Add a new fully functional Legal Services page to the existing Uzhavar Uravu application.

Tamil name: உழவர் சட்ட உதவி மையம்

Suggested route: /legal-services

The module must connect farmers and farmer families requiring legal assistance with appropriate advocates, statutory legal aid authorities and permitted legal volunteers.

Give particular importance to advocates, law graduates and law students from agricultural families who wish to contribute to farmer welfare.

Do not build a commercial lawyer advertising or bidding marketplace.

## ACT AS THE FOLLOWING EXPERTS

- Product Manager
- Business Analyst
- Agricultural Domain Expert
- Land Acquisition Advocate
- Revenue Law Specialist
- Constitutional and Administrative Law Specialist
- Agricultural Compensation Specialist
- Legal Aid Specialist
- Professional Ethics Specialist
- Solution Architect
- Frontend Architect
- Backend Engineer
- Database Engineer
- AI/ML Engineer
- Data Privacy Specialist
- Cybersecurity Engineer
- Tamil UX Specialist
- QA Engineer

## STEP 1: INSPECT EXISTING APPLICATION

Before implementing:

1. Inspect existing frontend, backend and database.
2. Identify farmer directory, authentication, roles and geographic master data.
3. Identify existing grievance, compensation, government scheme and disaster modules.
4. Identify existing Jobs & Services and Mutual Assistance components.
5. Reuse existing messaging, notifications, file storage and audit logging.
6. Do not rebuild functioning modules.
7. Create DOC-25-FARMER-LEGAL-CONNECT.md in the specification directory.

## STEP 2: ADD NEW NAVIGATION

Add one primary sidebar menu:

Legal Services | சட்ட உதவி

Provide six prominent actions:

- I Need Legal Help.
- I Provide Legal Help.
- Compensation Assistance.
- Land Acquisition.
- Know Your Rights.
- My Legal Cases.

Use tabs, cards, drawers and detail panels inside this module.

## STEP 3: CREATE LEGAL CATEGORY MASTER

Support:

- Land acquisition.
- National highway acquisition.
- State highway acquisition.
- Industrial acquisition.
- Railway acquisition.
- Land valuation.
- Compensation enhancement.
- Rehabilitation and resettlement.
- Wildlife crop damage.
- Natural calamity compensation.
- Crop insurance.
- Livestock compensation.
- Government benefit rejection.
- Patta and land records.
- Agricultural tenancy.
- Land ownership and inheritance.
- Boundary and pathway disputes.
- Agricultural loan disputes.
- Cooperative disputes.
- Agricultural worker disputes.
- Agricultural commercial disputes.
- Consumer protection.
- Environmental damage.
- Water rights.
- Electricity issues.
- RTI applications.
- Government representations.
- Other legal issues affecting farmers.

Make all categories configurable.

## STEP 4: LEGAL CONTRIBUTOR REGISTRATION

Allow private registration of:

- Practising advocates.
- Advocates from agricultural families.
- Law graduates.
- LLM graduates.
- Law students.
- Paralegal volunteers.
- Legal academics.
- Qualified surveyors.
- Valuation professionals.
- General volunteers.

Collect relevant qualifications, location, language, availability, permitted contribution, optional farmer family background and consent.

Verify applicable Bar Council enrolment and practice entitlement before granting professional advocate permissions.

Law graduates, students and volunteers must not independently practise law or represent themselves as advocates.

## STEP 5: PROFESSIONAL ETHICS COMPLIANCE

Design the module as farmer-initiated legal assistance and appropriately reviewed referrals.

Do not implement:

- Public advocate advertisements.
- Sponsored advocate rankings.
- Advocate bidding for cases.
- Advocate star ratings.
- Lawyer fee comparison marketplace.
- Guaranteed case success.
- Commission-based referrals.
- Percentage-based compensation recovery fees.

Require conflict-of-interest checks before legal assistance arrangements.

The referral workflow must undergo professional ethics review before production launch.

## STEP 6: FARMER LEGAL REQUEST

Allow farmers to create requests in Tamil or English.

Collect:

- Farmer identity.
- District, taluk, block and village.
- Legal category.
- Problem description.
- Incident date.
- Responsible government department.
- Compensation claimed.
- Compensation received.
- Official reference.
- Notice or rejection details.
- Supporting documents.
- Urgency.
- Assistance required.
- Legal aid preference.
- Existing advocate details where relevant.
- Document sharing consent.

Use short forms with conditional fields.

## STEP 7: GOVERNMENT COMPENSATION REGISTRY

Create a version-controlled compensation registry covering:

- Wildlife crop destruction.
- Elephant and wild boar damage.
- Flood.
- Drought.
- Cyclone.
- Heavy rain.
- Livestock death.
- Agricultural accidents.
- Crop insurance.
- Government relief.
- Land acquisition.

Each record must contain the official government order, department, eligibility conditions, compensation rates, limits, effective dates, required documents, application procedure and source URL.

Do not publish unverified rates as confirmed entitlements.

Distinguish announcements, notified policies, sanctioned claims and payments.

## STEP 8: LAND ACQUISITION CASE MANAGEMENT

Implement dedicated fields for:

- Project name.
- Acquiring authority.
- Applicable enactment.
- Acquisition notification.
- Survey number and subdivision.
- Total agricultural land extent.
- Acquired extent.
- Remaining land usability.
- Land classification.
- Market valuation.
- Crops and trees.
- Wells, borewells and pumps.
- Buildings and fencing.
- Compensation award.
- Compensation received.
- Rehabilitation benefits.
- Objections and hearings.
- Reference, arbitration or other applicable legal remedy.
- Advocate-verified deadlines.

Support the RFCTLARR Act 2013, National Highways Act 1956, Tamil Nadu Highways Act 2001 and relevant Tamil Nadu acquisition enactments.

Do not assume one procedure applies to all acquisition cases.

## STEP 9: COMPENSATION REVIEW CALCULATOR

Create configurable assessment tools for:

- Land value.
- Applicable multiplication factor.
- Trees and agricultural assets.
- Buildings and infrastructure.
- Applicable solatium.
- Additional statutory amounts.
- Interest.
- Rehabilitation benefits.
- Existing government award.
- Potential difference for legal review.

Use versioned legal rules and decimal calculations.

Do not guarantee compensation amounts.

Require professional verification of applicable legal rules.

## STEP 10: PRIVATE LEGAL CASE WORKSPACE

Create matter-specific records containing:

- Case details.
- Authorised participants.
- Supporting documents.
- Professional assistance arrangement.
- Conflict-of-interest checks.
- Farmer consent.
- Legal research.
- Case timeline.
- Representations.
- Official responses.
- Deadlines.
- Proceedings.
- Compensation outcomes.

Reuse existing secure messaging where appropriate.

Do not expose legal case documents to general administrators, public community members or government officers without specific authorisation.

## STEP 11: COLLECTIVE FARMER LEGAL MATTERS

Allow multiple farmers affected by a common government project or compensation issue to voluntarily participate in a collective matter.

Support:

- Common acquisition project.
- Affected villages.
- Common government documents.
- Individual farmer case links.
- Supporting legal team.
- Collective representations.
- Individual compensation and outcomes.

Maintain separate confidentiality and entitlement assessments for each farmer.

## STEP 12: FREE LEGAL AID

Provide official legal aid information and referrals to:

- NALSA.
- Tamil Nadu State Legal Services Authority.
- District Legal Services Authorities.
- Taluk Legal Services Committees.

Display the official NALSA helpline 15100.

Provide eligibility guidance based on verified statutory conditions.

Do not represent Uzhavar Uravu as an authorised government legal aid institution without a formal arrangement.

## STEP 13: LEGAL KNOWLEDGE CENTRE

Create Tamil and English educational content covering:

- Farmer rights.
- Land acquisition rights.
- Compensation procedures.
- Wildlife damage relief.
- Land records.
- Agricultural tenancy.
- Crop insurance.
- RTI.
- Government grievances.
- Applicable legal remedies.

Link every legal article to authoritative sources.

Maintain publication date, effective date, verification date and document version.

## STEP 14: AI ASSISTANCE

Reuse existing AI architecture for:

- Tamil legal document explanation.
- Government order extraction.
- Legal issue classification.
- Document checklist generation.
- Compensation information retrieval.
- Draft representations.
- RTI draft assistance.
- Relevant judgment retrieval.
- Identification of potentially related farmer issues.

Use retrieval-grounded AI and deterministic legal rules.

Do not fabricate judgments, legal provisions or compensation amounts.

Do not allow AI to automatically submit petitions, file court cases or determine final legal strategy.

Require advocate review for case-specific professional legal advice.

## STEP 15: ADMINISTRATION

Extend existing administrator dashboards with authorised aggregate metrics:

- Legal assistance requests.
- Pending legal assistance.
- Compensation matters.
- Land acquisition matters.
- Collective cases.
- Verified legal contributors.
- Legal aid referrals.
- Missing documentation.
- Verified deadlines.
- Sanctioned compensation.
- Confirmed payments.
- Resolved matters.

Apply existing role-based and geographic permissions.

Preserve legal confidentiality.

## STEP 16: DATABASE AND API

Create a separate legal domain using the existing application architecture.

Reuse existing:

- Users.
- Farmer profiles.
- Geography.
- Government schemes.
- Government orders.
- Grievances.
- Disaster incidents.
- Compensation records.
- Messaging.
- Notifications.
- Audit infrastructure.

Add database migrations, indexes, access control checks and versioned APIs.

Do not duplicate sensitive farmer data unnecessarily.

## STEP 17: UI REQUIREMENTS

Preserve the existing Uzhavar Uravu theme.

Use:

- Light background.
- Forest green and earthy colours.
- Tamil and English.
- Large readable fonts.
- Simple legal category cards.
- Easy document upload.
- Clear case status.
- Timeline-based tracking.
- Mobile responsive layout.
- Accessible controls.

The farmer must be able to initiate a legal help request without understanding complex legal terminology.

## STEP 18: DEMONSTRATION DATA

Generate clearly labelled synthetic records:

- 50 legal assistance requests.
- 20 land acquisition cases.
- 30 compensation matters.
- 10 collective legal matters.
- 20 legal volunteer profiles.
- 10 advocate verification requests.
- 20 legal aid referrals.
- 15 resolved demonstration matters.

Include examples from Dharmapuri, Krishnagiri, Thanjavur, Namakkal and Coimbatore.

Do not invent actual advocate enrolment numbers, official court case numbers or government orders.

## STEP 19: TESTING

Implement tests for:

- Farmer legal request creation.
- Tamil and English support.
- Legal contributor registration.
- Professional credential verification.
- Restricted student and volunteer access.
- Case confidentiality.
- Document access permissions.
- Compensation version control.
- Land acquisition assessment.
- Collective case participation.
- Conflict-of-interest checks.
- Government source verification.
- Legal aid referrals.
- Deadline verification.
- Case closure and outcomes.

## DEFINITION OF DONE

The new module is complete when:

1. Farmers can access Legal Services through the existing application.
2. Farmers can request legal assistance in Tamil and English.
3. Legal volunteers can register under appropriate permissions.
4. Advocate credentials can be verified.
5. Compensation and land acquisition cases can be recorded.
6. Farmers can upload confidential documents.
7. Existing grievances and compensation records can be linked.
8. Collective farmer matters can be maintained.
9. Statutory legal aid referrals are available.
10. Case timelines and outcomes are persistent.
11. Professional ethics restrictions are enforced.
12. Security and functional tests pass.

Implement incrementally. Do not rebuild the existing application. Do not mark UI-only functionality as completed.