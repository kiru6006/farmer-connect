import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface LegalRequestRecord {
  id: string;
  caseCode: string;
  farmerId: string;
  farmerName: string;
  district: string;
  taluk: string;
  block: string;
  village: string;
  categoryCode: string;
  description: string;
  responsibleDept: string;
  compensationClaimed?: number;
  compensationReceived?: number;
  officialReference?: string;
  urgency: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';
  assistanceRequired: string;
  legalAidPreferred: boolean;
  docSharingConsent: boolean;
  linkedGrievanceId?: string;
  assignedAdvocateId?: string;
  conflictCheckPassed: boolean;
  verifiedDeadline?: string;
  status: 'OPEN' | 'ASSIGNED' | 'RESOLVED';
  outcomeSummary?: string;
  documents: Array<{ id: string; fileName: string; docType: string }>;
  timeline: Array<{ eventType: string; actorRole: string; note: string; at: string }>;
  isSyntheticDemo?: boolean;
}

export interface LegalContributorRecord {
  id: string;
  fullName: string;
  contributorType: string;
  district: string;
  languages: string;
  availability: string;
  permittedContribution: string;
  agriFamilyBackground: boolean;
  barEnrolmentRef?: string;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  canPractiseAsAdvocate: boolean;
  isSyntheticDemo?: boolean;
}

export interface LandAcquisitionRecord {
  id: string;
  projectName: string;
  acquiringAuthority: string;
  applicableEnactment: 'RFCTLARR_2013' | 'NH_ACT_1956' | 'TN_HIGHWAYS_2001' | 'TN_STATE_ENACTMENT';
  district: string;
  surveyNumber: string;
  totalExtentAcres: number;
  acquiredExtentAcres: number;
  compensationAwardInr?: number;
  remedyStage: string;
  advocateVerifiedDue?: string;
  isSyntheticDemo?: boolean;
}

export interface CollectiveMatterRecord {
  id: string;
  titleEn: string;
  titleTa: string;
  projectName: string;
  district: string;
  affectedVillages: string;
  participantCount: number;
  joinedByUser?: boolean;
  isSyntheticDemo?: boolean;
}

export interface LegalAidReferralRecord {
  id: string;
  authorityLevel: 'NALSA' | 'TNSLSA' | 'DLSA' | 'TLSC';
  district: string;
  helpline: '15100';
  eligibilityBasis: string;
  createdAt: string;
}

interface LegalState {
  requests: LegalRequestRecord[];
  contributors: LegalContributorRecord[];
  landAcquisitions: LandAcquisitionRecord[];
  collectiveMatters: CollectiveMatterRecord[];
  referrals: LegalAidReferralRecord[];
}

const STORAGE_KEY = 'uzhavar_uravu_legal_doc25_v1';

