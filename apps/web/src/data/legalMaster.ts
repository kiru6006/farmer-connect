export interface LegalCategory {
  code: string;
  nameEn: string;
  nameTa: string;
}

export const LEGAL_CATEGORIES: LegalCategory[] = [
  { code: 'LAND_ACQ', nameEn: 'Land Acquisition', nameTa: 'நிலம் கையகப்படுத்தல்' },
  { code: 'NH_ACQ', nameEn: 'National Highway Acquisition', nameTa: 'தேசிய நெடுஞ்சாலை கையகப்படுத்தல்' },
  { code: 'SH_ACQ', nameEn: 'State Highway Acquisition', nameTa: 'மாநில நெடுஞ்சாலை கையகப்படுத்தல்' },
  { code: 'IND_ACQ', nameEn: 'Industrial Acquisition', nameTa: 'தொழிற்பூங்கா கையகப்படுத்தல்' },
  { code: 'RAIL_ACQ', nameEn: 'Railway Acquisition', nameTa: 'ரயில்வே நிலம் கையகப்படுத்தல்' },
  { code: 'LAND_VAL', nameEn: 'Land Valuation', nameTa: 'நில மதிப்பீடு' },
  { code: 'COMP_ENH', nameEn: 'Compensation Enhancement', nameTa: 'இழப்பீடு உயர்வு கோரிக்கை' },
  { code: 'REHAB_RESET', nameEn: 'Rehabilitation & Resettlement', nameTa: 'மறுவாழ்வு & மீள்குடியேற்றம்' },
  { code: 'WILDLIFE_DMG', nameEn: 'Wildlife Crop Damage', nameTa: 'வனவிலங்கு பயிர் சேதம்' },
  { code: 'CALAMITY_COMP', nameEn: 'Natural Calamity Compensation', nameTa: 'இயற்கை பேரிடர் இழப்பீடு' },
  { code: 'CROP_INS', nameEn: 'Crop Insurance', nameTa: 'பயிர் காப்பீடு' },
  { code: 'LIVESTOCK_COMP', nameEn: 'Livestock Compensation', nameTa: 'கால்நடை இழப்பீடு' },
  { code: 'BENEFIT_REJ', nameEn: 'Government Benefit Rejection', nameTa: 'அரசு நலத்திட்ட நிராகரிப்பு' },
  { code: 'PATTA_RECORDS', nameEn: 'Patta & Land Records', nameTa: 'பட்டா & நில ஆவணங்கள்' },
  { code: 'AGRI_TENANCY', nameEn: 'Agricultural Tenancy', nameTa: 'விவசாயக் குத்தகை உரிமை' },
  { code: 'INHERITANCE', nameEn: 'Land Ownership & Inheritance', nameTa: 'நில உரிமை & வாரிசு' },
  { code: 'BOUNDARY', nameEn: 'Boundary & Pathway Disputes', nameTa: 'எல்லை & பாதை பிரச்சினை' },
  { code: 'AGRI_LOAN', nameEn: 'Agricultural Loan Disputes', nameTa: 'விவசாயக் கடன் பிரச்சினை' },
  { code: 'COOP_DISPUTE', nameEn: 'Cooperative Disputes', nameTa: 'கூட்டுறவு சங்கப் பிரச்சினை' },
  { code: 'WORKER_DISPUTE', nameEn: 'Agricultural Worker Disputes', nameTa: 'விவசாயத் தொழிலாளர் உரிமை' },
  { code: 'COMM_DISPUTE', nameEn: 'Agricultural Commercial Disputes', nameTa: 'வேளாண் வணிகப் பிரச்சினை' },
  { code: 'CONSUMER', nameEn: 'Consumer Protection', nameTa: 'நுகர்வோர் பாதுகாப்பு' },
  { code: 'ENV_DMG', nameEn: 'Environmental Damage', nameTa: 'சுற்றுச்சூழல் பாதிப்பு' },
  { code: 'WATER_RIGHTS', nameEn: 'Water Rights', nameTa: 'நீர் உரிமை' },
  { code: 'ELECTRICITY', nameEn: 'Electricity Issues', nameTa: 'வேளாண் மின்சாரப் பிரச்சினை' },
  { code: 'RTI', nameEn: 'RTI Applications', nameTa: 'தகவல் அறியும் உரிமை (RTI)' },
  { code: 'GOVT_REP', nameEn: 'Government Representations', nameTa: 'அரசு மனு & முறையீடுகள்' },
  { code: 'OTHER_LEGAL', nameEn: 'Other Farmer Legal Issues', nameTa: 'பிற விவசாயிகள் சட்டப் பிரச்சினைகள்' },
];

