export interface ServiceCategoryDef {
  code: string;
  letter: string;
  nameEn: string;
  nameTa: string;
  purposeEn: string;
  purposeTa: string;
  subcategories: string[];
  featuredOnHome?: boolean;
}

export const SERVICE_CATEGORIES: ServiceCategoryDef[] = [
  { code: 'LEGAL', letter: 'A', nameEn: 'Legal Help', nameTa: 'சட்ட உதவி', purposeEn: 'Insurance claims, compensation & land disputes', purposeTa: 'காப்பீடு, இழப்பீடு & நிலப் பிரச்சினை', subcategories: ['Crop Insurance Claims', 'Land Acquisition Compensation', 'Wildlife Damage Compensation', 'Patta & Land Records'], featuredOnHome: true },
  { code: 'VETERINARY', letter: 'B', nameEn: 'Veterinary', nameTa: 'கால்நடை மருத்துவம்', purposeEn: 'Treatment for cattle, goats, sheep & poultry', purposeTa: 'மாடு, ஆடு, கோழி சிகிச்சை & தடுப்பூசி', subcategories: ['Cow & Buffalo Treatment', 'Goat & Sheep Treatment', 'Emergency Vet Visit', 'Vaccination & AI'], featuredOnHome: true },
  { code: 'SEEDS_NURSERY', letter: 'C', nameEn: 'Seeds & Plants', nameTa: 'விதைகள் & நாற்றங்கால்', purposeEn: 'Seeds, saplings, grafting & nurseries', purposeTa: 'விதைகள், தென்னை & பழக் கன்றுகள்', subcategories: ['Paddy & Millet Seeds', 'Coconut Saplings', 'Fruit & Vegetable Seedlings', 'Organic Planting Material'], featuredOnHome: true },
  { code: 'MACHINERY', letter: 'D', nameEn: 'Machinery', nameTa: 'இயந்திர வாடகை', purposeEn: 'Tractor, harvester, JCB & equipment rental', purposeTa: 'டிராக்டர், ஹார்வெஸ்டர், ஜேசிபி வாடகை', subcategories: ['Paddy Harvester', 'Tractor & Rotavator', 'Power / Drone Sprayer', 'JCB / Earthmoving'], featuredOnHome: true },
  { code: 'BOREWELL_WATER', letter: 'E', nameEn: 'Borewell & Irrigation', nameTa: 'ஆழ்துளை & பாசனம்', purposeEn: 'Borewell, well digging, pumps & drip', purposeTa: 'ஆழ்துளை கிணறு, மோட்டார் & சொட்டு நீர்', subcategories: ['Borewell Drilling', 'Motor Pump Repair', 'Drip & Sprinkler Setup', 'Solar Pumps'], featuredOnHome: true },
  { code: 'CROP_EXPERTS', letter: 'F', nameEn: 'Crop Experts', nameTa: 'பயிர் நிபுணர்கள்', purposeEn: 'Soil testing, pests, diseases & crop guidance', purposeTa: 'மண் பரிசோதனை, பூச்சி & பயிர் ஆலோசனை', subcategories: ['Soil & Water Testing', 'Plant Disease Diagnosis', 'Organic Farming Advisory', 'KVK / TNAU Farm Visit'], featuredOnHome: true },
  { code: 'FARM_LABOUR', letter: 'G', nameEn: 'Farm Labour', nameTa: 'வேளாண் தொழிலாளர்கள்', purposeEn: 'Planting, harvesting & field workers', purposeTa: 'நடவு, அறுவடை & தென்னை ஏறுபவர்', subcategories: ['Planting Workers', 'Harvesting Team', 'Coconut Climbers', 'Skilled Operators'], featuredOnHome: true },
  { code: 'TRANSPORT', letter: 'I', nameEn: 'Transport', nameTa: 'போக்குவரத்து', purposeEn: 'Produce delivery & shared vehicle booking', purposeTa: 'விளைபொருள் & பகிர்வு வாகனம்', subcategories: ['Farm-to-Market Mini Truck', 'Shared Transport', 'Cold-Chain Transport', 'Livestock Transport'], featuredOnHome: true },
  { code: 'STORAGE', letter: 'J', nameEn: 'Storage', nameTa: 'சேமிப்பு கிடங்கு', purposeEn: 'Cold storage, warehouses & drying', purposeTa: 'குளிர்பதன & தானிய சேமிப்பு', subcategories: ['Cold Storage', 'Grain Warehouse', 'Onion/Potato Storage', 'Drying & Grading'], featuredOnHome: true },
  { code: 'FINANCE_SCHEMES', letter: 'L', nameEn: 'Finance & Schemes', nameTa: 'நிதி & அரசு திட்டம்', purposeEn: 'Loans, subsidies, insurance & applications', purposeTa: 'கடன், மானியம் & காப்பீட்டு உதவி', subcategories: ['Crop Insurance Enrolment', 'KCC / Agri Loan Help', 'Subsidy Application', 'Scheme Eligibility'], featuredOnHome: true },
  { code: 'CONSTRUCTION', letter: 'H', nameEn: 'Construction', nameTa: 'பண்ணைக் கட்டுமானம்', purposeEn: 'Farm sheds, fencing, ponds & polyhouses', purposeTa: 'கொட்டகை, வேலி & பண்ணைக்குட்டை', subcategories: ['Solar / Chain Fencing', 'Cattle & Poultry Sheds', 'Farm Pond & Levelling', 'Polyhouse / Shade-Net'], featuredOnHome: true },
  { code: 'MARKETING', letter: 'P', nameEn: 'Marketing', nameTa: 'சந்தைப்படுத்தல்', purposeEn: 'Buyers, processing, packaging & FPOs', purposeTa: 'வாங்குபவர், பேக்கேஜிங் & FPO', subcategories: ['Direct Buyers', 'FPO Setup Guidance', 'Grading & Packaging', 'Export Guidance'], featuredOnHome: true },
  { code: 'PROCESSING', letter: 'K', nameEn: 'Processing & Value Add', nameTa: 'பதப்படுத்தல்', purposeEn: 'Rice/flour milling, oil extraction & spices', purposeTa: 'அரைவை, எண்ணெய் & மசாலா ஆலை', subcategories: ['Rice & Flour Mill', 'Cold-Pressed Oil', 'Turmeric & Spice Processing'] },
  { code: 'ELECTRICITY', letter: 'M', nameEn: 'Electricity & Utilities', nameTa: 'வேளாண் மின்சாரம்', purposeEn: 'Agri power connection, motor & solar', purposeTa: 'மின் இணைப்பு, மோட்டார் & சோலார்', subcategories: ['Pump Motor Repair', 'Transformer Complaint', 'Solar Electrification'] },
  { code: 'ANIMAL_FEED', letter: 'N', nameEn: 'Animal Feed & Sheds', nameTa: 'கால்நடை தீவனம்', purposeEn: 'Cattle/goat/poultry feed, silage & setup', purposeTa: 'பசுந்தீவனம், கலப்புத் தீவனம்', subcategories: ['Cattle & Goat Feed', 'Silage & Fodder', 'Dairy Farm Setup'] },
  { code: 'FISHERIES', letter: 'O', nameEn: 'Fisheries & Aquaculture', nameTa: 'மீன்வளர்ப்பு', purposeEn: 'Fish seed, pond construction & aerators', purposeTa: 'மீன் குஞ்சு, குளம் & காற்றாடி', subcategories: ['Fish Seed Supply', 'Pond Cleaning', 'Aerator Rental'] },
  { code: 'TRAINING_SUPPORT', letter: 'Q', nameEn: 'Training & Free Support', nameTa: 'இலவச பயிற்சி & உதவி', purposeEn: 'Free KVK training, NGOs & volunteers', purposeTa: 'இலவச KVK பயிற்சி & தன்னார்வலர்', subcategories: ['Free KVK Training', 'Women Farmer Support', 'Digital Literacy Aid'] },
];

