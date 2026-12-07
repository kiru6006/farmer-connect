import type { FarmerCategory, LandBand, SchemeRecord, WaterSource } from '../types/domain';

export interface EligibilityProfileInput {
  farmerCategory: FarmerCategory;
  landBand: LandBand;
  waterSource: WaterSource;
  hasLivestock: boolean;
}

export interface EligibilityEvaluation {
  scheme: SchemeRecord;
  eligible: boolean;
  passedReasonsTa: string[];
  passedReasonsEn: string[];
  failedReasonsTa: string[];
  failedReasonsEn: string[];
}

export function evaluateSchemeEligibility(
  schemes: SchemeRecord[],
  profile: EligibilityProfileInput
): EligibilityEvaluation[] {
  return schemes.map((scheme) => {
    const passedReasonsTa: string[] = [];
    const passedReasonsEn: string[] = [];
    const failedReasonsTa: string[] = [];
    const failedReasonsEn: string[] = [];

    for (const rule of scheme.rules) {
      const value =
        rule.field === 'hasLivestock'
          ? String(profile.hasLivestock)
          : String(profile[rule.field]);

      if (rule.allowed.includes(value)) {
        passedReasonsTa.push(rule.reasonTa);
        passedReasonsEn.push(rule.reasonEn);
      } else {
        failedReasonsTa.push(rule.reasonTa);
        failedReasonsEn.push(rule.reasonEn);
      }
    }

    return {
      scheme,
      eligible: failedReasonsEn.length === 0,
      passedReasonsTa,
      passedReasonsEn,
      failedReasonsTa,
      failedReasonsEn,
    };
  });
}