const INITIAL_LEGAL_STATE: LegalState = {
  requests: [
    {
      id: 'DEMO-REQ-1',
      caseCode: 'DEMO-LEG-2026-0001',
      farmerId: 'CURRENT_FARMER',
      farmerName: '[DEMO] Muruganandam K.',
      district: 'Dharmapuri',
      taluk: 'Pennagaram',
      block: 'Pennagaram',
      village: 'Perumbalai',
      categoryCode: 'NH_ACQ',
      description: '[SYNTHETIC DEMO] National Highway corridor land valuation and tree compensation review.',
      responsibleDept: 'NHAI / CALA Dharmapuri (Demo)',
      compensationClaimed: 850000,
      compensationReceived: 420000,
      urgency: 'HIGH',
      assistanceRequired: 'Compensation enhancement review',
      legalAidPreferred: false,
      docSharingConsent: true,
      conflictCheckPassed: false,
      status: 'OPEN',
      documents: [{ id: 'D-1', fileName: 'demo_patta_extract.pdf', docType: 'PATTA' }],
      timeline: [
        { eventType: 'REQUEST_CREATED', actorRole: 'FARMER', note: 'Synthetic demo legal request created', at: '2026-12-08T00:00:00Z' },
      ],
      isSyntheticDemo: true,
    },
  ],
  contributors: [
    {
      id: 'DEMO-ADV-1',
      fullName: '[DEMO] Agri-Family Advocate (Verification Pending)',
      contributorType: 'agri_family_advocate',
      district: 'Dharmapuri',
      languages: 'ta,en',
      availability: 'Weekends',
      permittedContribution: 'Pro bono farmer land acquisition guidance (pending Bar verification)',
      agriFamilyBackground: true,
      barEnrolmentRef: 'DEMO-PENDING-VERIFY-001',
      verificationStatus: 'PENDING',
      canPractiseAsAdvocate: false,
      isSyntheticDemo: true,
    },
  ],
  landAcquisitions: [
    {
      id: 'DEMO-LA-1',
      projectName: '[DEMO] Dharmapuri–Krishnagiri Highway Widening',
      acquiringAuthority: 'Competent Authority (Demo)',
      applicableEnactment: 'NH_ACT_1956',
      district: 'Dharmapuri',
      surveyNumber: 'DEMO-SF-114/2B',
      totalExtentAcres: 3.5,
      acquiredExtentAcres: 1.25,
      compensationAwardInr: 420000,
      remedyStage: 'arbitration',
      advocateVerifiedDue: '2027-02-15',
      isSyntheticDemo: true,
    },
  ],
  collectiveMatters: [
    {
      id: 'DEMO-COL-1',
      titleEn: '[DEMO] Pennagaram–Palacode Corridor Farmers Collective',
      titleTa: '[மாதிரி] பென்னாகரம்–பாலக்கோடு சாலை திட்ட விவசாயிகள் கூட்டு வழக்கு',
      projectName: '[DEMO] Highway Alignment Corridor',
      district: 'Dharmapuri',
      affectedVillages: 'Perumbalai, Mallapuram',
      participantCount: 18,
      isSyntheticDemo: true,
    },
    {
      id: 'DEMO-COL-2',
      titleEn: '[DEMO] Hosur Wildlife Corridor Crop Relief Representation',
      titleTa: '[மாதிரி] ஓசூர் வனவிலங்கு பயிர் சேத கூட்டு முறையீடு',
      projectName: '[DEMO] Elephant Corridor Relief',
      district: 'Krishnagiri',
      affectedVillages: 'Bagalur, Thally',
      participantCount: 24,
      isSyntheticDemo: true,
    },
  ],
  referrals: [],
};

interface LegalContextValue extends LegalState {
  createRequest: (input: Omit<LegalRequestRecord, 'id' | 'caseCode' | 'conflictCheckPassed' | 'status' | 'timeline'>) => LegalRequestRecord;
  registerContributor: (input: Omit<LegalContributorRecord, 'id' | 'verificationStatus' | 'canPractiseAsAdvocate'>) => LegalContributorRecord;
  verifyContributor: (id: string, status: 'VERIFIED' | 'REJECTED') => void;
  clearConflictAndAssign: (reqId: string, advocateId: string) => { ok: boolean; error?: string };
  addLandAcquisition: (input: Omit<LandAcquisitionRecord, 'id'>) => void;
  joinCollectiveMatter: (id: string) => void;
  createReferral: (authorityLevel: 'NALSA' | 'TNSLSA' | 'DLSA' | 'TLSC', district: string, basis: string) => void;
  verifyDeadlineAndClose: (reqId: string, verifiedDeadline: string, outcome?: string) => void;
}

const LegalContext = createContext<LegalContextValue | null>(null);

function loadLegal(): LegalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_LEGAL_STATE;
    return { ...INITIAL_LEGAL_STATE, ...JSON.parse(raw) };
  } catch {
    return INITIAL_LEGAL_STATE;
  }
}

