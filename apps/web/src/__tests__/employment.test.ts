import { describe, expect, it } from 'vitest';
import { DHARMAPURI_CONSTITUENCIES, EMPLOYMENT_CATEGORIES, QUALIFICATIONS_MASTER } from '../data/employmentMaster';
import { computeRuleMatchScore, type JobSeekerProfile, type JobVacancy } from '../store/useEmploymentStore';

describe('Employment & Livelihood Connect (BRD v3.1)', () => {
  it('provides 19 independent employment categories, 5 Dharmapuri ACs, and practical-skills option', () => {
    expect(EMPLOYMENT_CATEGORIES).toHaveLength(19);
    expect(DHARMAPURI_CONSTITUENCIES.map((c) => c.code)).toEqual(['057', '058', '059', '060', '061']);
    expect(QUALIFICATIONS_MASTER.some((q) => q.code === 'NO_FORMAL')).toBe(true);
  });

  it('computes deterministic rule-based match score without auto-rejecting practical-skill workers', () => {
    const seeker: JobSeekerProfile = {
      id: 'JS-1',
      fullName: 'Palanisamy',
      mobilePrivate: '9876543210',
      mobileMasked: '******3210',
      district: 'Dharmapuri',
      constituencyCode: '058',
      panchayat: 'Perumbalai',
      village: 'Perumbalai',
      highestQualification: null,
      specialisation: '',
      primarySkill: 'HARVESTING',
      secondarySkills: ['TRACTOR_DRIVING'],
      experienceType: 'EXPERIENCED',
      experienceYears: 5,
      currentDesignation: '',
      expectedDesignation: 'Harvest Worker',
      preferredLocation: 'Pennagaram',
      employmentType: 'daily_wage',
      availability: 'Immediate',
      noticePeriodDays: 0,
      isVisible: true,
      contactConsent: false,
      createdAt: '2026-12-08T00:00:00Z',
    };

    const job: JobVacancy = {
      id: 'JOB-1',
      employerId: 'EMP-1',
      orgName: 'Pennagaram Millet FPO',
      categoryCode: 'AGRICULTURE',
      designation: 'Harvesting Worker',
      requiredQualification: null,
      specialisation: '',
      primarySkill: 'HARVESTING',
      secondarySkills: [],
      requiredExpYears: 1,
      vacanciesCount: 20,
      salaryPeriod: 'daily',
      workLocation: 'Pennagaram',
      locationScope: 'LOCAL',
      constituencyCode: '058',
      employmentType: 'daily_wage',
      applicationDeadline: '2027-01-31',
      description: 'Harvesting team needed',
      moderationStatus: 'PUBLISHED',
      createdAt: '2026-12-08T00:00:00Z',
    };

    const res = computeRuleMatchScore(seeker, job);
    expect(res.score).toBe(100);
    expect(res.reasons).toContain('Primary skill match');
  });
});
