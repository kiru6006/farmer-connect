import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppStatus = 'SUBMITTED' | 'SHORTLISTED' | 'INTERVIEW' | 'OFFERED' | 'JOINED' | 'WITHDRAWN';
export type LocationScope = 'LOCAL' | 'DISTRICT' | 'INTERSTATE' | 'REMOTE';

export interface JobSeekerProfile {
  id: string;
  fullName: string;
  mobilePrivate: string;
  mobileMasked: string;
  district: string;
  constituencyCode: '057' | '058' | '059' | '060' | '061';
  panchayat: string;
  village: string;
  highestQualification: string | null;
  specialisation: string;
  primarySkill: string;
  secondarySkills: string[];
  experienceType: 'FRESHER' | 'EXPERIENCED';
  experienceYears: number;
  currentDesignation: string;
  expectedDesignation: string;
  currentSalaryInr?: number;
  expectedSalaryInr?: number;
  preferredLocation: string;
  employmentType: string;
  availability: string;
  noticePeriodDays: number;
  cvFileName?: string;
  isVisible: boolean;
  contactConsent: boolean;
  createdAt: string;
}

export interface EmployerProfile {
  id: string;
  orgName: string;
  orgType: string;
  contactName: string;
  contactMobile: string;
  contactEmail: string;
  constituencyCode: '057' | '058' | '059' | '060' | '061';
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  createdAt: string;
}

export interface JobVacancy {
  id: string;
  employerId: string;
  orgName: string;
  categoryCode: string;
  designation: string;
  requiredQualification: string | null;
  specialisation: string;
  primarySkill: string;
  secondarySkills: string[];
  requiredExpYears: number;
  vacanciesCount: number;
  salaryMinInr?: number;
  salaryMaxInr?: number;
  salaryPeriod: 'daily' | 'monthly' | 'project' | 'negotiable';
  workLocation: string;
  locationScope: LocationScope;
  constituencyCode: '057' | '058' | '059' | '060' | '061';
  employmentType: string;
  applicationDeadline: string;
  description: string;
  moderationStatus: 'PENDING' | 'PUBLISHED' | 'REJECTED';
  createdAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  seekerId: string;
  status: AppStatus;
  history: Array<{ toStatus: AppStatus; actorRole: string; note: string; at: string }>;
  createdAt: string;
}

export interface WorkerGroup {
  id: string;
  groupName: string;
  coordinatorName: string;
  constituencyCode: '057' | '058' | '059' | '060' | '061';
  primarySkill: string;
  totalWorkers: number;
  availableWorkers: number;
  dailyWageInr?: number;
}

export interface WorkforceAllocation {
  id: string;
  workerGroupId: string;
  requestedBy: string;
  allocatedWorkers: number;
  workDate: string;
  status: 'CONFIRMED' | 'CANCELLED';
}

export interface FraudReport {
  id: string;
  targetType: 'JOB' | 'EMPLOYER';
  targetId: string;
  reportedBy: string;
  reason: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
}

export interface EmploymentAuditLog {
  id: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  detail: string;
  at: string;
}

export function computeRuleMatchScore(seeker: JobSeekerProfile, job: JobVacancy): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];
  const seekerSkills = new Set([seeker.primarySkill.toLowerCase(), ...seeker.secondarySkills.map((s) => s.toLowerCase())]);
  if (seekerSkills.has(job.primarySkill.toLowerCase())) {
    score += 40;
    reasons.push('Primary skill match');
  }
  if (job.constituencyCode === seeker.constituencyCode || job.locationScope === 'REMOTE') {
    score += 25;
    reasons.push('Constituency / Remote match');
  }
  if (!job.requiredQualification || job.requiredQualification === 'NO_FORMAL' || job.requiredQualification === seeker.highestQualification) {
    score += 20;
    reasons.push('Qualification match');
  }
  if (seeker.experienceYears >= job.requiredExpYears) {
    score += 15;
    reasons.push('Experience match');
  }
  return { score, reasons };
}

interface EmploymentContextValue {
  seekers: JobSeekerProfile[];
  employers: EmployerProfile[];
  jobs: JobVacancy[];
  applications: JobApplication[];
  workerGroups: WorkerGroup[];
  allocations: WorkforceAllocation[];
  reports: FraudReport[];
  auditLogs: EmploymentAuditLog[];
  registerSeeker: (input: Omit<JobSeekerProfile, 'id' | 'mobileMasked' | 'createdAt'>) => JobSeekerProfile;
  toggleSeekerVisibility: (id: string) => void;
  registerEmployer: (input: Omit<EmployerProfile, 'id' | 'verificationStatus' | 'createdAt'>) => EmployerProfile;
  verifyEmployer: (id: string, status: 'VERIFIED' | 'REJECTED', actorRole: string) => void;
  postJob: (input: Omit<JobVacancy, 'id' | 'orgName' | 'moderationStatus' | 'createdAt'>) => JobVacancy;
  moderateJob: (id: string, status: 'PUBLISHED' | 'REJECTED', actorRole: string) => void;
  applyToJob: (jobId: string, seekerId: string, note: string) => JobApplication;
  updateApplicationStatus: (appId: string, status: AppStatus, actorRole: string, note?: string) => void;
  registerWorkerGroup: (input: Omit<WorkerGroup, 'id' | 'availableWorkers'>) => WorkerGroup;
  allocateWorkers: (groupId: string, requestedBy: string, count: number, workDate: string) => { ok: boolean; error?: string };
  cancelAllocation: (allocId: string) => void;
  reportFraud: (targetType: 'JOB' | 'EMPLOYER', targetId: string, reportedBy: string, reason: string) => void;
  resolveReport: (reportId: string, actorRole: string) => void;
}

