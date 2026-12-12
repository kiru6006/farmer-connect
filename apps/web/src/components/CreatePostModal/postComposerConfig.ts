import { formatGeoSummary, type GeoSelectionValue } from '../../data/tnGeoMaster';

export type PostCategoryKey =
  | 'sell_produce'
  | 'buy_products'
  | 'sell_farm_products'
  | 'offer_service'
  | 'need_service'
  | 'employment'
  | 'transport'
  | 'ask_expert'
  | 'community';

export interface PostMediaItem {
  id: string;
  kind: 'image' | 'video';
  name: string;
  dataUrl: string;
  sizeBytes: number;
  caption: string;
}

export interface PostComposerDraft {
  id?: string;
  category: PostCategoryKey;
  title: string;
  body: string;
  scheduleDateTime: string;
  geo: GeoSelectionValue;
  media: PostMediaItem[];
  specs: Record<string, string>;
  contactPref: 'IN_APP' | 'CALL_AFTER_CONSENT' | 'BOTH';
}

export interface PostCategoryMeta {
  key: PostCategoryKey;
  labelEn: string;
  labelTa: string;
  descEn: string;
  descTa: string;
  instructionEn: string;
  instructionTa: string;
  placeholderEn: string;
  placeholderTa: string;
  templateEn: string;
  ctaEn: string;
  ctaTa: string;
  legacyPostType: string;
  badgeColor: string;
}

