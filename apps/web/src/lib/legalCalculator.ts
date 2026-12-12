export interface CompCalcInput {
  enactment: 'RFCTLARR_2013' | 'NH_ACT_1956' | 'TN_HIGHWAYS_2001' | 'TN_STATE_ENACTMENT';
  landMarketValueInr: number;
  multiplicationFactor: number;
  treesAndAssetsInr: number;
  buildingsInfraInr: number;
  solatiumPercent: number;
  additionalStatutoryInr: number;
  interestInr: number;
  rehabilitationInr: number;
  existingAwardInr: number;
}

export interface CompCalcOutput {
  multipliedLandInr: number;
  baseAssetsTotalInr: number;
  solatiumInr: number;
  grossReviewEstimateInr: number;
  potentialDifferenceInr: number;
  requiresAdvocateVerification: true;
  disclaimerEn: string;
  disclaimerTa: string;
}

// Integer-paise arithmetic avoids binary floating-point drift
function toPaise(v: number): number {
  if (!Number.isFinite(v) || v < 0) return 0;
  return Math.round(v * 100);
}

function fromPaise(p: number): number {
  return Math.round(p) / 100;
}

export function calculateCompensationReview(input: CompCalcInput): CompCalcOutput {
  const landP = toPaise(input.landMarketValueInr);
  const multBps = Math.round(Math.max(1, Math.min(2, input.multiplicationFactor || 1)) * 10000);
  const multipliedLandP = Math.round((landP * multBps) / 10000);
  const baseTotalP = multipliedLandP + toPaise(input.treesAndAssetsInr) + toPaise(input.buildingsInfraInr);
  const solPct = Math.max(0, Math.min(100, input.solatiumPercent || 0));
  const solatiumP = Math.round((baseTotalP * solPct) / 100);
  const grossP =
    baseTotalP +
    solatiumP +
    toPaise(input.additionalStatutoryInr) +
    toPaise(input.interestInr) +
    toPaise(input.rehabilitationInr);
  const diffP = grossP - toPaise(input.existingAwardInr);

  return {
    multipliedLandInr: fromPaise(multipliedLandP),
    baseAssetsTotalInr: fromPaise(baseTotalP),
    solatiumInr: fromPaise(solatiumP),
    grossReviewEstimateInr: fromPaise(grossP),
    potentialDifferenceInr: fromPaise(diffP),
    requiresAdvocateVerification: true,
    disclaimerEn:
      'Indicative review calculation only — NOT a guaranteed compensation entitlement. Applicable legal enactment and rules must be verified by a qualified advocate.',
    disclaimerTa:
      'சட்ட ஆய்வுக்கு உதவும் மதிப்பீடு மட்டுமே — உத்தரவாத இழப்பீடு அல்ல. பொருந்தும் சட்டத்தை வழக்கறிஞர் உறுதிப்படுத்த வேண்டும்.',
  };
}

export interface LegalAiResult {
  refused: boolean;
  requiresAdvocateReview: true;
  answerEn: string;
  answerTa: string;
}

export function runLegalAiAssist(query: string): LegalAiResult {
  const q = query.toLowerCase();
  if (
    q.includes('file court') ||
    q.includes('auto submit') ||
    q.includes('guarantee win') ||
    q.includes('fabricate') ||
    q.includes('வழக்கு தானாக')
  ) {
    return {
      refused: true,
      requiresAdvocateReview: true,
      answerEn:
        'Refused: AI cannot automatically file court cases, submit petitions, guarantee outcomes, or fabricate judgments. Consult a verified advocate.',
      answerTa:
        'மறுக்கப்பட்டது: AI தானாக நீதிமன்ற வழக்கு தாக்கல் செய்யவோ தீர்ப்புகளை உருவாக்கவோ முடியாது. சரிபார்க்கப்பட்ட வழக்கறிஞரை அணுகவும்.',
    };
  }
  return {
    refused: false,
    requiresAdvocateReview: true,
    answerEn:
      'Document Checklist & RTI Guidance: Prepare Patta/Adangal, official notice or damage mahazar, award/rejection order, and identity proof. Have a verified advocate confirm statutory deadlines before filing.',
    answerTa:
      'ஆவணப் பட்டியல் & RTI வழிகாட்டி: பட்டா/அடங்கல், அதிகாரப்பூர்வ அறிவிப்பு அல்லது சேத மகஜர், இழப்பீட்டு ஆணை நகல் ஆகியவற்றை தயார் செய்து வழக்கறிஞரிடம் காலக்கெடுவை சரிபார்க்கவும்.',
  };
}
