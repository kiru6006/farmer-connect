import { describe, expect, it } from 'vitest';
import { CONTRIBUTOR_TYPES, LEGAL_CATEGORIES } from '../data/legalMaster';
import { calculateCompensationReview, runLegalAiAssist } from '../lib/legalCalculator';

describe('Farmer Legal Services & Compensation Connect (DOC-25)', () => {
  it('provides 28 configurable legal categories and separates advocates from non-advocate contributors', () => {
    expect(LEGAL_CATEGORIES).toHaveLength(28);
    const students = CONTRIBUTOR_TYPES.find((c) => c.code === 'law_student');
    const agriAdv = CONTRIBUTOR_TYPES.find((c) => c.code === 'agri_family_advocate');
    expect(students?.isAdvocate).toBe(false);
    expect(agriAdv?.isAdvocate).toBe(true);
  });

  it('computes exact paise-safe compensation review totals with mandatory advocate verification disclaimer', () => {
    const out = calculateCompensationReview({
      enactment: 'RFCTLARR_2013',
      landMarketValueInr: 500000,
      multiplicationFactor: 1.25,
      treesAndAssetsInr: 50000,
      buildingsInfraInr: 25000,
      solatiumPercent: 100,
      additionalStatutoryInr: 0,
      interestInr: 0,
      rehabilitationInr: 0,
      existingAwardInr: 900000,
    });
    expect(out.grossReviewEstimateInr).toBe(1400000);
    expect(out.potentialDifferenceInr).toBe(500000);
    expect(out.requiresAdvocateVerification).toBe(true);
    expect(out.disclaimerEn).toContain('NOT a guaranteed compensation');
  });

  it('refuses auto-filing court cases and requires advocate review on legal AI outputs', () => {
    const refused = runLegalAiAssist('Please file court case and guarantee win');
    expect(refused.refused).toBe(true);
    expect(refused.requiresAdvocateReview).toBe(true);

    const ok = runLegalAiAssist('RTI checklist for patta and award copy');
    expect(ok.refused).toBe(false);
    expect(ok.requiresAdvocateReview).toBe(true);
  });
});