const STORAGE_KEY = 'uzhavar_uravu_employment_v3_1';
const EmploymentContext = createContext<EmploymentContextValue | null>(null);

interface PersistedState {
  seekers: JobSeekerProfile[];
  employers: EmployerProfile[];
  jobs: JobVacancy[];
  applications: JobApplication[];
  workerGroups: WorkerGroup[];
  allocations: WorkforceAllocation[];
  reports: FraudReport[];
  auditLogs: EmploymentAuditLog[];
}

const EMPTY_STATE: PersistedState = {
  seekers: [],
  employers: [],
  jobs: [],
  applications: [],
  workerGroups: [],
  allocations: [],
  reports: [],
  auditLogs: [],
};

function loadInitial(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    return { ...EMPTY_STATE, ...JSON.parse(raw) };
  } catch {
    return EMPTY_STATE;
  }
}

export function EmploymentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const appendAudit = (prev: PersistedState, actorRole: string, action: string, entityType: string, entityId: string, detail = ''): EmploymentAuditLog[] => [
    {
      id: `AUD-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      actorRole,
      action,
      entityType,
      entityId,
      detail,
      at: new Date().toISOString(),
    },
    ...prev.auditLogs,
  ];

  const registerSeeker: EmploymentContextValue['registerSeeker'] = (input) => {
    const rec: JobSeekerProfile = {
      ...input,
      id: `JS-${Date.now().toString(36).toUpperCase()}`,
      mobileMasked: `******${input.mobilePrivate.slice(-4)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      seekers: [rec, ...prev.seekers],
      auditLogs: appendAudit(prev, 'JOB_SEEKER', 'SEEKER_REGISTERED', 'JOB_SEEKER', rec.id, rec.primarySkill),
    }));
    return rec;
  };

  const toggleSeekerVisibility = (id: string) => {
    setState((prev) => ({
      ...prev,
      seekers: prev.seekers.map((s) => (s.id === id ? { ...s, isVisible: !s.isVisible } : s)),
      auditLogs: appendAudit(prev, 'JOB_SEEKER', 'VISIBILITY_TOGGLED', 'JOB_SEEKER', id),
    }));
  };

  const registerEmployer: EmploymentContextValue['registerEmployer'] = (input) => {
    const rec: EmployerProfile = {
      ...input,
      id: `EMP-${Date.now().toString(36).toUpperCase()}`,
      verificationStatus: 'PENDING',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      employers: [rec, ...prev.employers],
      auditLogs: appendAudit(prev, 'EMPLOYER', 'EMPLOYER_REGISTERED', 'EMPLOYER', rec.id, rec.orgName),
    }));
    return rec;
  };

  const verifyEmployer = (id: string, status: 'VERIFIED' | 'REJECTED', actorRole: string) => {
    setState((prev) => ({
      ...prev,
      employers: prev.employers.map((e) => (e.id === id ? { ...e, verificationStatus: status } : e)),
      auditLogs: appendAudit(prev, actorRole, `EMPLOYER_${status}`, 'EMPLOYER', id),
    }));
  };

  const postJob: EmploymentContextValue['postJob'] = (input) => {
    const emp = state.employers.find((e) => e.id === input.employerId);
    const rec: JobVacancy = {
      ...input,
      id: `JOB-${Date.now().toString(36).toUpperCase()}`,
      orgName: emp?.orgName ?? 'Registered Employer',
      moderationStatus: emp?.verificationStatus === 'VERIFIED' ? 'PUBLISHED' : 'PENDING',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      jobs: [rec, ...prev.jobs],
      auditLogs: appendAudit(prev, 'EMPLOYER', 'JOB_POSTED', 'JOB', rec.id, rec.moderationStatus),
    }));
    return rec;
  };

  const moderateJob = (id: string, status: 'PUBLISHED' | 'REJECTED', actorRole: string) => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === id ? { ...j, moderationStatus: status } : j)),
      auditLogs: appendAudit(prev, actorRole, `JOB_${status}`, 'JOB', id),
    }));
  };

  const applyToJob = (jobId: string, seekerId: string, note: string) => {
    const existing = state.applications.find((a) => a.jobId === jobId && a.seekerId === seekerId);
    if (existing) return existing;
    const rec: JobApplication = {
      id: `APP-${Date.now().toString(36).toUpperCase()}`,
      jobId,
      seekerId,
      status: 'SUBMITTED',
      history: [{ toStatus: 'SUBMITTED', actorRole: 'JOB_SEEKER', note, at: new Date().toISOString() }],
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      applications: [rec, ...prev.applications],
      auditLogs: appendAudit(prev, 'JOB_SEEKER', 'APPLICATION_SUBMITTED', 'APPLICATION', rec.id, jobId),
    }));
    return rec;
  };

  const updateApplicationStatus = (appId: string, status: AppStatus, actorRole: string, note = '') => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === appId
          ? {
              ...a,
              status,
              history: [...a.history, { toStatus: status, actorRole, note, at: new Date().toISOString() }],
            }
          : a
      ),
      auditLogs: appendAudit(prev, actorRole, `APPLICATION_${status}`, 'APPLICATION', appId, note),
    }));
  };

  const registerWorkerGroup: EmploymentContextValue['registerWorkerGroup'] = (input) => {
    const rec: WorkerGroup = {
      ...input,
      id: `WG-${Date.now().toString(36).toUpperCase()}`,
      availableWorkers: input.totalWorkers,
    };
    setState((prev) => ({
      ...prev,
      workerGroups: [rec, ...prev.workerGroups],
      auditLogs: appendAudit(prev, 'COORDINATOR', 'WORKER_GROUP_REGISTERED', 'WORKER_GROUP', rec.id, `${rec.totalWorkers} workers`),
    }));
    return rec;
  };

  const allocateWorkers = (groupId: string, requestedBy: string, count: number, workDate: string) => {
    const grp = state.workerGroups.find((g) => g.id === groupId);
    if (!grp) return { ok: false, error: 'Worker group not found' };
    if (count <= 0 || count > grp.availableWorkers) {
      return { ok: false, error: `Capacity exceeded: only ${grp.availableWorkers} workers available.` };
    }
    const alloc: WorkforceAllocation = {
      id: `ALLOC-${Date.now().toString(36).toUpperCase()}`,
      workerGroupId: groupId,
      requestedBy,
      allocatedWorkers: count,
      workDate,
      status: 'CONFIRMED',
    };
    setState((prev) => ({
      ...prev,
      workerGroups: prev.workerGroups.map((g) =>
        g.id === groupId ? { ...g, availableWorkers: g.availableWorkers - count } : g
      ),
      allocations: [alloc, ...prev.allocations],
      auditLogs: appendAudit(prev, 'FARMER', 'WORKFORCE_ALLOCATED', 'ALLOCATION', alloc.id, `${count} workers`),
    }));
    return { ok: true };
  };

  const cancelAllocation = (allocId: string) => {
    const alloc = state.allocations.find((a) => a.id === allocId && a.status === 'CONFIRMED');
    if (!alloc) return;
    setState((prev) => ({
      ...prev,
      allocations: prev.allocations.map((a) => (a.id === allocId ? { ...a, status: 'CANCELLED' } : a)),
      workerGroups: prev.workerGroups.map((g) =>
        g.id === alloc.workerGroupId
          ? { ...g, availableWorkers: Math.min(g.totalWorkers, g.availableWorkers + alloc.allocatedWorkers) }
          : g
      ),
      auditLogs: appendAudit(prev, 'FARMER', 'ALLOCATION_CANCELLED', 'ALLOCATION', allocId),
    }));
  };

  const reportFraud = (targetType: 'JOB' | 'EMPLOYER', targetId: string, reportedBy: string, reason: string) => {
    const rep: FraudReport = {
      id: `REP-${Date.now().toString(36).toUpperCase()}`,
      targetType,
      targetId,
      reportedBy,
      reason,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      reports: [rep, ...prev.reports],
      auditLogs: appendAudit(prev, 'CITIZEN', 'FRAUD_REPORTED', targetType, targetId, reason),
    }));
  };

  const resolveReport = (reportId: string, actorRole: string) => {
    setState((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => (r.id === reportId ? { ...r, status: 'RESOLVED' } : r)),
      auditLogs: appendAudit(prev, actorRole, 'FRAUD_REPORT_RESOLVED', 'REPORT', reportId),
    }));
  };

  return (
    <EmploymentContext.Provider
      value={{
        ...state,
        registerSeeker,
        toggleSeekerVisibility,
        registerEmployer,
        verifyEmployer,
        postJob,
        moderateJob,
        applyToJob,
        updateApplicationStatus,
        registerWorkerGroup,
        allocateWorkers,
        cancelAllocation,
        reportFraud,
        resolveReport,
      }}
    >
      {children}
    </EmploymentContext.Provider>
  );
}

export function useEmploymentStore() {
  const ctx = useContext(EmploymentContext);
  if (!ctx) throw new Error('useEmploymentStore must be used inside EmploymentProvider');
  return ctx;
}
