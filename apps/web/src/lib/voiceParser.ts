export interface VoiceExtractionResult {
  transcript: string;
  postType: string;
  produce: string | null;
  quantityKg: number | null;
  district: string | null;
  taluk: string | null;
  destination: string | null;
  missingFields: string[];
  needsClarification: boolean;
  readbackTa: string;
  readbackEn: string;
}

export const SAMPLE_TAMIL_VOICE =
  'என்னிடம் ஆயிரம் கிலோ தக்காளி உள்ளது. தர்மபுரி மாவட்டம் காரிமங்கலத்தில் இருக்கிறது. ஓசூர் சந்தைக்கு கொண்டு செல்ல வாகனம் தேவை.';

export function parseFarmerVoiceTranscript(transcript: string): VoiceExtractionResult {
  const text = transcript.trim();
  const low = text.toLowerCase();

  let postType = 'I Have Produce';
  if (/(வாகனம்|transport|லாரி|டெம்போ|கொண்டு செல்ல)/.test(low)) postType = 'Need Transport';
  else if (/(விதை|seed)/.test(low)) postType = 'I Have Seeds';
  else if (/(நாற்று|கன்று|plant|sapling)/.test(low)) postType = 'I Have Plants';
  else if (/(வாங்குபவர்|buyer)/.test(low)) postType = 'I Need Buyers';

  let produce: string | null = null;
  const cropPairs: Array<[RegExp, string]> = [
    [/(தக்காளி|tomato)/i, 'Tomato'],
    [/(மாம்பழம்|mango)/i, 'Mango'],
    [/(ராகி|ragi|millet)/i, 'Finger Millet'],
    [/(மஞ்சள்|turmeric)/i, 'Turmeric'],
    [/(நெல்|paddy)/i, 'Paddy'],
  ];
  for (const [rx, name] of cropPairs) {
    if (rx.test(text)) {
      produce = name;
      break;
    }
  }

  let quantityKg: number | null = null;
  if (text.includes('ஆயிரம்')) {
    quantityKg = 1000;
  } else {
    const m = low.match(/(\d+(?:\.\d+)?)\s*(?:கிலோ|kg|quintal|tonne)/);
    if (m) quantityKg = Number(m[1]);
  }

  let district: string | null = null;
  if (/(தர்மபுரி|தருமபுரி|dharmapuri)/i.test(text)) district = 'Dharmapuri';
  else if (/(கிருஷ்ணகிரி|krishnagiri)/i.test(text)) district = 'Krishnagiri';
  else if (/(சேலம்|salem)/i.test(text)) district = 'Salem';

  let taluk: string | null = null;
  if (/(காரிமங்கலம்|காரிமங்கலத்தில்|karimangalam)/i.test(text)) taluk = 'Karimangalam';
  else if (/(பென்னாகரம்|pennagaram)/i.test(text)) taluk = 'Pennagaram';

  let destination: string | null = null;
  if (/(ஓசூர்|hosur)/i.test(text)) destination = 'Hosur';
  else if (/(சேலம் சந்தை|salem market)/i.test(text)) destination = 'Salem';

  const missingFields: string[] = [];
  if (!produce) missingFields.push('produce');
  if (quantityKg === null) missingFields.push('quantity');
  if (!district) missingFields.push('district');

  const readbackTa = `வகை: ${postType}. விளைபொருள்: ${produce ?? 'தெளிவு தேவை'}. அளவு: ${quantityKg ?? 'தெளிவு தேவை'} கிலோ. மாவட்டம்: ${district ?? 'தெளிவு தேவை'}${taluk ? ` (${taluk})` : ''}${destination ? `. சேருமிடம்: ${destination}` : ''}. பதிவு செய்ய உறுதிப்படுத்தவும்.`;
  const readbackEn = `Type: ${postType}. Produce: ${produce ?? 'Needs clarification'}. Quantity: ${quantityKg ?? 'Needs clarification'} kg. District: ${district ?? 'Needs clarification'}${taluk ? ` (${taluk})` : ''}${destination ? `. Destination: ${destination}` : ''}. Confirm to publish.`;

  return {
    transcript: text,
    postType,
    produce,
    quantityKg,
    district,
    taluk,
    destination,
    missingFields,
    needsClarification: missingFields.length > 0,
    readbackTa,
    readbackEn,
  };
}

export function speakTamilReadback(text: string, lang: 'ta' | 'en') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore browser TTS restrictions
  }
}
