export interface MasterItem {
  code: string;
  nameEn: string;
  nameTa: string;
  categoryCode?: string;
}

export const DHARMAPURI_CONSTITUENCIES: Array<{ code: '057' | '058' | '059' | '060' | '061'; nameEn: string; nameTa: string }> = [
  { code: '057', nameEn: '057 Palacode', nameTa: '057 பாலக்கோடு' },
  { code: '058', nameEn: '058 Pennagaram', nameTa: '058 பென்னாகரம்' },
  { code: '059', nameEn: '059 Dharmapuri', nameTa: '059 தருமபுரி' },
  { code: '060', nameEn: '060 Pappireddipatti', nameTa: '060 பாப்பிரெட்டிப்பட்டி' },
  { code: '061', nameEn: '061 Harur (SC)', nameTa: '061 அரூர் (தனி)' },
];

export const EMPLOYMENT_CATEGORIES: MasterItem[] = [
  { code: 'AGRICULTURE', nameEn: 'Agriculture & Allied', nameTa: 'வேளாண்மை & சார்ந்த துறைகள்' },
  { code: 'ENGINEERING', nameEn: 'Engineering', nameTa: 'பொறியியல்' },
  { code: 'IT', nameEn: 'Information Technology', nameTa: 'தகவல் தொழில்நுட்பம்' },
  { code: 'ARTS', nameEn: 'Arts & Humanities', nameTa: 'கலை & மானுடவியல்' },
  { code: 'SCIENCE', nameEn: 'Science & Research', nameTa: 'அறிவியல் & ஆராய்ச்சி' },
  { code: 'COMMERCE', nameEn: 'Commerce & Finance', nameTa: 'வணிகம் & நிதி' },
  { code: 'HEALTHCARE', nameEn: 'Healthcare & Veterinary', nameTa: 'மருத்துவம் & கால்நடை' },
  { code: 'EDUCATION', nameEn: 'Education & Training', nameTa: 'கல்வி & பயிற்சி' },
  { code: 'LEGAL', nameEn: 'Legal & Compliance', nameTa: 'சட்டம் & இணக்கம்' },
  { code: 'MANUFACTURING', nameEn: 'Manufacturing & Processing', nameTa: 'உற்பத்தி & பதப்படுத்தல்' },
  { code: 'SKILLED_TRADES', nameEn: 'Skilled Trades', nameTa: 'திறன் பணிகள்' },
  { code: 'CONSTRUCTION', nameEn: 'Construction & Civil', nameTa: 'கட்டுமானம்' },
  { code: 'TRANSPORTATION', nameEn: 'Transportation & Logistics', nameTa: 'போக்குவரத்து & தளவாடம்' },
  { code: 'TOURISM', nameEn: 'Tourism & Hospitality', nameTa: 'சுற்றுலா & விருந்தோம்பல்' },
  { code: 'RETAIL', nameEn: 'Retail & Sales', nameTa: 'சில்லறை விற்பனை' },
  { code: 'SHG', nameEn: 'SHGs & FPOs', nameTa: 'மகளிர் சுயஉதவிக் குழு & FPO' },
  { code: 'INTERNSHIP', nameEn: 'Internships', nameTa: 'பயிற்சிப் பணிகள் (Internship)' },
  { code: 'APPRENTICESHIP', nameEn: 'Apprenticeships', nameTa: 'தொழில் பழகுநர்' },
  { code: 'GENERAL', nameEn: 'General Employment', nameTa: 'பொது வேலைவாய்ப்பு' },
];

export const QUALIFICATIONS_MASTER: MasterItem[] = [
  { code: 'NO_FORMAL', nameEn: 'Practical Skills Only (No Formal Degree)', nameTa: 'நடைமுறைத் திறன் (பட்டம் தேவையில்லை)' },
  { code: 'SCHOOL_10', nameEn: '10th / SSLC', nameTa: '10-ஆம் வகுப்பு' },
  { code: 'SCHOOL_12', nameEn: '12th / HSC', nameTa: '12-ஆம் வகுப்பு' },
  { code: 'ITI', nameEn: 'ITI / Trade Certificate', nameTa: 'தொழிற்பயிற்சி (ITI)' },
  { code: 'DIPLOMA', nameEn: 'Diploma / Polytechnic', nameTa: 'பட்டயப் படிப்பு' },
  { code: 'UG_AGRI', nameEn: 'B.Sc Agriculture / Horticulture', nameTa: 'இளங்கலை வேளாண்மை' },
  { code: 'UG_ENG', nameEn: 'B.E / B.Tech', nameTa: 'இளங்கலைப் பொறியியல்' },
  { code: 'UG_GEN', nameEn: 'B.A / B.Sc / B.Com / BBA', nameTa: 'இளங்கலைப் பட்டம் (UG)' },
  { code: 'PG', nameEn: 'M.Sc / M.Tech / MBA / M.Com', nameTa: 'முதுகலைப் பட்டம் (PG)' },
  { code: 'PROF', nameEn: 'BVSc / MBBS / LLB / CA', nameTa: 'தொழில்முறைப் பட்டம்' },
];

