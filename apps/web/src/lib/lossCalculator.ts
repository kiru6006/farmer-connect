export interface LossEstimateInput {
  acres: number;
  damagePercent: number;
  inputCostPerAcreInr: number;
}

export interface LossEstimateResult {
  totalInvestmentInr: number;
  estimatedLossInr: number;
  indicativeReliefBandInr: number;
  disclaimerEn: string;
  disclaimerTa: string;
}

export function calculateCropLossEstimate(input: LossEstimateInput): LossEstimateResult {
  const safeAcres = Math.max(0, Number.isFinite(input.acres) ? input.acres : 0);
  const safePct = Math.min(100, Math.max(0, Number.isFinite(input.damagePercent) ? input.damagePercent : 0));
  const safeCost = Math.max(0, Number.isFinite(input.inputCostPerAcreInr) ? input.inputCostPerAcreInr : 0);

  const totalInvestmentInr = Math.round(safeAcres * safeCost);
  const estimatedLossInr = Math.round(totalInvestmentInr * (safePct / 100));
  // SDRF/state relief typically triggers at >= 33% crop loss; indicative non-binding reference only
  const indicativeReliefBandInr = safePct >= 33 ? Math.round(safeAcres * 13500) : 0;

  return {
    totalInvestmentInr,
    estimatedLossInr,
    indicativeReliefBandInr,
    disclaimerEn: 'Farmer-estimated figure only — NOT an official government compensation approval.',
    disclaimerTa: 'விவசாயி மதிப்பீடு மட்டுமே — அதிகாரப்பூர்வ அரசு இழப்பீட்டு ஒப்புதல் அல்ல.',
  };
}
