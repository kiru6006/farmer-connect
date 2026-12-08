import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, Flag, Lock, Search, ShieldCheck, Users } from 'lucide-react';
import {
  DHARMAPURI_CONSTITUENCIES,
  EMPLOYMENT_CATEGORIES,
  QUALIFICATIONS_MASTER,
  SKILLS_MASTER,
} from '../../data/employmentMaster';
import { useAppStore } from '../../store/useAppStore';
import {
  computeRuleMatchScore,
  useEmploymentStore,
  type AppStatus,
  type LocationScope,
} from '../../store/useEmploymentStore';

const APP_STAGES: AppStatus[] = ['SUBMITTED', 'SHORTLISTED', 'INTERVIEW', 'OFFERED', 'JOINED'];

export function JobsSearchPanel() {
  const { lang, constituency, role } = useAppStore();
  const { seekers, jobs, applications, applyToJob, updateApplicationStatus, reportFraud } = useEmploymentStore();

  const [cat, setCat] = useState('');
  const [qual, setQual] = useState('');
  const [skill, setSkill] = useState('');
  const [scope, setScope] = useState<LocationScope | ''>('');
  const [query, setQuery] = useState('');
  const [selectedSeekerId, setSelectedSeekerId] = useState(seekers[0]?.id ?? '');
  const [msg, setMsg] = useState('');

  const activeSeeker = seekers.find((s) => s.id === (selectedSeekerId || seekers[0]?.id));
  const today = new Date().toISOString().slice(0, 10);

  const visibleJobs = jobs.filter((j) => {
    if (j.moderationStatus !== 'PUBLISHED') return false;
    if (j.applicationDeadline < today) return false;
    if (constituency !== 'ALL' && j.constituencyCode !== constituency && j.locationScope !== 'REMOTE') return false;
    if (cat && j.categoryCode !== cat) return false;
    if (qual && j.requiredQualification && j.requiredQualification !== qual) return false;
    if (skill && j.primarySkill !== skill) return false;
    if (scope && j.locationScope !== scope) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      if (!j.designation.toLowerCase().includes(q) && !j.orgName.toLowerCase().includes(q) && !j.workLocation.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <Search className="h-4 w-4 text-rose-900" />
            {lang === 'ta' ? 'பணியிடத் தேடல் & விண்ணப்பம்' : 'Search Published Vacancies & Apply'}
          </h2>
          {seekers.length > 0 && (
            <select
              value={activeSeeker?.id ?? ''}
              onChange={(e) => setSelectedSeekerId(e.target.value)}
              className="rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-950"
            >
              {seekers.map((s) => (
                <option key={s.id} value={s.id}>
                  {lang === 'ta' ? 'விண்ணப்பதாரர்:' : 'Apply as:'} {s.fullName}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang === 'ta' ? 'பதவி / இடம் தேடு...' : 'Designation / Location...'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            <option value="">{lang === 'ta' ? 'அனைத்து துறைகள் (19)' : 'All 19 Categories'}</option>
            {EMPLOYMENT_CATEGORIES.map((c) => (
              <option key={c.code} value={c.code}>{lang === 'ta' ? c.nameTa : c.nameEn}</option>
            ))}
          </select>
          <select value={qual} onChange={(e) => setQual(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            <option value="">{lang === 'ta' ? 'அனைத்து கல்வித் தகுதி' : 'Any Qualification'}</option>
            {QUALIFICATIONS_MASTER.map((q) => (
              <option key={q.code} value={q.code}>{lang === 'ta' ? q.nameTa : q.nameEn}</option>
            ))}
          </select>
          <select value={skill} onChange={(e) => setSkill(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            <option value="">{lang === 'ta' ? 'அனைத்து திறன்கள்' : 'All Skills'}</option>
            {SKILLS_MASTER.map((sk) => (
              <option key={sk.code} value={sk.code}>{lang === 'ta' ? sk.nameTa : sk.nameEn}</option>
            ))}
          </select>
          <select value={scope} onChange={(e) => setScope(e.target.value as LocationScope | '')} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            <option value="">{lang === 'ta' ? 'அனைத்து வரம்புகள்' : 'All Scopes (Local–Remote)'}</option>
            <option value="LOCAL">Local</option>
            <option value="DISTRICT">District</option>
            <option value="INTERSTATE">Interstate</option>
            <option value="REMOTE">Remote</option>
          </select>
        </div>

        {msg && (
          <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-900">
            {msg}
          </p>
        )}
      </div>

      {visibleJobs.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-600">
          {lang === 'ta'
            ? 'வெளியிடப்பட்ட காலிப்பணியிடங்கள் தற்போது இல்லை. "என்னிடம் வேலை உள்ளது" பகுதியில் நிறுவனத்தைப் பதிவு செய்து, நிர்வாகி சரிபார்த்த பிறகு இங்கு காணலாம்.'
            : 'No published vacancies match your filter yet (zero fabricated jobs). Register an employer, verify via Moderator, and post a vacancy.'}
        </div>
      ) : (
        <div className="space-y-3">
          {visibleJobs.map((job) => {
            const match = activeSeeker ? computeRuleMatchScore(activeSeeker, job) : null;
            const existingApp = activeSeeker
              ? applications.find((a) => a.jobId === job.id && a.seekerId === activeSeeker.id)
              : undefined;

            return (
              <article key={job.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                      <span className="rounded-full bg-rose-50 border border-rose-200 px-2 py-0.5 text-rose-900">{job.categoryCode}</span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{job.locationScope}</span>
                      <span className="rounded-full bg-teal-50 px-2 py-0.5 text-teal-800">AC {job.constituencyCode}</span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-800">{job.vacanciesCount} Vacancies</span>
                    </div>
                    <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">{job.designation}</h3>
                    <p className="text-xs text-slate-600">{job.orgName} · {job.workLocation} · Deadline: {job.applicationDeadline}</p>
                    <p className="mt-1 text-xs text-slate-700">{job.description}</p>
                  </div>

                  {match && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-right">
                      <p className="text-xs font-bold text-emerald-900">Rule Match: {match.score}%</p>
                      <p className="text-[10px] text-emerald-800">{match.reasons.join(' · ') || 'Eligible to apply'}</p>
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      reportFraud('JOB', job.id, activeSeeker?.fullName ?? role, 'Reported suspicious/upfront-fee listing');
                      setMsg(lang === 'ta' ? 'புகார் பதிவு செய்யப்பட்டு நிர்வாகிக்கு அனுப்பப்பட்டது.' : 'Fraud report submitted to Moderation Queue.');
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                  >
                    <Flag className="h-3.5 w-3.5" /> {lang === 'ta' ? 'போலி வேலை புகார்' : 'Report Fraudulent Job'}
                  </button>

                  {existingApp ? (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-900">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {existingApp.status}
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={!activeSeeker}
                      onClick={() => {
                        if (!activeSeeker) return;
                        applyToJob(job.id, activeSeeker.id, 'Applied via Employment Connect');
                        setMsg(lang === 'ta' ? 'விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது.' : 'Application submitted cleanly.');
                      }}
                      className="rounded-xl bg-rose-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-800 disabled:opacity-40 cursor-pointer"
                    >
                      {activeSeeker
                        ? lang === 'ta'
                          ? 'இப்போதே விண்ணப்பி'
                          : 'Apply Now'
                        : lang === 'ta'
                          ? 'முதலில் சுயவிவரம் பதிவு செய்'
                          : 'Register Seeker First'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Application Tracking Pipeline */}
      {applications.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-bold text-slate-900">
            {lang === 'ta' ? 'விண்ணப்ப நிலை கண்காணிப்பு (Submission → Joining)' : 'Application Status Tracker (No AI Auto-Rejection)'}
          </h3>
          <div className="mt-2.5 space-y-2.5">
            {applications.map((app) => {
              const job = jobs.find((j) => j.id === app.jobId);
              const seeker = seekers.find((s) => s.id === app.seekerId);
              const idx = APP_STAGES.indexOf(app.status);
              const nextStage = idx >= 0 && idx < APP_STAGES.length - 1 ? APP_STAGES[idx + 1] : null;
              return (
                <div key={app.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-slate-900">{seeker?.fullName ?? app.seekerId}</span> →{' '}
                      <span className="font-semibold text-rose-900">{job?.designation ?? app.jobId}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">{app.status}</span>
                      {nextStage && (role === 'EMPLOYER_VERIFIED' || role === 'BLOCK_MOD' || role === 'MLA') && (
                        <button
                          type="button"
                          onClick={() => updateApplicationStatus(app.id, nextStage, role, `Advanced to ${nextStage}`)}
                          className="rounded-lg bg-rose-900 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer"
                        >
                          Move → {nextStage}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export function TalentAndGroupsPanel() {
  const { lang, constituency, role } = useAppStore();
  const { seekers, workerGroups, allocations, registerWorkerGroup, allocateWorkers, cancelAllocation } = useEmploymentStore();

  const [gName, setGName] = useState('');
  const [gCoord, setGCoord] = useState('');
  const [gAc, setGAc] = useState<'057' | '058' | '059' | '060' | '061'>('058');
  const [gSkill, setGSkill] = useState('HARVESTING');
  const [gTotal, setGTotal] = useState(20);
  const [gWage, setGWage] = useState(700);
  const [allocErr, setAllocErr] = useState('');

  const canSearchTalent = role === 'EMPLOYER_VERIFIED' || role === 'BLOCK_MOD' || role === 'MLA';
  const consentedSeekers = seekers.filter(
    (s) => s.isVisible && (constituency === 'ALL' || s.constituencyCode === constituency)
  );

  const createGroup = (e: FormEvent) => {
    e.preventDefault();
    if (!gName.trim() || !gCoord.trim()) return;
    registerWorkerGroup({
      groupName: gName.trim(),
      coordinatorName: gCoord.trim(),
      constituencyCode: gAc,
      primarySkill: gSkill,
      totalWorkers: gTotal,
      dailyWageInr: gWage,
    });
    setGName('');
    setGCoord('');
  };

  return (
    <div className="space-y-4">
      {/* RBAC Consented Talent Discovery */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-rose-900" />
            {lang === 'ta' ? 'ஒப்புதல் அளித்த விண்ணப்பதாரர் தேடல்' : 'Consented Candidate Search (Verified Employer RBAC)'}
          </h2>
          <span className="text-[11px] font-bold text-slate-500">Role: {role}</span>
        </div>

        {!canSearchTalent ? (
          <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 flex items-center gap-2">
            <Lock className="h-4 w-4 shrink-0" />
            {lang === 'ta'
              ? 'அணுகல் மறுக்கப்பட்டது: சரிபார்க்கப்பட்ட வேலையளிப்போர் / MLA / ஒருங்கிணைப்பாளர் மட்டுமே விண்ணப்பதாரர்களைப் பார்க்க முடியும்.'
              : 'Access Restricted (403): Switch top-right role to Verified Employer, Block Moderator, or MLA to search consented candidate profiles.'}
          </div>
        ) : consentedSeekers.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">
            {lang === 'ta' ? 'காண்பிக்க ஒப்புதல் அளித்த விண்ணப்பதாரர்கள் இல்லை.' : 'No visible candidate profiles registered yet for this constituency.'}
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
            {consentedSeekers.map((s) => (
              <div key={s.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{s.fullName}</span>
                  <span className="text-rose-900">AC {s.constituencyCode}</span>
                </div>
                <p className="mt-0.5 text-slate-600">{s.village}, {s.panchayat} · {s.primarySkill} · {s.highestQualification ?? 'Practical Skills'}</p>
                <p className="mt-1 text-[11px] text-emerald-800 font-semibold">
                  {s.contactConsent && role === 'EMPLOYER_VERIFIED'
                    ? `Consented Contact: ${s.mobilePrivate}${s.cvFileName ? ` · CV: ${s.cvFileName}` : ''}`
                    : `Phone Private (${s.mobileMasked}) · Consent required`}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Worker Group & Transactional Capacity Allocation */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Users className="h-4 w-4 text-teal-700" />
          {lang === 'ta' ? 'வேளாண் தொழிலாளர் குழுக்கள் & திறன் ஒதுக்கீடு' : 'Worker Groups & Transactional Capacity Allocation'}
        </h3>

        <form onSubmit={createGroup} className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
          <input required value={gName} onChange={(e) => setGName(e.target.value)} placeholder="Group Name *" className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2" />
          <input required value={gCoord} onChange={(e) => setGCoord(e.target.value)} placeholder="Coordinator *" className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2" />
          <select value={gAc} onChange={(e) => setGAc(e.target.value as '057' | '058' | '059' | '060' | '061')} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            {DHARMAPURI_CONSTITUENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.code}</option>
            ))}
          </select>
          <select value={gSkill} onChange={(e) => setGSkill(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            {SKILLS_MASTER.map((sk) => (
              <option key={sk.code} value={sk.code}>{sk.nameEn}</option>
            ))}
          </select>
          <input type="number" min={1} value={gTotal} onChange={(e) => setGTotal(Number(e.target.value))} placeholder="Total Workers" className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2" />
          <button type="submit" className="rounded-xl bg-rose-900 px-3 py-2 font-bold text-white cursor-pointer">
            Register Group (₹{gWage}/d)
          </button>
        </form>

        <input type="hidden" value={gWage} onChange={(e) => setGWage(Number(e.target.value))} />
        {allocErr && <p className="text-xs font-bold text-rose-800">{allocErr}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {workerGroups.map((g) => (
            <div key={g.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex justify-between font-bold text-slate-900">
                <span>{g.groupName}</span>
                <span className="text-teal-800">{g.availableWorkers}/{g.totalWorkers} Available</span>
              </div>
              <p className="text-[11px] text-slate-600">Coord: {g.coordinatorName} · AC {g.constituencyCode} · {g.primarySkill}</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const res = allocateWorkers(g.id, 'Farm Request', 10, '2026-12-20');
                    setAllocErr(res.ok ? '' : res.error || '');
                  }}
                  className="rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                >
                  Allocate 10 Workers
                </button>
              </div>
            </div>
          ))}
        </div>

        {allocations.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            {allocations.map((a) => (
              <div key={a.id} className="flex items-center justify-between text-xs bg-slate-50 rounded-lg px-3 py-1.5">
                <span>{a.id}: {a.allocatedWorkers} workers ({a.status})</span>
                {a.status === 'CONFIRMED' && (
                  <button type="button" onClick={() => cancelAllocation(a.id)} className="text-rose-900 font-bold hover:underline cursor-pointer">
                    Cancel & Release Capacity
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function ModerationPanel() {
  const { lang, role } = useAppStore();
  const { employers, jobs, reports, auditLogs, verifyEmployer, moderateJob, resolveReport } = useEmploymentStore();
  const isMod = role === 'BLOCK_MOD' || role === 'MLA';

  if (!isMod) {
    return (
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        {lang === 'ta'
          ? 'நிர்வாகி / வட்டார ஒருங்கிணைப்பாளர் / MLA பாத்திரத்திற்கு மாறவும்.'
          : 'Switch top-right role to Block Moderator or MLA Office to verify employers, moderate jobs, and review fraud reports.'}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-bold text-slate-900">Employer Verification Queue ({employers.length})</h3>
          <div className="mt-2.5 space-y-2 text-xs">
            {employers.map((e) => (
              <div key={e.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                <div>
                  <p className="font-bold text-slate-900">{e.orgName}</p>
                  <p className="text-[11px] text-slate-500">AC {e.constituencyCode} · {e.verificationStatus}</p>
                </div>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => verifyEmployer(e.id, 'VERIFIED', role)} className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">Verify</button>
                  <button type="button" onClick={() => verifyEmployer(e.id, 'REJECTED', role)} className="rounded-lg bg-rose-900 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-bold text-slate-900">Job Moderation & Fraud Reports ({jobs.length} / {reports.length})</h3>
          <div className="mt-2.5 space-y-2 text-xs">
            {jobs.map((j) => (
              <div key={j.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                <div>
                  <p className="font-bold text-slate-900">{j.designation}</p>
                  <p className="text-[11px] text-slate-500">{j.orgName} · {j.moderationStatus}</p>
                </div>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => moderateJob(j.id, 'PUBLISHED', role)} className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">Publish</button>
                  <button type="button" onClick={() => moderateJob(j.id, 'REJECTED', role)} className="rounded-lg bg-rose-900 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">Reject</button>
                </div>
              </div>
            ))}
            {reports.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 p-2.5">
                <div>
                  <p className="font-bold text-amber-900">Fraud Report ({r.targetType}): {r.reason}</p>
                  <p className="text-[11px] text-amber-800">Status: {r.status}</p>
                </div>
                {r.status === 'OPEN' && (
                  <button type="button" onClick={() => resolveReport(r.id, role)} className="rounded-lg bg-amber-800 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">Resolve</button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-900">Append-Only Employment Audit Trail ({auditLogs.length})</h3>
        <div className="mt-2 max-h-44 overflow-y-auto space-y-1 text-[11px] font-mono text-slate-700">
          {auditLogs.slice(0, 15).map((a) => (
            <div key={a.id} className="rounded bg-slate-50 px-2 py-1">
              [{a.at.slice(11, 19)}] {a.actorRole} · {a.action} · {a.entityType}:{a.entityId} {a.detail ? `(${a.detail})` : ''}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