export const VERIFICATION_BADGES: Record<string, { labelEn: string; labelTa: string; color: string }> = {
  BASIC_PROFILE: { labelEn: 'Basic Profile', labelTa: 'அடிப்படை சுயவிவரம்', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  IDENTITY_VERIFIED: { labelEn: 'Identity Verified', labelTa: 'அடையாளம் சரிபார்க்கப்பட்டது', color: 'bg-teal-50 text-teal-800 border-teal-200' },
  BUSINESS_VERIFIED: { labelEn: 'Business Verified', labelTa: 'வணிகம் சரிபார்க்கப்பட்டது', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  PROFESSIONAL_VERIFIED: { labelEn: 'Professional Verified', labelTa: 'தொழில்முறை சரிபார்க்கப்பட்டது', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  INSTITUTION_VERIFIED: { labelEn: 'Institution Verified', labelTa: 'அரசு/நிறுவன சரிபார்ப்பு', color: 'bg-rose-50 text-rose-900 border-rose-200' },
  COMMUNITY_CONTRIBUTOR: { labelEn: 'Community Contributor', labelTa: 'சமூகப் பங்களிப்பாளர்', color: 'bg-amber-50 text-amber-900 border-amber-200' },
};

export const PROVIDER_TYPES = [
  'INDIVIDUAL_PROVIDER',
  'REGISTERED_BUSINESS',
  'VETERINARY_PROFESSIONAL',
  'ADVOCATE',
  'AGRICULTURAL_EXPERT',
  'MACHINERY_OWNER',
  'EQUIPMENT_RENTAL',
  'NURSERY_SUPPLIER',
  'FARMER_GROUP',
  'FPO',
  'COOPERATIVE_SOCIETY',
  'NGO',
  'VOLUNTEER',
  'GOVT_INSTITUTION',
  'TRAINING_INSTITUTION',
] as const;
