export const EXCHANGE_POST_TYPES = [
  { code: 'I Have Produce', ta: 'விளைபொருள் உள்ளது', filter: 'produce' },
  { code: 'I Need Buyers', ta: 'வாங்குபவர் தேவை', filter: 'buyers' },
  { code: 'I Need Products', ta: 'விளைபொருள் தேவை', filter: 'buyers' },
  { code: 'I Have Seeds', ta: 'விதைகள் உள்ளன', filter: 'seeds' },
  { code: 'I Have Plants', ta: 'நாற்றுகள் / கன்றுகள் உள்ளன', filter: 'seeds' },
  { code: 'Need Transport', ta: 'வாகனம் தேவை', filter: 'transport' },
  { code: 'Share Transport', ta: 'பகிர்வு வாகனம்', filter: 'transport' },
  { code: 'Vehicle Available', ta: 'வாகனம் தயார்', filter: 'transport' },
  { code: 'Need Storage', ta: 'சேமிப்பு கிடங்கு தேவை', filter: 'services' },
  { code: 'Have Storage', ta: 'சேமிப்பு கிடங்கு உள்ளது', filter: 'services' },
  { code: 'Need Agricultural Service', ta: 'வேளாண் சேவை தேவை', filter: 'services' },
  { code: 'Offer Agricultural Service', ta: 'வேளாண் சேவை வழங்குகிறேன்', filter: 'services' },
] as const;

import { TN_38_DISTRICTS, TN_DEVELOPMENT_BLOCKS, TN_TALUKS } from './tnGeoMaster';

export const PRODUCE_UNITS = ['kg', 'quintal', 'tonne', 'bag', 'crate', 'bundle'] as const;

export const TN_DUAL_GEO_DISTRICTS = TN_38_DISTRICTS.map((d) => ({
  lgd: d.lgdCode,
  nameEn: d.nameEn,
  nameTa: d.nameTa,
  taluks: TN_TALUKS.filter((t) => t.districtId === d.id).map((t) => t.nameEn),
  blocks: TN_DEVELOPMENT_BLOCKS.filter((b) => b.districtId === d.id).map((b) => `${b.nameEn} Block`),
}));

export const OFFICIAL_REFERENCE_PRICES: Record<string, { modalPerKgInr: number; source: string; date: string }> = {
  Tomato: { modalPerKgInr: 23.5, source: 'AGMARKNET Official Ref (Demo)', date: '2026-12-12' },
  Mango: { modalPerKgInr: 48.5, source: 'AGMARKNET Official Ref (Demo)', date: '2026-12-12' },
  'Finger Millet': { modalPerKgInr: 37.5, source: 'AGMARKNET Official Ref (Demo)', date: '2026-12-12' },
  Turmeric: { modalPerKgInr: 132.0, source: 'AGMARKNET Official Ref (Demo)', date: '2026-12-12' },
};

export const SECTION22_DEMO_COUNTS = {
  producePosts: 100,
  buyerRequirements: 50,
  sharedTransportListings: 30,
  vehicleProviders: 20,
  agriExperts: 50,
  seedNurseryProviders: 30,
  agriQuestions: 50,
  expertResponses: 100,
};