export const POST_CATEGORIES: PostCategoryMeta[] = [
  {
    key: 'sell_produce',
    labelEn: 'Sell Produce',
    labelTa: 'விளைபொருள் விற்பனை',
    descEn: 'Advertise crops & harvest',
    descTa: 'பயிர் மற்றும் அறுவடை விற்பனை',
    instructionEn: 'Enter crop, quantity, expected price, harvest date, and approximate village.',
    instructionTa: 'பயிர், அளவு, எதிர்பார்க்கும் விலை, அறுவடை தேதி மற்றும் கிராமத்தை உள்ளிடவும்.',
    placeholderEn: 'Describe your crop quality, harvest date, quantity, packaging and pickup details.',
    placeholderTa: 'பயிர் தரம், அறுவடை தேதி, அளவு, பேக்கிங் மற்றும் விவரங்களை எழுதவும்.',
    templateEn: '**Crop Quality:** Grade A fresh harvest\n**Packaging:** 25 kg crates\n- Direct farm pickup available\n- Price negotiable for bulk FPO/buyers',
    ctaEn: 'Contact Seller',
    ctaTa: 'விற்பனையாளரைத் தொடர்பு கொள்',
    legacyPostType: 'I Have Produce',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    key: 'buy_products',
    labelEn: 'Buy Products',
    labelTa: 'பொருட்கள் தேவை',
    descEn: 'Request crops, seeds or inputs',
    descTa: 'விதை, உரம், பயிர் தேவை',
    instructionEn: 'Specify product required, quantity, budget, and preferred delivery/pickup.',
    instructionTa: 'தேவையான பொருள், அளவு, பட்ஜெட் மற்றும் விநியோக விவரத்தை உள்ளிடவும்.',
    placeholderEn: 'Describe what agricultural product you need, preferred variety, quantity and required date.',
    placeholderTa: 'தேவையான பொருள், ரகம், அளவு மற்றும் தேவையான தேதியை எழுதவும்.',
    templateEn: '**Product Needed:** Quality seedlings / inputs\n- Preferred delivery or nearby pickup\n- Payment on verification',
    ctaEn: 'Send Enquiry',
    ctaTa: 'விசாரணை அனுப்பு',
    legacyPostType: 'I Need Products',
    badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  {
    key: 'sell_farm_products',
    labelEn: 'Sell Farm Products',
    labelTa: 'விதை / நாற்று / கால்நடை',
    descEn: 'Seeds, saplings, livestock & nursery',
    descTa: 'விதைகள், நாற்றுகள், கால்நடைகள்',
    instructionEn: 'List variety, batch/health details, quantity, and price.',
    instructionTa: 'ரகம், அளவு, தரம் மற்றும் விலையை உள்ளிடவும்.',
    placeholderEn: 'Describe saplings, seeds, or livestock details, age/variety, and availability.',
    placeholderTa: 'விதை, நாற்று அல்லது கால்நடை விவரம் மற்றும் விலையை எழுதவும்.',
    templateEn: '**Variety / Breed:** Certified local variety\n- Ready for immediate planting / farm pickup',
    ctaEn: 'Contact Seller',
    ctaTa: 'தொடர்பு கொள்',
    legacyPostType: 'I Have Produce',
    badgeColor: 'bg-lime-50 text-lime-800 border-lime-200',
  },
  {
    key: 'offer_service',
    labelEn: 'Offer a Service',
    labelTa: 'சேவை வழங்குகிறேன்',
    descEn: 'Machinery, vet, borewell, labour',
    descTa: 'இயந்திரம், கால்நடை, ஆழ்துளை சேவை',
    instructionEn: 'Describe equipment/expertise, pricing method, and operating area.',
    instructionTa: 'இயந்திரம்/சேவை விவரம், கட்டணம் மற்றும் சேவைப் பகுதியை உள்ளிடவும்.',
    placeholderEn: 'Describe your machinery or service, operator/fuel inclusion, pricing and operating area.',
    placeholderTa: 'உங்கள் இயந்திரம்/சேவை, கட்டணம் மற்றும் செயல்படும் பகுதியை எழுதவும்.',
    templateEn: '**Equipment / Service:** Available with trained operator\n- Fuel extra / negotiable\n- Serving nearby blocks',
    ctaEn: 'Request Service',
    ctaTa: 'சேவை கோரு',
    legacyPostType: 'I Offer a Service',
    badgeColor: 'bg-rose-50 text-rose-900 border-rose-200',
  },
  {
    key: 'need_service',
    labelEn: 'Need a Service',
    labelTa: 'சேவை தேவை',
    descEn: 'Request harvester, vet, legal, etc.',
    descTa: 'அறுவடை, கால்நடை, சட்ட உதவி தேவை',
    instructionEn: 'Select service type, required date, urgency, and location.',
    instructionTa: 'தேவையான சேவை, தேதி, அவசர நிலை மற்றும் இடத்தை உள்ளிடவும்.',
    placeholderEn: 'Describe the service required, land area or animal details, required date and urgency.',
    placeholderTa: 'தேவையான சேவை, நிலப் பரப்பு அல்லது கால்நடை விவரத்தை எழுதவும்.',
    templateEn: '**Requirement:** Urgent farm service needed\n- Clear road access available\n- Please share quotation',
    ctaEn: 'Respond to Request',
    ctaTa: 'பதில் அளி',
    legacyPostType: 'I Need a Service',
    badgeColor: 'bg-amber-50 text-amber-900 border-amber-200',
  },
  {
    key: 'employment',
    labelEn: 'Employment',
    labelTa: 'வேலை / பணியாளர்கள்',
    descEn: 'Find farm workers or post jobs',
    descTa: 'பண்ணை தொழிலாளர்கள் / வேலைவாய்ப்பு',
    instructionEn: 'Enter job title, worker count, daily wage/salary, and work duration.',
    instructionTa: 'வேலை பெயர், ஆட்கள் எண்ணிக்கை, கூலி/சம்பளம் மற்றும் கால அளவை உள்ளிடவும்.',
    placeholderEn: 'Describe the type of work, number of workers, work duration, daily wage and location.',
    placeholderTa: 'வேலை வகை, ஆட்கள் எண்ணிக்கை, தினக்கூலி மற்றும் நேரத்தை எழுதவும்.',
    templateEn: '**Work Type:** Seasonal harvesting / field work\n- Working hours: 7:00 AM – 2:00 PM\n- Lunch / transport details included',
    ctaEn: 'Apply for Job',
    ctaTa: 'விண்ணப்பி',
    legacyPostType: 'Find Workers',
    badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    key: 'transport',
    labelEn: 'Transport',
    labelTa: 'பகிர்வு வாகனம் / போக்குவரத்து',
    descEn: 'Offer spare capacity or need vehicle',
    descTa: 'வாகன இடம் பகிர்வு / தேவை',
    instructionEn: 'Specify pickup area, destination market, capacity/weight, and departure date.',
    instructionTa: 'ஏற்றும் இடம், செல்லும் சந்தை, எடை மற்றும் புறப்படும் தேதியை உள்ளிடவும்.',
    placeholderEn: 'Describe what needs to be transported, pickup area, destination and preferred date.',
    placeholderTa: 'பொருள் எடை, ஏற்றும் இடம், செல்லும் சந்தை மற்றும் தேதியை எழுதவும்.',
    templateEn: '**Route:** Farm area → Wholesale Market\n- Shared transport cost split fairly by weight\n- Loading assistance available',
    ctaEn: 'Request Transport',
    ctaTa: 'வாகனம் கோரு',
    legacyPostType: 'Need Transport',
    badgeColor: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  {
    key: 'ask_expert',
    labelEn: 'Ask an Expert',
    labelTa: 'நிபுணரிடம் கேள்வி',
    descEn: 'Crop, soil, pest or livestock query',
    descTa: 'பயிர், மண், பூச்சி, கால்நடை ஆலோசனை',
    instructionEn: 'Mention crop/livestock, visible symptoms, start date, and attach clear photos.',
    instructionTa: 'பயிர்/கால்நடை, அறிகுறிகள், தொடங்கிய தேதி மற்றும் படங்களை இணைக்கவும்.',
    placeholderEn: 'Describe your problem, crop stage, symptoms and what help you need.',
    placeholderTa: 'பயிர் நிலை, அறிகுறிகள் மற்றும் தேவையான ஆலோசனையை எழுதவும்.',
    templateEn: '**Crop Stage:** Flowering / Fruiting\n**Symptoms Observed:** Leaf curling / yellowing\n- Started 4 days ago after rain',
    ctaEn: 'Ask a Question',
    ctaTa: 'பதில் அளி',
    legacyPostType: 'Ask an Expert',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
  },
  {
    key: 'community',
    labelEn: 'Community',
    labelTa: 'விவசாயிகள் குழு பதிவு',
    descEn: 'Updates, meetings & local news',
    descTa: 'கூட்டங்கள், உள்ளூர் செய்திகள்',
    instructionEn: 'Share a helpful update, FPO meeting notice, or collective farmer discussion.',
    instructionTa: 'பயனுள்ள தகவல், கூட்டம் அல்லது குழு விவாதத்தைப் பகிரவும்.',
    placeholderEn: 'Write your update, meeting schedule, or discussion topic for fellow farmers.',
    placeholderTa: 'விவசாயிகளுக்கான தகவல் அல்லது கலந்துரையாடல் பதிவை எழுதவும்.',
    templateEn: '**Community Update:**\n- Key details and date/time\n- Open for nearby farmers',
    ctaEn: 'View Discussion',
    ctaTa: 'விவாதம் பார்',
    legacyPostType: 'Community Post',
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
  },
];

export function getCategoryMeta(key: PostCategoryKey): PostCategoryMeta {
  return POST_CATEGORIES.find((c) => c.key === key) || POST_CATEGORIES[0];
}

export function draftToPostPayload(
  draft: PostComposerDraft,
  status: 'DRAFT' | 'PUBLISHED',
  ownerName: string
) {
  const meta = getCategoryMeta(draft.category);
  return {
    postType: meta.legacyPostType,
    categoryKey: draft.category,
    status,
    ownerName,
    title: draft.title.trim() || `${meta.labelEn} Draft`,
    summary: draft.body.trim(),
    cropOrItem: draft.specs.cropName || draft.specs.productRequired || draft.specs.cropOrLivestock,
    quantity: draft.specs.quantity ? Number(draft.specs.quantity) : undefined,
    unit: draft.specs.unit || 'kg',
    userPostedPriceInr: draft.specs.price ? Number(draft.specs.price) : undefined,
    district: draft.geo.districtNameEn,
    talukOrBlock: draft.geo.blockNameEn || draft.geo.talukNameEn || draft.geo.districtNameEn,
    villageApprox: formatGeoSummary(draft.geo, 'en'),
    geo: draft.geo,
    scheduleDateTime: draft.scheduleDateTime,
    media: draft.media,
    specs: draft.specs,
  };
}

export function validatePostDraft(draft: PostComposerDraft): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!draft.title.trim() || draft.title.trim().length < 4) {
    errors.title = 'Enter a clear title (at least 4 characters).';
  }
  if (!draft.body.trim() || draft.body.trim().length < 10) {
    errors.body = 'Provide a short description (at least 10 characters).';
  }
  if (!draft.geo.districtId) {
    errors.location = 'Select at least a Tamil Nadu district.';
  }

  if (draft.category === 'sell_produce' || draft.category === 'sell_farm_products') {
    if (!draft.specs.cropName?.trim()) errors.cropName = 'Enter crop or product name.';
    if (!draft.specs.quantity || Number(draft.specs.quantity) <= 0) errors.quantity = 'Enter a valid quantity > 0.';
    if (!draft.specs.price || Number(draft.specs.price) <= 0) errors.price = 'Enter expected price > 0.';
  } else if (draft.category === 'buy_products') {
    if (!draft.specs.productRequired?.trim()) errors.productRequired = 'Enter product required.';
    if (!draft.specs.quantity || Number(draft.specs.quantity) <= 0) errors.quantity = 'Enter required quantity.';
  } else if (draft.category === 'offer_service' || draft.category === 'need_service') {
    if (!draft.specs.serviceCategory?.trim()) errors.serviceCategory = 'Select a service category.';
  } else if (draft.category === 'employment') {
    if (!draft.specs.workersCount || Number(draft.specs.workersCount) <= 0) errors.workersCount = 'Enter number of workers.';
    if (!draft.specs.wage?.trim()) errors.wage = 'Enter daily wage or salary.';
  } else if (draft.category === 'transport') {
    if (!draft.specs.destination?.trim()) errors.destination = 'Enter destination market or route.';
  } else if (draft.category === 'ask_expert') {
    if (!draft.specs.cropOrLivestock?.trim()) errors.cropOrLivestock = 'Enter crop or livestock type.';
  }

  return errors;
}
