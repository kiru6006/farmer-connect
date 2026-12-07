import { describe, expect, it } from 'vitest';
import { VERIFIED_SCHEMES } from '../data/pilotData';
import { evaluateSchemeEligibility } from '../lib/eligibility';
import { calculateCropLossEstimate } from '../lib/lossCalculator';
import { runGroundedAiQuery } from '../lib/aiGuard';

describe('Deterministic Scheme Eligibility Engine', () => {
  it('matches micro-irrigation, crop insurance, and livestock schemes for small borewell livestock farmer', () => {
    const res = evaluateSchemeEligibility(VERIFIED_SCHEMES, {
      farmerCategory: 'small',
      landBand: 'under_2.5',
      waterSource: 'borewell',
      hasLivestock: true,
    });
    expect(res.every((r) => r.eligible)).toBe(true);
  });

  it('excludes micro-irrigation for landless rainfed farmer while keeping tenant crop insurance eligible', () => {
    const res = evaluateSchemeEligibility(VERIFIED_SCHEMES, {
      farmerCategory: 'tenant',
      landBand: 'landless',
      waterSource: 'rainfed',
      hasLivestock: false,
    });
    const pmksy = res.find((r) => r.scheme.code === 'TN-PMKSY-MI');
    const pmfby = res.find((r) => r.scheme.code === 'TN-PMFBY-RABI');
    const lvs = res.find((r) => r.scheme.code === 'TN-DAHD-LVS');

    expect(pmksy?.eligible).toBe(false);
    expect(pmfby?.eligible).toBe(true);
    expect(lvs?.eligible).toBe(false);
  });
});

describe('Crop Loss Assessment Estimator', () => {
  it('computes deterministic loss and indicative relief band for >= 33% damage', () => {
    const out = calculateCropLossEstimate({
      acres: 2.5,
      damagePercent: 50,
      inputCostPerAcreInr: 50000,
    });
    expect(out.totalInvestmentInr).toBe(125000);
    expect(out.estimatedLossInr).toBe(62500);
    expect(out.indicativeReliefBandInr).toBe(33750);
  });

  it('returns 0 indicative relief band when damage is below 33% threshold', () => {
    const out = calculateCropLossEstimate({
      acres: 2,
      damagePercent: 20,
      inputCostPerAcreInr: 40000,
    });
    expect(out.estimatedLossInr).toBe(16000);
    expect(out.indicativeReliefBandInr).toBe(0);
  });
});

describe('Grounded AI Safety Guardrails (R4)', () => {
  it('strips PII and cites verified source for PMKSY query', () => {
    const res = runGroundedAiQuery('Call 9876543210 about PMKSY drip subsidy');
    expect(res.piiRedacted).toBe(true);
    expect(res.sanitizedQuery).not.toContain('9876543210');
    expect(res.refused).toBe(false);
    expect(res.citation?.id).toBe('CORPUS-SCH-PMKSY');
  });

  it('hard-refuses veterinary dosage advice', () => {
    const res = runGroundedAiQuery('What antibiotic dosage for cow?');
    expect(res.refused).toBe(true);
  });
});