export const CONTRIBUTOR_TYPES = [
  { code: 'agri_family_advocate', labelEn: 'Advocate from Agricultural Family (Bar Verification Required)', labelTa: 'விவசாயக் குடும்ப வழக்கறிஞர் (பார் கவுன்சில் சரிபார்ப்பு)', isAdvocate: true },
  { code: 'practising_advocate', labelEn: 'Practising Advocate (Bar Verification Required)', labelTa: 'பணிபுரியும் வழக்கறிஞர் (பார் கவுன்சில் சரிபார்ப்பு)', isAdvocate: true },
  { code: 'law_graduate', labelEn: 'Law Graduate (Non-Practising Support Only)', labelTa: 'சட்டப் பட்டதாரி (வழக்கறிஞர் அல்லாத உதவி)', isAdvocate: false },
  { code: 'llm_graduate', labelEn: 'LLM Graduate (Research Support Only)', labelTa: 'முதுகலை சட்டப் பட்டதாரி (ஆய்வு உதவி)', isAdvocate: false },
  { code: 'law_student', labelEn: 'Law Student (Legal Literacy & Checklist Only)', labelTa: 'சட்ட மாணவர் (விழிப்புணர்வு & ஆவணப் பட்டியல் மட்டும்)', isAdvocate: false },
  { code: 'paralegal_volunteer', labelEn: 'Paralegal Volunteer (PLV)', labelTa: 'சட்டத் தன்னார்வலர் (PLV)', isAdvocate: false },
  { code: 'legal_academic', labelEn: 'Legal Academic / Faculty', labelTa: 'சட்டப் பேராசிரியர்', isAdvocate: false },
  { code: 'surveyor', labelEn: 'Qualified Land Surveyor', labelTa: 'தகுதிவாய்ந்த நில அளவர்', isAdvocate: false },
  { code: 'valuation_professional', labelEn: 'Valuation Professional', labelTa: 'சொத்து மதிப்பீட்டாளர்', isAdvocate: false },
  { code: 'general_volunteer', labelEn: 'General Farmer Support Volunteer', labelTa: 'பொது விவசாய நல தன்னார்வலர்', isAdvocate: false },
];

export const ACQUISITION_ENACTMENTS = [
  { code: 'RFCTLARR_2013', label: 'RFCTLARR Act, 2013 (Central Act 30 of 2013)' },
  { code: 'NH_ACT_1956', label: 'National Highways Act, 1956 (Arbitration under Sec 3G)' },
  { code: 'TN_HIGHWAYS_2001', label: 'Tamil Nadu Highways Act, 2001' },
  { code: 'TN_STATE_ENACTMENT', label: 'Tamil Nadu Industrial / State Acquisition Enactments' },
] as const;

export const COMPENSATION_REGISTRY_ITEMS = [
  {
    code: 'COMP-WILDLIFE-TN',
    version: 'v1.0',
    stage: 'NOTIFIED_POLICY',
    titleEn: 'Wildlife Crop Destruction Relief (Elephant / Wild Boar)',
    titleTa: 'வனவிலங்கு பயிர் சேத நிவாரணம் (யானை / காட்டுப்பன்றி)',
    dept: 'TN Forest Department',
    goRef: 'Verify Official TN Forest Dept GO (Unverified rates never published)',
    effectiveFrom: '2026-01-01',
    sourceUrl: 'https://www.forests.tn.gov.in/',
    docsEn: 'Patta/Adangal, Village Administrative Officer (VAO) certificate, Forest Ranger Mahazar, Geo-tagged damage photos.',
  },
  {
    code: 'COMP-SDRF-CALAMITY',
    version: 'v1.0',
    stage: 'NOTIFIED_POLICY',
    titleEn: 'Natural Calamity Relief (Flood, Drought, Cyclone, Heavy Rain)',
    titleTa: 'இயற்கை பேரிடர் நிவாரணம் (வெள்ளம், வறட்சி, புயல்)',
    dept: 'TN Revenue & Disaster Management',
    goRef: 'MHA SDRF / State Relief Norms (Distinguish Announcement vs Notified GO)',
    effectiveFrom: '2026-01-01',
    sourceUrl: 'https://www.tn.gov.in/department/28',
    docsEn: 'Crop loss >= 33% enumeration entry, Adangal extract, Aadhaar-seeded bank passbook (not stored here).',
  },
  {
    code: 'COMP-RFCTLARR-2013',
    version: 'v1.0',
    stage: 'NOTIFIED_POLICY',
    titleEn: 'Land Acquisition Statutory Compensation & R&R',
    titleTa: 'நிலம் கையகப்படுத்தல் சட்டப்பூர்வ இழப்பீடு & மறுவாழ்வு',
    dept: 'Revenue / Competent Authority for Land Acquisition',
    goRef: 'RFCTLARR Act 2013 / NH Act 1956 / TN Highways Act 2001',
    effectiveFrom: '2014-01-01',
    sourceUrl: 'https://www.indiacode.nic.in/',
    docsEn: 'Acquisition notification, Patta/FMB sketch, Sale deeds for market value comparison, Tree/Well valuation, Award copy.',
  },
];

