import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BarChart3, Lock } from 'lucide-react';
import { DHARMAPURI_CONSTITUENCIES } from '../../data/employmentMaster';
import { useAppStore } from '../../store/useAppStore';
import { useEmploymentStore } from '../../store/useEmploymentStore';

export function MlaEmploymentDashboard() {
  const { lang, role, constituency } = useAppStore();
  const { seekers, employers, jobs, applications } = useEmploymentStore();

  const authorised = role === 'MLA' || role === 'BLOCK_MOD';
  if (!authorised) {
    return (
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 flex items-center gap-2">
        <Lock className="h-4 w-4 shrink-0" />
        {lang === 'ta'
          ? 'MLA / வட்டார ஒருங்கிணைப்பாளர் பாத்திரத்திற்கு மாறினால் மட்டுமே தொகுதி வேலைவாய்ப்பு புள்ளிவிவரம் காண்பிக்கப்படும்.'
          : 'RBAC Protected: Switch top-right role to MLA Office or Block Moderator to monitor constituency employment statistics.'}
      </div>
    );
  }

  const scopedSeekers = constituency === 'ALL' ? seekers : seekers.filter((s) => s.constituencyCode === constituency);
  const scopedEmployers = constituency === 'ALL' ? employers : employers.filter((e) => e.constituencyCode === constituency);
  const scopedJobs = constituency === 'ALL' ? jobs : jobs.filter((j) => j.constituencyCode === constituency);
  const jobIds = new Set(scopedJobs.map((j) => j.id));
  const scopedApps = constituency === 'ALL' ? applications : applications.filter((a) => jobIds.has(a.jobId));

  const kpis = [
    { labelTa: 'வேலை தேடுவோர்', labelEn: 'Job Seekers', value: scopedSeekers.length },
    { labelTa: 'வேலையளிப்போர்', labelEn: 'Employers', value: scopedEmployers.length },
    { labelTa: 'காலிப்பணியிடங்கள்', labelEn: 'Vacancies', value: scopedJobs.reduce((acc, j) => acc + j.vacanciesCount, 0) },
    { labelTa: 'விண்ணப்பங்கள்', labelEn: 'Applications', value: scopedApps.length },
    { labelTa: 'நேர்காணல்கள்', labelEn: 'Interviews', value: scopedApps.filter((a) => a.status === 'INTERVIEW').length },
    { labelTa: 'பணி ஆணைகள்', labelEn: 'Offers', value: scopedApps.filter((a) => a.status === 'OFFERED').length },
    { labelTa: 'உறுதி பணியமர்வு', labelEn: 'Confirmed Placements', value: scopedApps.filter((a) => a.status === 'JOINED').length },
  ];

  const acChartData = DHARMAPURI_CONSTITUENCIES.map((ac) => ({
    ac: ac.code,
    seekers: seekers.filter((s) => s.constituencyCode === ac.code).length,
    vacancies: jobs.filter((j) => j.constituencyCode === ac.code).reduce((acc, j) => acc + j.vacanciesCount, 0),
  }));

  const categoryCounts: Record<string, number> = {};
  scopedJobs.forEach((j) => {
    categoryCounts[j.categoryCode] = (categoryCounts[j.categoryCode] ?? 0) + j.vacanciesCount;
  });

  const skillCounts: Record<string, number> = {};
  const qualCounts: Record<string, number> = {};
  scopedSeekers.forEach((s) => {
    skillCounts[s.primarySkill] = (skillCounts[s.primarySkill] ?? 0) + 1;
    const q = s.highestQualification ?? 'NO_FORMAL';
    qualCounts[q] = (qualCounts[q] ?? 0) + 1;
  });

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-rose-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-rose-900" />
            {lang === 'ta'
              ? `MLA வேலைவாய்ப்பு கண்காணிப்பு மையம் (தொகுதி: ${constituency})`
              : `MLA Employment Command Dashboard (Scope: ${constituency})`}
          </h2>
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
            Live DB Metrics · Zero Fabricated Numbers
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {kpis.map((k) => (
            <div key={k.labelEn} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-[10px] font-semibold text-slate-500">{lang === 'ta' ? k.labelTa : k.labelEn}</p>
              <p className="mt-1 text-xl font-bold text-rose-950">{k.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Constituency-wise Demand Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-900 mb-3">
          {lang === 'ta' ? 'தொகுதி வாரியான வேலைவாய்ப்பு தேவை (057–061)' : 'Dharmapuri Constituency-Wise Employment Demand (057–061)'}
        </h3>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={acChartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="ac" tick={{ fontSize: 11, fill: '#334155' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#334155' }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="seekers" name="Registered Seekers" fill="#881337" radius={[6, 6, 0, 0]} />
              <Bar dataKey="vacancies" name="Open Vacancies" fill="#0f766e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Qualifications, Skills & Category Breakdowns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h4 className="font-bold text-slate-900">Vacancies by Category</h4>
          {Object.keys(categoryCounts).length === 0 ? (
            <p className="mt-2 text-slate-500">No vacancies posted yet.</p>
          ) : (
            <ul className="mt-2 space-y-1">
              {Object.entries(categoryCounts).map(([k, v]) => (
                <li key={k} className="flex justify-between">
                  <span className="text-slate-700">{k}</span>
                  <span className="font-bold text-rose-900">{v}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h4 className="font-bold text-slate-900">Seekers by Primary Skill</h4>
          {Object.keys(skillCounts).length === 0 ? (
            <p className="mt-2 text-slate-500">No seekers registered yet.</p>
          ) : (
            <ul className="mt-2 space-y-1">
              {Object.entries(skillCounts).map(([k, v]) => (
                <li key={k} className="flex justify-between">
                  <span className="text-slate-700">{k}</span>
                  <span className="font-bold text-teal-800">{v}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h4 className="font-bold text-slate-900">Seekers by Qualification</h4>
          {Object.keys(qualCounts).length === 0 ? (
            <p className="mt-2 text-slate-500">No seekers registered yet.</p>
          ) : (
            <ul className="mt-2 space-y-1">
              {Object.entries(qualCounts).map(([k, v]) => (
                <li key={k} className="flex justify-between">
                  <span className="text-slate-700">{k}</span>
                  <span className="font-bold text-emerald-800">{v}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
