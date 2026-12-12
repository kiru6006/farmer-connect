export interface ServiceVoiceExtraction {
  transcript: string;
  categoryCode: string | null;
  subcategory: string | null;
  district: string | null;
  taluk: string | null;
  acres: number | null;
  preferredTime: string | null;
  missingFields: string[];
  needsClarification: boolean;
  readbackTa: string;
  readbackEn: string;
}

export const SAMPLE_SERVICE_VOICE_TA =
  'எனக்கு தர்மபுரி மாவட்டம் நல்லம்பள்ளி பகுதியில் ஐந்து ஏக்கர் நிலத்தில் நெல் அறுவடை செய்ய ஹார்வெஸ்டர் வேண்டும். அடுத்த வாரம் தேவை.';

const SYNONYM_GROUPS: string[][] = [
  ['jcb', 'ஜேசிபி', 'excavator', 'earthmoving', 'backhoe'],
  ['borewell', 'ஆழ்துளை கிணறு', 'ஆழ்துளை', 'drilling', 'rig'],
  ['veterinary', 'vet', 'கால்நடை மருத்துவர்', 'கால்நடை', 'goat', 'ஆடு', 'cow', 'மாடு'],
  ['harvester', 'ஹார்வெஸ்டர்', 'அறுவடை இயந்திரம்', 'paddy harvester', 'combine harvester'],
  ['coconut saplings', 'தென்னை கன்றுகள்', 'sapling', 'nursery', 'seed', 'விதை'],
];

export function expandServiceSynonyms(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = new Set<string>([q]);
  for (const grp of SYNONYM_GROUPS) {
    if (grp.some((t) => q.includes(t) || t.includes(q))) {
      grp.forEach((t) => terms.add(t));
    }
  }
  return Array.from(terms);
}

export function parseServiceVoiceTranscript(transcript: string): ServiceVoiceExtraction {
  const text = transcript.trim();
  const low = text.toLowerCase();

  let categoryCode: string | null = null;
  let subcategory: string | null = null;
  if (/(ஹார்வெஸ்டர்|harvester|அறுவடை இயந்திரம்|tractor|டிராக்டர்|jcb|ஜேசிபி)/.test(low)) {
    categoryCode = 'MACHINERY';
    subcategory = low.includes('jcb') || low.includes('ஜேசிபி') ? 'JCB / Earthmoving' : 'Paddy Harvester';
  } else if (/(கால்நடை|vet|ஆடு|மாடு|goat|cow)/.test(low)) {
    categoryCode = 'VETERINARY';
    subcategory = low.includes('ஆடு') || low.includes('goat') ? 'Goat & Sheep Treatment' : 'Cow & Buffalo Treatment';
  } else if (/(ஆழ்துளை|borewell)/.test(low)) {
    categoryCode = 'BOREWELL_WATER';
    subcategory = 'Borewell Drilling';
  } else if (/(காப்பீடு|இழப்பீடு|சட்ட|insurance|compensation|legal)/.test(low)) {
    categoryCode = 'LEGAL';
    subcategory = 'Crop Insurance Claims';
  }

  let district: string | null = null;
  if (/(தர்மபுரி|தருமபுரி|dharmapuri)/i.test(text)) district = 'Dharmapuri';
  else if (/(கிருஷ்ணகிரி|krishnagiri)/i.test(text)) district = 'Krishnagiri';

  let taluk: string | null = null;
  if (/(நல்லம்பள்ளி|nallampalli)/i.test(text)) taluk = 'Nallampalli';
  else if (/(பென்னாகரம்|pennagaram)/i.test(text)) taluk = 'Pennagaram';
  else if (/(பாலக்கோடு|palacode)/i.test(text)) taluk = 'Palacode';

  let acres: number | null = null;
  if (text.includes('ஐந்து ஏக்கர்')) acres = 5;
  else {
    const m = low.match(/(\d+(?:\.\d+)?)\s*(?:ஏக்கர்|acre|acres)/);
    if (m) acres = Number(m[1]);
  }

  const preferredTime = /(அடுத்த வாரம்|next week)/i.test(text) ? 'Next Week' : null;

  const missingFields: string[] = [];
  if (!categoryCode) missingFields.push('service_category');
  if (!district) missingFields.push('district');

  const readbackTa = `சேவை: ${subcategory ?? 'தெளிவு தேவை'}. மாவட்டம்: ${district ?? 'தெளிவு தேவை'}${taluk ? ` (${taluk})` : ''}${acres ? `. பரப்பு: ${acres} ஏக்கர்` : ''}${preferredTime ? `. நேரம்: அடுத்த வாரம்` : ''}. சரி, பதிவு செய்யவா?`;
  const readbackEn = `Service: ${subcategory ?? 'Clarify'}. District: ${district ?? 'Clarify'}${taluk ? ` (${taluk})` : ''}${acres ? `. Area: ${acres} acres` : ''}${preferredTime ? `. When: ${preferredTime}` : ''}. Confirm to submit?`;

  return {
    transcript: text,
    categoryCode,
    subcategory,
    district,
    taluk,
    acres,
    preferredTime,
    missingFields,
    needsClarification: missingFields.length > 0,
    readbackTa,
    readbackEn,
  };
}