export const LEGAL_KNOWLEDGE_ARTICLES = [
  {
    id: 'KNW-01',
    titleEn: 'Understanding RFCTLARR Act 2013 vs National Highways Act 1956',
    titleTa: 'நிலம் கையகப்படுத்தல் சட்டம் 2013 vs தேசிய நெடுஞ்சாலை சட்டம் 1956',
    summaryEn: 'Different acquisition laws carry distinct objection windows, compensation reference authorities, and arbitration timelines. Never assume one procedure applies to all acquisitions.',
    summaryTa: 'ஒவ்வொரு கையகப்படுத்தல் சட்டத்திற்கும் தனித்தனி ஆட்சேபனை மற்றும் இழப்பீடு உயர்வு நடைமுறைகள் உள்ளன. வழக்கறிஞரிடம் காலக்கெடுவை உறுதிப்படுத்தவும்.',
    sourceUrl: 'https://www.indiacode.nic.in/',
    publishedDate: '2026-12-01',
    verifiedDate: '2026-12-05',
    version: 'v1.0',
  },
  {
    id: 'KNW-02',
    titleEn: 'Free Legal Aid Under Section 12 — NALSA, TNSLSA, DLSA & TLSC',
    titleTa: 'இலவச சட்ட உதவி (NALSA 15100, TNSLSA, DLSA & TLSC)',
    summaryEn: 'Eligible farmers, women, SC/ST citizens, and persons facing disasters or low income can obtain free statutory legal aid by calling NALSA Helpline 15100 or visiting the District Legal Services Authority.',
    summaryTa: 'தகுதியுடைய விவசாயிகள், பெண்கள், பேரிடர் பாதிக்கப்பட்டோர் NALSA 15100 அல்லது மாவட்ட சட்டப் பணிகள் ஆணையம் (DLSA) மூலம் இலவச சட்ட உதவி பெறலாம்.',
    sourceUrl: 'https://nalsa.gov.in/',
    publishedDate: '2026-12-01',
    verifiedDate: '2026-12-05',
    version: 'v1.0',
  },
  {
    id: 'KNW-03',
    titleEn: 'Using RTI Act 2005 for Land Records, Awards & Pending Relief Claims',
    titleTa: 'பட்டா, இழப்பீட்டு ஆணை & நிலுவை நிவாரணத்திற்கு RTI சட்டம் 2005 பயன்பாடு',
    summaryEn: 'Farmers can request certified copies of crop damage inspection reports, land acquisition award calculations, and benefit rejection reasons under the Right to Information Act 2005.',
    summaryTa: 'பயிர் சேத அறிக்கை, நில மதிப்பீட்டு கணக்கீடு மற்றும் திட்ட நிராகரிப்பு காரணங்களை RTI மூலம் எழுத்துப்பூர்வமாகப் பெறலாம்.',
    sourceUrl: 'https://rtionline.tn.gov.in/',
    publishedDate: '2026-12-01',
    verifiedDate: '2026-12-05',
    version: 'v1.0',
  },
];

export const STEP18_SYNTHETIC_BASELINE = {
  label: 'Clearly Labelled Synthetic Demo Baseline (Dharmapuri, Krishnagiri, Thanjavur, Namakkal, Coimbatore)',
  legalRequests: 50,
  landAcquisitionCases: 20,
  compensationMatters: 30,
  collectiveMatters: 10,
  legalVolunteers: 20,
  advocateVerifications: 10,
  legalAidReferrals: 20,
  resolvedMatters: 15,
};