export const SKILLS_MASTER: MasterItem[] = [
  { code: 'HARVESTING', categoryCode: 'AGRICULTURE', nameEn: 'Crop Harvesting & Grading', nameTa: 'பயிர் அறுவடை & தரம் பிரித்தல்' },
  { code: 'TRACTOR_DRIVING', categoryCode: 'AGRICULTURE', nameEn: 'Tractor & Harvester Operation', nameTa: 'டிராக்டர் / இயந்திர இயக்கம்' },
  { code: 'DRIP_INSTALL', categoryCode: 'AGRICULTURE', nameEn: 'Drip & Sprinkler Installation', nameTa: 'சொட்டு நீர் அமைப்பு' },
  { code: 'DAIRY_CARE', categoryCode: 'HEALTHCARE', nameEn: 'Dairy & Livestock Care', nameTa: 'கால்நடை பராமரிப்பு' },
  { code: 'MOTOR_REPAIR', categoryCode: 'SKILLED_TRADES', nameEn: 'Borewell & Pump Motor Repair', nameTa: 'ஆழ்துளை மோட்டார் பழுது நீக்கம்' },
  { code: 'SOLAR_TECH', categoryCode: 'ENGINEERING', nameEn: 'Solar Pump Installation', nameTa: 'சூரிய மின் பம்ப் அமைப்பு' },
  { code: 'REACT_PYTHON', categoryCode: 'IT', nameEn: 'React / Python / Full-Stack', nameTa: 'மென்பொருள் நிரலாக்கம்' },
  { code: 'TALLY_GST', categoryCode: 'COMMERCE', nameEn: 'Tally / GST / FPO Accounting', nameTa: 'கணக்கியல் & GST' },
  { code: 'SHG_MARKETING', categoryCode: 'SHG', nameEn: 'SHG Packaging & Direct Marketing', nameTa: 'SHG சந்தைப்படுத்தல்' },
  { code: 'COLD_CHAIN', categoryCode: 'TRANSPORTATION', nameEn: 'Agri Transport & Cold Storage', nameTa: 'குளிர்பதன & போக்குவரத்து' },
];

export const DESIGNATIONS_MASTER: MasterItem[] = [
  { code: 'HARVEST_WORKER', categoryCode: 'AGRICULTURE', nameEn: 'Harvesting & Farm Worker', nameTa: 'அறுவடை & பண்ணைத் தொழிலாளி' },
  { code: 'TRACTOR_OPERATOR', categoryCode: 'AGRICULTURE', nameEn: 'Tractor / Harvester Operator', nameTa: 'டிராக்டர் ஓட்டுநர்' },
  { code: 'DRIP_TECH', categoryCode: 'AGRICULTURE', nameEn: 'Drip Irrigation Technician', nameTa: 'சொட்டு நீர் தொழில்நுட்பர்' },
  { code: 'FPO_MANAGER', categoryCode: 'SHG', nameEn: 'FPO / SHG Operations Manager', nameTa: 'FPO / SHG மேலாளர்' },
  { code: 'VET_DOCTOR', categoryCode: 'HEALTHCARE', nameEn: 'Veterinary Consultant', nameTa: 'கால்நடை மருத்துவர்' },
  { code: 'SOFTWARE_DEV', categoryCode: 'IT', nameEn: 'Software / Web Developer', nameTa: 'மென்பொருள் உருவாக்குநர்' },
  { code: 'SITE_ENGINEER', categoryCode: 'ENGINEERING', nameEn: 'Civil / Electrical Site Engineer', nameTa: 'தளப் பொறியாளர்' },
  { code: 'ELECTRICIAN', categoryCode: 'SKILLED_TRADES', nameEn: 'Electrician / Motor Winder', nameTa: 'மின்சாரத் தொழில்நுட்பர்' },
  { code: 'ACCOUNTANT', categoryCode: 'COMMERCE', nameEn: 'Accountant / Tally Executive', nameTa: 'கணக்காளர்' },
  { code: 'DRIVER_HEAVY', categoryCode: 'TRANSPORTATION', nameEn: 'Commercial Logistics Driver', nameTa: 'வணிக ஓட்டுநர்' },
];
