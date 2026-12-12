export type Lang = 'ta' | 'en';

export type PrimarySection = 'feed' | 'market' | 'services' | 'community' | 'my_farm' | 'more' | 'messages';

// Preserves backward compatibility for all legacy tab IDs
export type PortalTab =
  | PrimarySection
  | 'home'
  | 'exchange'
  | 'employment'
  | 'legal'
  | 'directory'
  | 'communities'
  | 'chat'
  | 'schemes'
  | 'grievances'
  | 'ai'
  | 'architecture';

export type DistrictKey = 'ALL' | 'DHARMAPURI' | 'KRISHNAGIRI';
export type ConstituencyKey = 'ALL' | '057' | '058' | '059' | '060' | '061';
export type LocationScopeFilter = 'VILLAGE' | 'TALUK' | 'DISTRICT' | 'TAMIL_NADU';

export type RoleKey =
  | 'FARMER'
  | 'EMPLOYER_VERIFIED'
  | 'ADVOCATE_VERIFIED'
  | 'FPO_SECRETARY'
  | 'BLOCK_MOD'
  | 'MLA'
  | 'SCHEME_VERIFIER';

export type FarmerCategory = 'marginal' | 'small' | 'medium' | 'tenant' | 'livestock' | 'shg';
export type LandBand = 'landless' | 'under_2.5' | '2.5_to_5' | 'above_5';
export type WaterSource = 'borewell' | 'canal' | 'rainfed' | 'drip';

export interface FarmerRecord {
  id: string;
  nameTa: string;
  nameEn: string;
  district: 'DHARMAPURI' | 'KRISHNAGIRI';
  blockTa: string;
  blockEn: string;
  villageTa: string;
  villageEn: string;
  category: FarmerCategory;
  cropsTa: string[];
  cropsEn: string[];
  verificationLevel: 1 | 2 | 3;
  fpoName?: string;
}

export interface CommunityRecord {
  id: string;
  nameTa: string;
  nameEn: string;
  typeTa: string;
  typeEn: string;
  district: 'DHARMAPURI' | 'KRISHNAGIRI';
  members: number;
  verified: boolean;
  latestPostTa: string;
  latestPostEn: string;
  isOfficialPost: boolean;
}

export interface SchemeRule {
  field: 'farmerCategory' | 'landBand' | 'waterSource' | 'hasLivestock';
  allowed: string[];
  reasonTa: string;
  reasonEn: string;
}

export interface SchemeRecord {
  id: string;
  code: string;
  nameTa: string;
  nameEn: string;
  departmentTa: string;
  departmentEn: string;
  benefitTa: string;
  benefitEn: string;
  deadline: string;
  daysLeft: number;
  sourceUrl: string;
  verifiedOn: string;
  verifiedBy: string;
  rules: SchemeRule[];
}

export interface MarketPriceRecord {
  id: string;
  commodityTa: string;
  commodityEn: string;
  marketTa: string;
  marketEn: string;
  district: 'DHARMAPURI' | 'KRISHNAGIRI';
  minInr: number;
  modalInr: number;
  maxInr: number;
  unit: string;
  arrivalDate: string;
  source: string;
}

export interface GrievanceRecord {
  id: string;
  caseNo: string;
  titleTa: string;
  titleEn: string;
  categoryTa: string;
  categoryEn: string;
  district: 'DHARMAPURI' | 'KRISHNAGIRI';
  blockEn: string;
  status: 'SUBMITTED' | 'UNDER_TRIAGE' | 'PETITION_READY' | 'IN_PROGRESS' | 'RESOLVED';
  endorsements: number;
  updatedAt: string;
}