export function LegalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LegalState>(loadLegal);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const createRequest: LegalContextValue['createRequest'] = (input) => {
    const rec: LegalRequestRecord = {
      ...input,
      id: `LEG-${Date.now().toString(36).toUpperCase()}`,
      caseCode: `UU-LEG-2026-${(state.requests.length + 51).toString().padStart(4, '0')}`,
      conflictCheckPassed: false,
      status: 'OPEN',
      timeline: [{ eventType: 'REQUEST_CREATED', actorRole: 'FARMER', note: 'Farmer initiated confidential legal request', at: new Date().toISOString() }],
    };
    setState((prev) => ({ ...prev, requests: [rec, ...prev.requests] }));
    return rec;
  };

  const registerContributor: LegalContextValue['registerContributor'] = (input) => {
    const rec: LegalContributorRecord = {
      ...input,
      id: `CON-${Date.now().toString(36).toUpperCase()}`,
      verificationStatus: 'PENDING',
      canPractiseAsAdvocate: false,
    };
    setState((prev) => ({ ...prev, contributors: [rec, ...prev.contributors] }));
    return rec;
  };

  const verifyContributor = (id: string, status: 'VERIFIED' | 'REJECTED') => {
    setState((prev) => ({
      ...prev,
      contributors: prev.contributors.map((c) => {
        if (c.id !== id) return c;
        const isAdvType = c.contributorType === 'practising_advocate' || c.contributorType === 'agri_family_advocate';
        return {
          ...c,
          verificationStatus: status,
          canPractiseAsAdvocate: status === 'VERIFIED' && isAdvType && Boolean(c.barEnrolmentRef),
        };
      }),
    }));
  };

  const clearConflictAndAssign = (reqId: string, advocateId: string) => {
    const adv = state.contributors.find((c) => c.id === advocateId);
    if (!adv || !adv.canPractiseAsAdvocate) {
      return { ok: false, error: 'Only Bar-verified practising advocates may be assigned after conflict check.' };
    }
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === reqId
          ? {
              ...r,
              assignedAdvocateId: advocateId,
              conflictCheckPassed: true,
              status: 'ASSIGNED',
              timeline: [
                ...r.timeline,
                { eventType: 'CONFLICT_CLEARED_ASSIGNED', actorRole: 'ADVOCATE_VERIFIED', note: `Assigned to ${adv.fullName}`, at: new Date().toISOString() },
              ],
            }
          : r
      ),
    }));
    return { ok: true };
  };

  const addLandAcquisition: LegalContextValue['addLandAcquisition'] = (input) => {
    setState((prev) => ({
      ...prev,
      landAcquisitions: [{ ...input, id: `LA-${Date.now().toString(36).toUpperCase()}` }, ...prev.landAcquisitions],
    }));
  };

  const joinCollectiveMatter = (id: string) => {
    setState((prev) => ({
      ...prev,
      collectiveMatters: prev.collectiveMatters.map((m) =>
        m.id === id && !m.joinedByUser ? { ...m, participantCount: m.participantCount + 1, joinedByUser: true } : m
      ),
    }));
  };

  const createReferral = (authorityLevel: 'NALSA' | 'TNSLSA' | 'DLSA' | 'TLSC', district: string, eligibilityBasis: string) => {
    setState((prev) => ({
      ...prev,
      referrals: [
        { id: `REF-${Date.now().toString(36).toUpperCase()}`, authorityLevel, district, helpline: '15100', eligibilityBasis, createdAt: new Date().toISOString() },
        ...prev.referrals,
      ],
    }));
  };

  const verifyDeadlineAndClose = (reqId: string, verifiedDeadline: string, outcome?: string) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === reqId
          ? {
              ...r,
              verifiedDeadline: verifiedDeadline || r.verifiedDeadline,
              status: outcome ? 'RESOLVED' : r.status,
              outcomeSummary: outcome || r.outcomeSummary,
              timeline: [
                ...r.timeline,
                {
                  eventType: outcome ? 'CASE_RESOLVED' : 'DEADLINE_VERIFIED',
                  actorRole: 'ADVOCATE_VERIFIED',
                  note: outcome || `Verified deadline: ${verifiedDeadline}`,
                  at: new Date().toISOString(),
                },
              ],
            }
          : r
      ),
    }));
  };

  return (
    <LegalContext.Provider
      value={{
        ...state,
        createRequest,
        registerContributor,
        verifyContributor,
        clearConflictAndAssign,
        addLandAcquisition,
        joinCollectiveMatter,
        createReferral,
        verifyDeadlineAndClose,
      }}
    >
      {children}
    </LegalContext.Provider>
  );
}

export function useLegalStore() {
  const ctx = useContext(LegalContext);
  if (!ctx) throw new Error('useLegalStore must be used inside LegalProvider');
  return ctx;
}
