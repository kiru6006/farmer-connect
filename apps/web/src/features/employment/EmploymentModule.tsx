import { useState, type FormEvent } from 'react';
import { Briefcase, Building2, CheckCircle2, FileUp, ShieldCheck, UserCheck } from 'lucide-react';
import { LocationSelector } from '../../components/LocationSelector';
import {
  DESIGNATIONS_MASTER,
  DHARMAPURI_CONSTITUENCIES,
  EMPLOYMENT_CATEGORIES,
  QUALIFICATIONS_MASTER,
  SKILLS_MASTER,
} from '../../data/employmentMaster';
import { createDefaultGeo, formatGeoSummary, type GeoSelectionValue } from '../../data/tnGeoMaster';
import { useAppStore } from '../../store/useAppStore';
import { useEmploymentStore, type LocationScope } from '../../store/useEmploymentStore';
import { JobsSearchPanel, ModerationPanel, TalentAndGroupsPanel } from './EmploymentPanels';
import { MlaEmploymentDashboard } from './MlaEmploymentDashboard';

type SubView = 'need_job' | 'have_job' | 'search_jobs' | 'talent_groups' | 'moderation' | 'mla_dashboard';

export function EmploymentModule() {
  const { lang, constituency } = useAppStore();
  const { seekers, employers, jobs, registerSeeker, toggleSeekerVisibility, registerEmployer, postJob } =
    useEmploymentStore();

  const [view, setView] = useState<SubView>('need_job');
  const [banner, setBanner] = useState('');

  // Job Seeker Form State
  const [sName, setSName] = useState('');
  const [sMobile, setSMobile] = useState('');
  const [sAc, setSAc] = useState<'057' | '058' | '059' | '060' | '061'>(
    constituency === 'ALL' ? '058' : constituency
  );
  const [sGeo, setSGeo] = useState<GeoSelectionValue>(() => createDefaultGeo('DHARMAPURI'));
  const [sPanchayat, setSPanchayat] = useState('');
  const [sVillage, setSVillage] = useState('');
  const [sQual, setSQual] = useState('NO_FORMAL');
  const [sSpec, setSSpec] = useState('');
  const [sPrimarySkill, setSPrimarySkill] = useState('HARVESTING');
  const [sSecondarySkills, setSSecondarySkills] = useState<string[]>([]);
  const [sExpType, setSExpType] = useState<'FRESHER' | 'EXPERIENCED'>('FRESHER');
  const [sExpYears, setSExpYears] = useState(0);
  const [sCurrDesig, setSCurrDesig] = useState('');
  const [sExpDesig, setSExpDesig] = useState('');
  const [sCurrSal, setSCurrSal] = useState('');
  const [sExpSal, setSExpSal] = useState('');
  const [sPrefLoc, setSPrefLoc] = useState('Dharmapuri');
  const [sEmpType, setSEmpType] = useState('full_time');
  const [sAvail, setSAvail] = useState('Immediate');
  const [sNotice, setSNotice] = useState(0);
  const [sCvName, setSCvName] = useState('');
  const [sCvErr, setSCvErr] = useState('');
  const [sVisible, setSVisible] = useState(true);
  const [sConsent, setSConsent] = useState(false);

  // Employer & Vacancy Form State
  const [eOrg, setEOrg] = useState('');
  const [eType, setEType] = useState('fpo');
  const [eContactName, setEContactName] = useState('');
  const [eMobile, setEMobile] = useState('');
  const [eEmail, setEEmail] = useState('');
  const [eAc, setEAc] = useState<'057' | '058' | '059' | '060' | '061'>(
    constituency === 'ALL' ? '058' : constituency
  );

  const [jEmployerId, setJEmployerId] = useState('');
  const [jCat, setJCat] = useState('AGRICULTURE');
  const [jDesig, setJDesig] = useState(DESIGNATIONS_MASTER[0].nameEn);
  const [jQual, setJQual] = useState('NO_FORMAL');
  const [jSpec, setJSpec] = useState('');
  const [jPrimarySkill, setJPrimarySkill] = useState('HARVESTING');
  const [jExpYears, setJExpYears] = useState(0);
  const [jVacancies, setJVacancies] = useState(1);
  const [jSalMin, setJSalMin] = useState('');
  const [jSalMax, setJSalMax] = useState('');
  const [jSalPeriod, setJSalPeriod] = useState<'daily' | 'monthly' | 'project' | 'negotiable'>('monthly');
  const [jLoc, setJLoc] = useState('Pennagaram');
  const [jScope, setJScope] = useState<LocationScope>('DISTRICT');
  const [jEmpType, setJEmpType] = useState('full_time');
  const [jDeadline, setJDeadline] = useState('2027-01-31');
  const [jDesc, setJDesc] = useState('');

  const handleCvSelect = (file?: File) => {
    setSCvErr('');
    if (!file) {
      setSCvName('');
      return;
    }
    const ok = /\.(pdf|docx)$/i.test(file.name);
    if (!ok) {
      setSCvErr(lang === 'ta' ? 'PDF அல்லது DOCX கோப்பு மட்டுமே அனுமதிக்கப்படும்.' : 'Only PDF or DOCX files allowed.');
      setSCvName('');
      return;
    }
    setSCvName(file.name);
  };

  const toggleSecSkill = (code: string) => {
    setSSecondarySkills((prev) => (prev.includes(code) ? prev.filter((x) => x !== code) : [...prev, code]));
  };

  const submitSeeker = (e: FormEvent) => {
    e.preventDefault();
    const resolvedPanchayat = sPanchayat.trim() || sGeo.panchayatNameEn || sGeo.talukNameEn || sGeo.districtNameEn;
    const resolvedVillage = sVillage.trim() || sGeo.wardOrLocality || formatGeoSummary(sGeo, 'en');
    if (!sName.trim() || sMobile.trim().length < 10) return;
    const created = registerSeeker({
      fullName: sName.trim(),
      mobilePrivate: sMobile.trim(),
      district: sGeo.districtNameEn,
      constituencyCode: sAc,
      panchayat: resolvedPanchayat,
      village: resolvedVillage,
      highestQualification: sQual === 'NO_FORMAL' ? null : sQual,
      specialisation: sSpec.trim(),
      primarySkill: sPrimarySkill,
      secondarySkills: sSecondarySkills,
      experienceType: sExpType,
      experienceYears: sExpType === 'FRESHER' ? 0 : sExpYears,
      currentDesignation: sCurrDesig.trim(),
      expectedDesignation: sExpDesig.trim(),
      currentSalaryInr: sCurrSal ? Number(sCurrSal) : undefined,
      expectedSalaryInr: sExpSal ? Number(sExpSal) : undefined,
      preferredLocation: sPrefLoc.trim(),
      employmentType: sEmpType,
      availability: sAvail,
      noticePeriodDays: sNotice,
      cvFileName: sCvName || undefined,
      isVisible: sVisible,
      contactConsent: sConsent,
    });
    setBanner(
      lang === 'ta'
        ? `வேலை தேடுவோர் பதிவு வெற்றி (${created.id}) · தொடர்பு எண் பாதுகாப்பாக மறைக்கப்பட்டது.`
        : `Job Seeker registered (${created.id}) · Phone & CV stored privately.`
    );
    setSName('');
    setSMobile('');
    setSPanchayat('');
    setSVillage('');
    setSCvName('');
  };

  const submitEmployer = (e: FormEvent) => {
    e.preventDefault();
    if (!eOrg.trim() || !eContactName.trim() || eMobile.trim().length < 10) return;
    const emp = registerEmployer({
      orgName: eOrg.trim(),
      orgType: eType,
      contactName: eContactName.trim(),
      contactMobile: eMobile.trim(),
      contactEmail: eEmail.trim(),
      constituencyCode: eAc,
    });
    setJEmployerId(emp.id);
    setBanner(
      lang === 'ta'
        ? `நிறுவனம் பதிவு செய்யப்பட்டது (${emp.orgName}) · வட்டார சரிபார்ப்பு நிலுவையில் உள்ளது.`
        : `Employer registered (${emp.orgName}) · Pending verification; you can draft a vacancy below.`
    );
    setEOrg('');
    setEContactName('');
    setEMobile('');
    setEEmail('');
  };

  const submitJob = (e: FormEvent) => {
    e.preventDefault();
    const targetEmp = jEmployerId || employers[0]?.id;
    if (!targetEmp || !jDesig.trim() || !jDesc.trim()) return;
    const job = postJob({
      employerId: targetEmp,
      categoryCode: jCat,
      designation: jDesig.trim(),
      requiredQualification: jQual === 'NO_FORMAL' ? null : jQual,
      specialisation: jSpec.trim(),
      primarySkill: jPrimarySkill,
      secondarySkills: [],
      requiredExpYears: jExpYears,
      vacanciesCount: jVacancies,
      salaryMinInr: jSalMin ? Number(jSalMin) : undefined,
      salaryMaxInr: jSalMax ? Number(jSalMax) : undefined,
      salaryPeriod: jSalPeriod,
      workLocation: jLoc.trim(),
      locationScope: jScope,
      constituencyCode: eAc,
      employmentType: jEmpType,
      applicationDeadline: jDeadline,
      description: jDesc.trim(),
    });
    setBanner(
      lang === 'ta'
        ? `காலிப்பணியிடம் பதிவு செய்யப்பட்டது (${job.id} · நிலை: ${job.moderationStatus})`
        : `Vacancy submitted (${job.id} · Status: ${job.moderationStatus})`
    );
    setJDesc('');
  };

  return (
    <div className="space-y-4">
      {/* Dual Prominent Entry Cards */}
      <section className="rounded-2xl border border-rose-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-900 border border-rose-200">
              <Briefcase className="h-3.5 w-3.5" />
              {lang === 'ta' ? 'தருமபுரி மாவட்ட வேலைவாய்ப்பு இணைப்பு (v3.1)' : 'Dharmapuri Employment & Livelihood Connect (v3.1)'}
            </span>
            <h1 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-900">
              {lang === 'ta' ? 'வேலைவாய்ப்பு & வாழ்வாதாரப் பாலம்' : 'Employment / வேலைவாய்ப்பு Exchange'}
            </h1>
            <p className="text-xs text-slate-600">
              {lang === 'ta'
                ? 'விவசாயக் குடும்பங்கள், இளைஞர்கள், பட்டதாரிகள், திறன் தொழிலாளர்கள், SHG மற்றும் நிறுவனங்களை இணைக்கும் தளம்.'
                : 'Connecting Dharmapuri farmer families, youth, graduates, skilled workers, SHGs, FPOs, colleges, and industries. Zero fabricated listings.'}
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
            {seekers.length} {lang === 'ta' ? 'விண்ணப்பதாரர்கள்' : 'Seekers'} · {jobs.length}{' '}
            {lang === 'ta' ? 'பணியிடங்கள்' : 'Vacancies'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setView('need_job')}
            className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
              view === 'need_job'
                ? 'border-rose-900 bg-rose-900 text-white shadow-sm'
                : 'border-rose-200 bg-rose-50/60 text-slate-900 hover:border-rose-400'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
              <UserCheck className="h-5 w-5" />
              {lang === 'ta' ? 'எனக்கு வேலை வேண்டும்' : 'I Need a Job / எனக்கு வேலை வேண்டும்'}
            </div>
            <p className={`mt-1 text-xs ${view === 'need_job' ? 'text-rose-100' : 'text-slate-600'}`}>
              {lang === 'ta'
                ? 'பட்டம் அல்லது CV இல்லாமலும் நடைமுறைத் திறன்களுடன் எளிதாக பதிவு செய்யலாம்.'
                : 'Register with practical skills or degrees. Optional CV upload, private phone & full visibility control.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setView('have_job')}
            className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
              view === 'have_job'
                ? 'border-rose-900 bg-rose-900 text-white shadow-sm'
                : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-rose-300'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
              <Building2 className="h-5 w-5" />
              {lang === 'ta' ? 'என்னிடம் வேலை உள்ளது' : 'I Have a Job / என்னிடம் வேலை உள்ளது'}
            </div>
            <p className={`mt-1 text-xs ${view === 'have_job' ? 'text-rose-100' : 'text-slate-600'}`}>
              {lang === 'ta'
                ? 'விவசாயிகள், FPO, SHG, கல்லூரிகள் & நிறுவனங்கள் காலிப்பணியிடங்களை பதிவு செய்யலாம்.'
                : 'Register as employer/FPO/SHG/business and post verified local, district, interstate, or remote vacancies.'}
            </p>
          </button>
        </div>

        {/* Secondary Workflow Bar */}
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          {(
            [
              ['search_jobs', 'பணியிடத் தேடல் & விண்ணப்பம்', 'Search & Apply Jobs'],
              ['talent_groups', 'திறன் தேடல் & குழு ஒதுக்கீடு', 'Consented Talent & Worker Groups'],
              ['moderation', 'சரிபார்ப்பு & புகார் மையம்', 'Verification & Fraud Moderation'],
              ['mla_dashboard', 'MLA வேலைவாய்ப்பு டாஷ்போர்டு', 'MLA Employment Dashboard'],
            ] as const
          ).map(([id, ta, en]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                view === id ? 'bg-rose-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-900'
              }`}
            >
              {lang === 'ta' ? ta : en}
            </button>
          ))}
        </div>

        {banner && (
          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {banner}
          </div>
        )}
      </section>

      {/* VIEW 1: I NEED A JOB */}
      {view === 'need_job' && (
        <div className="space-y-4">
          <form onSubmit={submitSeeker} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                {lang === 'ta' ? 'வேலை தேடுவோர் பதிவுப் படிவம்' : 'Job Seeker Registration (Practical Skills or Degree)'}
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" /> 18+ Only · Private Phone
              </span>
            </div>

            <LocationSelector
              value={sGeo}
              onChange={(next) => {
                setSGeo(next);
                if (next.panchayatNameEn || next.talukNameEn) {
                  setSPanchayat(next.panchayatNameEn || next.talukNameEn || '');
                }
                if (next.wardOrLocality) {
                  setSVillage(next.wardOrLocality);
                }
              }}
              compact
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <input required value={sName} onChange={(e) => setSName(e.target.value)} placeholder={lang === 'ta' ? 'முழுப் பெயர் *' : 'Full Name *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input required value={sMobile} onChange={(e) => setSMobile(e.target.value)} placeholder={lang === 'ta' ? 'கைபேசி எண் (10 இலக்கம்) *' : 'Mobile Number (Private) *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={sAc} onChange={(e) => setSAc(e.target.value as '057' | '058' | '059' | '060' | '061')} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                {DHARMAPURI_CONSTITUENCIES.map((c) => (
                  <option key={c.code} value={c.code}>{lang === 'ta' ? c.nameTa : c.nameEn}</option>
                ))}
              </select>
              <input value={sPanchayat} onChange={(e) => setSPanchayat(e.target.value)} placeholder={lang === 'ta' ? 'ஊராட்சி (அல்லது கீழே தேர்ந்தெடு)' : 'Panchayat (or pick below)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input value={sVillage} onChange={(e) => setSVillage(e.target.value)} placeholder={lang === 'ta' ? 'கிராமம் (அல்லது கீழே தேர்ந்தெடு)' : 'Village (or pick below)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={sQual} onChange={(e) => setSQual(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                {QUALIFICATIONS_MASTER.map((q) => (
                  <option key={q.code} value={q.code}>{lang === 'ta' ? q.nameTa : q.nameEn}</option>
                ))}
              </select>
              <input value={sSpec} onChange={(e) => setSSpec(e.target.value)} placeholder={lang === 'ta' ? 'சிறப்புப் பிரிவு (விருப்பம்)' : 'Specialisation (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={sPrimarySkill} onChange={(e) => setSPrimarySkill(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                {SKILLS_MASTER.map((sk) => (
                  <option key={sk.code} value={sk.code}>{lang === 'ta' ? sk.nameTa : sk.nameEn}</option>
                ))}
              </select>
              <select value={sExpType} onChange={(e) => setSExpType(e.target.value as 'FRESHER' | 'EXPERIENCED')} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                <option value="FRESHER">{lang === 'ta' ? 'புதியவர் (Fresher)' : 'Fresher'}</option>
                <option value="EXPERIENCED">{lang === 'ta' ? 'அனுபவம் உள்ளவர்' : 'Experienced'}</option>
              </select>
              {sExpType === 'EXPERIENCED' && (
                <input type="number" min={0} max={50} value={sExpYears} onChange={(e) => setSExpYears(Number(e.target.value))} placeholder={lang === 'ta' ? 'அனுபவ ஆண்டுகள்' : 'Experience Years'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              )}
              <input value={sCurrDesig} onChange={(e) => setSCurrDesig(e.target.value)} placeholder={lang === 'ta' ? 'தற்போதைய பதவி (விருப்பம்)' : 'Current Designation (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input value={sExpDesig} onChange={(e) => setSExpDesig(e.target.value)} placeholder={lang === 'ta' ? 'எதிர்பார்க்கும் பதவி' : 'Expected Designation'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input type="number" value={sCurrSal} onChange={(e) => setSCurrSal(e.target.value)} placeholder={lang === 'ta' ? 'தற்போதைய ஊதியம் ₹ (விருப்பம்)' : 'Current Salary ₹ (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input type="number" value={sExpSal} onChange={(e) => setSExpSal(e.target.value)} placeholder={lang === 'ta' ? 'எதிர்பார்க்கும் ஊதியம் ₹ (விருப்பம்)' : 'Expected Salary ₹ (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input value={sPrefLoc} onChange={(e) => setSPrefLoc(e.target.value)} placeholder={lang === 'ta' ? 'விருப்பப் பணி இடம்' : 'Preferred Work Location'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={sEmpType} onChange={(e) => setSEmpType(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                <option value="full_time">Full-Time</option>
                <option value="part_time">Part-Time</option>
                <option value="daily_wage">Daily Wage / Seasonal</option>
                <option value="internship">Internship / Apprenticeship</option>
                <option value="remote">Remote</option>
              </select>
              <input value={sAvail} onChange={(e) => setSAvail(e.target.value)} placeholder={lang === 'ta' ? 'பணியில் சேரும் நிலை' : 'Availability (e.g. Immediate)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input type="number" min={0} value={sNotice} onChange={(e) => setSNotice(Number(e.target.value))} placeholder={lang === 'ta' ? 'அறிவிப்பு காலம் (நாட்கள்)' : 'Notice Period (Days)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            </div>

            {/* Secondary Skills Multi-Select */}
            <div>
              <p className="text-[11px] font-bold text-slate-700 mb-1.5">
                {lang === 'ta' ? 'கூடுதல் திறன்கள் (பலவற்றைத் தேர்ந்தெடுக்கலாம்)' : 'Secondary Skills (Multi-Select)'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SKILLS_MASTER.map((sk) => {
                  const active = sSecondarySkills.includes(sk.code);
                  return (
                    <button
                      key={sk.code}
                      type="button"
                      onClick={() => toggleSecSkill(sk.code)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border cursor-pointer ${
                        active ? 'bg-rose-900 text-white border-rose-900' : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {lang === 'ta' ? sk.nameTa : sk.nameEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional CV Upload + Privacy Toggles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center pt-2 border-t border-slate-100 text-xs">
              <label className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2 cursor-pointer">
                <FileUp className="h-4 w-4 text-rose-900 shrink-0" />
                <span className="truncate text-slate-700">
                  {sCvName || (lang === 'ta' ? 'CV பதிவேற்றம் (PDF/DOCX — விருப்பம்)' : 'Optional CV (PDF/DOCX)')}
                </span>
                <input type="file" accept=".pdf,.docx" onChange={(e) => handleCvSelect(e.target.files?.[0])} className="hidden" />
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={sVisible} onChange={(e) => setSVisible(e.target.checked)} className="accent-rose-900 h-4 w-4" />
                <span className="font-semibold text-slate-800">
                  {lang === 'ta' ? 'சரிபார்க்கப்பட்ட நிறுவனங்களுக்கு காட்டு' : 'Profile Visible to Verified Employers'}
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={sConsent} onChange={(e) => setSConsent(e.target.checked)} className="accent-rose-900 h-4 w-4" />
                <span className="font-semibold text-slate-800">
                  {lang === 'ta' ? 'தொடர்பு எண் பகிர்வு ஒப்புதல்' : 'Consent to Share Phone on Shortlist'}
                </span>
              </label>
            </div>
            {sCvErr && <p className="text-xs font-semibold text-rose-800">{sCvErr}</p>}

            <button type="submit" className="rounded-xl bg-rose-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer">
              {lang === 'ta' ? 'வேலை தேடுவோர் சுயவிவரத்தைப் பதிவு செய்' : 'Register Job Seeker Profile'}
            </button>
          </form>

          {/* Registered Candidate Profiles Privacy Control */}
          {seekers.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'ta' ? 'பதிவு செய்யப்பட்ட வேலை தேடுவோர் சுயவிவரங்கள்' : 'Your Registered Job Seeker Profiles'}
              </h3>
              <div className="mt-2.5 space-y-2">
                {seekers.map((s) => (
                  <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
                    <div>
                      <span className="font-bold text-slate-900">{s.fullName}</span> ({s.mobileMasked}) · AC {s.constituencyCode} · {s.primarySkill}
                      {s.cvFileName && <span className="ml-2 text-teal-800 font-semibold">[CV: {s.cvFileName}]</span>}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSeekerVisibility(s.id)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                        s.isVisible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {s.isVisible ? (lang === 'ta' ? 'பார்வையில் உள்ளது' : 'Visible') : lang === 'ta' ? 'மறைக்கப்பட்டது' : 'Hidden'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* VIEW 2: I HAVE A JOB */}
      {view === 'have_job' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <form onSubmit={submitEmployer} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              {lang === 'ta' ? '1. வேலையளிப்போர் / நிறுவனப் பதிவு' : '1. Employer / Organisation Registration'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <input required value={eOrg} onChange={(e) => setEOrg(e.target.value)} placeholder={lang === 'ta' ? 'நிறுவனம் / FPO / பண்ணை பெயர் *' : 'Organisation / FPO / Farm Name *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={eType} onChange={(e) => setEType(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                <option value="farmer">Farmer / Farm Estate</option>
                <option value="fpo">FPO / Cooperative</option>
                <option value="shg">Women SHG</option>
                <option value="college">College / Institution</option>
                <option value="business">Local Business</option>
                <option value="industry">Manufacturing / Industry</option>
              </select>
              <input required value={eContactName} onChange={(e) => setEContactName(e.target.value)} placeholder={lang === 'ta' ? 'தொடர்பு நபர் பெயர் *' : 'Contact Person *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input required value={eMobile} onChange={(e) => setEMobile(e.target.value)} placeholder={lang === 'ta' ? 'சரிபார்ப்பு கைபேசி எண் *' : 'Verified Contact Mobile *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <input value={eEmail} onChange={(e) => setEEmail(e.target.value)} placeholder={lang === 'ta' ? 'மின்னஞ்சல் (விருப்பம்)' : 'Email (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={eAc} onChange={(e) => setEAc(e.target.value as '057' | '058' | '059' | '060' | '061')} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                {DHARMAPURI_CONSTITUENCIES.map((c) => (
                  <option key={c.code} value={c.code}>{lang === 'ta' ? c.nameTa : c.nameEn}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="rounded-xl bg-rose-900 px-4 py-2 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer">
              {lang === 'ta' ? 'நிறுவனத்தைப் பதிவு செய்' : 'Register Employer'}
            </button>
          </form>

          <form onSubmit={submitJob} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              {lang === 'ta' ? '2. காலிப்பணியிடம் வெளியீடு' : '2. Post New Job Vacancy'}
            </h2>
            {employers.length === 0 ? (
              <p className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                {lang === 'ta'
                  ? 'முதலில் இடதுபுறத்தில் நிறுவனத்தைப் பதிவு செய்யவும். (போலி நிறுவனங்கள் இல்லை)'
                  : 'Register an employer account first on the left to post vacancies (no fabricated employers).'}
              </p>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <select value={jEmployerId || employers[0].id} onChange={(e) => setJEmployerId(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                    {employers.map((emp) => (
                      <option key={emp.id} value={emp.id}>{emp.orgName} ({emp.verificationStatus})</option>
                    ))}
                  </select>
                  <select value={jCat} onChange={(e) => setJCat(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                    {EMPLOYMENT_CATEGORIES.map((c) => (
                      <option key={c.code} value={c.code}>{lang === 'ta' ? c.nameTa : c.nameEn}</option>
                    ))}
                  </select>
                  <input required value={jDesig} onChange={(e) => setJDesig(e.target.value)} placeholder={lang === 'ta' ? 'பதவிப் பெயர் *' : 'Job Designation *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                  <select value={jQual} onChange={(e) => setJQual(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                    {QUALIFICATIONS_MASTER.map((q) => (
                      <option key={q.code} value={q.code}>{lang === 'ta' ? q.nameTa : q.nameEn}</option>
                    ))}
                  </select>
                  <input value={jSpec} onChange={(e) => setJSpec(e.target.value)} placeholder={lang === 'ta' ? 'சிறப்புத் தகுதி' : 'Specialisation (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                  <select value={jPrimarySkill} onChange={(e) => setJPrimarySkill(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                    {SKILLS_MASTER.map((sk) => (
                      <option key={sk.code} value={sk.code}>{lang === 'ta' ? sk.nameTa : sk.nameEn}</option>
                    ))}
                  </select>
                  <input type="number" min={0} value={jExpYears} onChange={(e) => setJExpYears(Number(e.target.value))} placeholder="Min Exp (Yrs)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                  <input type="number" min={1} value={jVacancies} onChange={(e) => setJVacancies(Number(e.target.value))} placeholder="Vacancies *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                  <input type="number" value={jSalMin} onChange={(e) => setJSalMin(e.target.value)} placeholder="Min Salary ₹" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                  <input type="number" value={jSalMax} onChange={(e) => setJSalMax(e.target.value)} placeholder="Max Salary ₹" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                  <select value={jSalPeriod} onChange={(e) => setJSalPeriod(e.target.value as 'daily' | 'monthly' | 'project' | 'negotiable')} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                    <option value="daily">Per Day</option>
                    <option value="monthly">Per Month</option>
                    <option value="project">Project Based</option>
                    <option value="negotiable">Negotiable</option>
                  </select>
                  <select value={jScope} onChange={(e) => setJScope(e.target.value as LocationScope)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                    <option value="LOCAL">Local (Block/Village)</option>
                    <option value="DISTRICT">District (Dharmapuri)</option>
                    <option value="INTERSTATE">Interstate</option>
                    <option value="REMOTE">Remote</option>
                  </select>
                  <input required value={jLoc} onChange={(e) => setJLoc(e.target.value)} placeholder="Work Location *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                  <select value={jEmpType} onChange={(e) => setJEmpType(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
                    <option value="full_time">Full-Time</option>
                    <option value="part_time">Part-Time</option>
                    <option value="daily_wage">Daily Wage / Harvest</option>
                    <option value="internship">Internship</option>
                    <option value="apprenticeship">Apprenticeship</option>
                  </select>
                  <input type="date" required value={jDeadline} onChange={(e) => setJDeadline(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
                </div>
                <textarea required rows={2} value={jDesc} onChange={(e) => setJDesc(e.target.value)} placeholder={lang === 'ta' ? 'பணி விவரம், பாதுகாப்பு மற்றும் நிபந்தனைகள் *' : 'Job Description, Wages & Working Conditions *'} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs" />
                <button type="submit" className="rounded-xl bg-rose-900 px-4 py-2 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer">
                  {lang === 'ta' ? 'பணியிடத்தை சமர்ப்பி' : 'Submit Vacancy'}
                </button>
              </>
            )}
          </form>
        </div>
      )}
      {view === 'search_jobs' && <JobsSearchPanel />}
      {view === 'talent_groups' && <TalentAndGroupsPanel />}
      {view === 'moderation' && <ModerationPanel />}
      {view === 'mla_dashboard' && <MlaEmploymentDashboard />}
    </div>
  );
}
