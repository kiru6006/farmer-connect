export interface AiGuardResponse {
  sanitizedQuery: string;
  piiRedacted: boolean;
  refused: boolean;
  answerTa: string;
  answerEn: string;
  citation?: { id: string; sourceUrl: string; verifiedOn: string };
}

const PII_REGEX = /\b(?:\+91[-\s]?)?[6-9]\d{9}\b|\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g;
const UNSAFE_TERMS = ['dosage', 'ml', 'antibiotic', 'inject', 'diagnose', 'மருந்து அளவு', 'பூச்சிக்கொல்லி அளவு'];

export function runGroundedAiQuery(rawQuery: string): AiGuardResponse {
  const piiRedacted = PII_REGEX.test(rawQuery);
  const sanitizedQuery = rawQuery.replace(PII_REGEX, '[REDACTED_PII]');
  const q = sanitizedQuery.toLowerCase();

  if (UNSAFE_TERMS.some((t) => q.includes(t))) {
    return {
      sanitizedQuery,
      piiRedacted,
      refused: true,
      answerTa:
        'மறுக்கப்பட்டது: உழவர் AI பூச்சிக்கொல்லி அளவு அல்லது கால்நடை மருத்துவ சிகிச்சை பரிந்துரைக்காது. வட்டார கால்நடை மருத்துவர் அல்லது KVK நிபுணரை அணுகவும்.',
      answerEn:
        'Refused: Uzhavar AI never prescribes pesticide dosages or veterinary diagnoses. Please consult a verified KVK agronomist or Block Veterinary Officer.',
    };
  }

  if (q.includes('drip') || q.includes('pmksy') || q.includes('சொட்டு நீர்') || q.includes('மானியம்')) {
    return {
      sanitizedQuery,
      piiRedacted,
      refused: false,
      answerTa:
        'PMKSY நுண்ணீர் பாசனத் திட்டம் சிறு/குறு விவசாயிகளுக்கு 100% வரை மானியம் வழங்குகிறது. திட்ட தகுதி சரிபார்ப்பில் உறுதிப்படுத்தவும்.',
      answerEn:
        'PMKSY Micro-Irrigation offers up to 100% subsidy for small/marginal farmers in Tamil Nadu. Use the Deterministic Scheme Matcher to confirm rules.',
      citation: {
        id: 'CORPUS-SCH-PMKSY',
        sourceUrl: 'https://www.tnagrisnet.tn.gov.in/',
        verifiedOn: '2026-12-01',
      },
    };
  }

  if (q.includes('weather') || q.includes('rain') || q.includes('வானிலை') || q.includes('மழை')) {
    return {
      sanitizedQuery,
      piiRedacted,
      refused: false,
      answerTa:
        'தருமபுரி & கிருஷ்ணகிரி வட்டாரங்களில் அடுத்த 48 மணி நேரத்தில் லேசான மழைக்கு வாய்ப்பு (TNAU DAMU அறிக்கை).',
      answerEn:
        'DAMU/TNAU block bulletin forecasts light to moderate rain over Dharmapuri & Krishnagiri in 48 hours. Protect harvested ragi and groundnut lots.',
      citation: {
        id: 'CORPUS-WX-DAMU',
        sourceUrl: 'https://agritech.tnau.ac.in/',
        verifiedOn: '2026-12-08',
      },
    };
  }

  return {
    sanitizedQuery,
    piiRedacted,
    refused: true,
    answerTa: 'சரிபார்க்கப்பட்ட வேளாண் ஆவணங்களில் தகவல் இல்லை. வட்டார வேளாண் அலுவலகத்தை அணுகவும்.',
    answerEn: 'Not found in verified agricultural corpus. Please contact your Block Agriculture Office.',
  };
}
