import { useState, type FormEvent } from 'react';
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  FolderLock,
  Landmark,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ACQUISITION_ENACTMENTS,
  LEGAL_KNOWLEDGE_ARTICLES,
  STEP18_SYNTHETIC_BASELINE,
} from '../../data/legalMaster';
import { TN_38_DISTRICTS } from '../../data/tnGeoMaster';
import { runLegalAiAssist, type LegalAiResult } from '../../lib/legalCalculator';
import { useAppStore } from '../../store/useAppStore';
import { useLegalStore } from '../../store/useLegalStore';

export function LandAcquisitionPanel() {
  const { lang } = useAppStore();
  const { landAcquisitions, collectiveMatters, addLandAcquisition, joinCollectiveMatter } = useLegalStore();

  const [proj, setProj] = useState('');
  const [auth, setAuth] = useState('');
  const [enact, setEnact] = useState<'RFCTLARR_2013' | 'NH_ACT_1956' | 'TN_HIGHWAYS_2001' | 'TN_STATE_ENACTMENT'>('RFCTLARR_2013');
  const [dist, setDist] = useState('Dharmapuri');
  const [survey, setSurvey] = useState('');
  const [totalAc, setTotalAc] = useState(2.5);
  const [acqAc, setAcqAc] = useState(1.0);
  const [award, setAward] = useState('');
  const [stage, setStage] = useState('objection');

  const submitAcq = (e: FormEvent) => {
    e.preventDefault();
    if (!proj.trim() || !auth.trim() || !survey.trim()) return;
    addLandAcquisition({
      projectName: proj.trim(),
      acquiringAuthority: auth.trim(),
      applicableEnactment: enact,
      district: dist,
      surveyNumber: survey.trim(),
      totalExtentAcres: totalAc,
      acquiredExtentAcres: acqAc,
      compensationAwardInr: award ? Number(award) : undefined,
      remedyStage: stage,
    });
    setProj('');
    setAuth('');
    setSurvey('');
    setAward('');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={submitAcq} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <Landmark className="h-4 w-4 text-rose-900" />
            {lang === 'ta' ? 'நிலம் கையகப்படுத்தல் வழக்குப் பதிவு' : 'Land Acquisition Case Management (Enactment-Aware)'}
          </h2>
          <span className="text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
            Distinct rules per Act — Verify with Advocate
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <input required value={proj} onChange={(e) => setProj(e.target.value)} placeholder="Project Name *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input required value={auth} onChange={(e) => setAuth(e.target.value)} placeholder="Acquiring Authority *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <select value={enact} onChange={(e) => setEnact(e.target.value as typeof enact)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 sm:col-span-2">
            {ACQUISITION_ENACTMENTS.map((en) => (
              <option key={en.code} value={en.code}>{en.label}</option>
            ))}
          </select>
          <select value={dist} onChange={(e) => setDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            {TN_38_DISTRICTS.map((d) => (
              <option key={d.id} value={d.nameEn}>{d.nameTa} · {d.nameEn}</option>
            ))}
          </select>
          <input required value={survey} onChange={(e) => setSurvey(e.target.value)} placeholder="Survey No. & Subdivision *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input type="number" step="0.1" min="0.1" value={totalAc} onChange={(e) => setTotalAc(Number(e.target.value))} placeholder="Total Acres" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input type="number" step="0.1" min="0.1" value={acqAc} onChange={(e) => setAcqAc(Number(e.target.value))} placeholder="Acquired Acres" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input type="number" value={award} onChange={(e) => setAward(e.target.value)} placeholder="Award Amount ₹ (Optional)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <select value={stage} onChange={(e) => setStage(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            <option value="objection">Objection / Hearing</option>
            <option value="reference">Reference (RFCTLARR Authority)</option>
            <option value="arbitration">Arbitration (NH Act Sec 3G)</option>
            <option value="enhancement">Compensation Enhancement</option>
          </select>
        </div>

        <button type="submit" className="rounded-xl bg-rose-900 px-4 py-2 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer">
          {lang === 'ta' ? 'கையகப்படுத்தல் வழக்கைப் பதிவு செய்' : 'Record Land Acquisition Case'}
        </button>
      </form>

      {/* Recorded Acquisition Cases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {landAcquisitions.map((la) => (
          <article key={la.id} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-bold text-rose-900">{la.applicableEnactment}</span>
              <span className="text-[11px] font-semibold text-slate-500">{la.district}</span>
            </div>
            <h3 className="mt-1.5 text-sm font-bold text-slate-900">{la.projectName}</h3>
            <p className="text-slate-600 mt-0.5">Survey: {la.surveyNumber} · Acquired: {la.acquiredExtentAcres}/{la.totalExtentAcres} acres · Stage: {la.remedyStage}</p>
            {la.compensationAwardInr && <p className="mt-1 font-semibold text-slate-800">Award: ₹{la.compensationAwardInr.toLocaleString('en-IN')}</p>}
            {la.advocateVerifiedDue && <p className="mt-1 text-[11px] font-bold text-amber-900">Advocate-Verified Deadline: {la.advocateVerifiedDue}</p>}
          </article>
        ))}
      </div>

      {/* Step 11: Collective Farmer Legal Matters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Users className="h-4 w-4 text-teal-700" />
          {lang === 'ta' ? 'கூட்டு விவசாயிகள் சட்ட வழக்குகள் (தனிப்பட்ட ரகசியம் பாதுகாக்கப்படும்)' : 'Collective Farmer Legal Matters (Voluntary Participation)'}
        </h3>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          {collectiveMatters.map((m) => (
            <div key={m.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex justify-between gap-2">
                <span className="font-bold text-slate-900">{lang === 'ta' ? m.titleTa : m.titleEn}</span>
                <span className="shrink-0 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-800">{m.participantCount} Farmers</span>
              </div>
              <p className="mt-1 text-slate-600">{m.district} · Villages: {m.affectedVillages}</p>
              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">Separate individual confidentiality maintained</span>
                <button
                  type="button"
                  disabled={m.joinedByUser}
                  onClick={() => joinCollectiveMatter(m.id)}
                  className={`rounded-lg px-3 py-1 text-[11px] font-bold ${
                    m.joinedByUser ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-900 text-white cursor-pointer'
                  }`}
                >
                  {m.joinedByUser ? 'Participating' : 'Join Voluntarily'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function KnowYourRightsPanel() {
  const { lang } = useAppStore();
  const { referrals, createReferral } = useLegalStore();

  const [authLevel, setAuthLevel] = useState<'NALSA' | 'TNSLSA' | 'DLSA' | 'TLSC'>('DLSA');
  const [dist, setDist] = useState('Dharmapuri');
  const [basis, setBasis] = useState('Small / marginal farmer under Sec 12 LSA Act');
  const [aiQuery, setAiQuery] = useState('Explain RTI checklist for land acquisition award copy');
  const [aiOut, setAiOut] = useState<LegalAiResult>(() => runLegalAiAssist('Explain RTI checklist for land acquisition award copy'));

  return (
    <div className="space-y-4">
      {/* Step 12: Free Statutory Legal Aid (NALSA 15100) */}
      <section className="rounded-2xl border border-rose-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <PhoneCall className="h-4 w-4 text-rose-900" />
            {lang === 'ta' ? 'இலவச சட்ட உதவி (NALSA 15100 / TNSLSA / DLSA / TLSC)' : 'Statutory Free Legal Aid Referrals (NALSA Helpline: 15100)'}
          </h2>
          <span className="rounded-full bg-rose-950 px-3 py-1 text-xs font-bold text-amber-200">Toll-Free: 15100</span>
        </div>
        <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-2.5">
          {lang === 'ta'
            ? 'குறிப்பு: உழவர் உறவு அரசு சட்ட உதவி ஆணையம் அல்ல. இலவச சட்ட உதவிக்கு NALSA 15100 அல்லது மாவட்ட சட்டப் பணிகள் ஆணையத்தை (DLSA) நேரடியாகத் தொடர்பு கொள்ளவும்.'
            : 'Disclaimer: Uzhavar Uravu is NOT an authorised government legal aid institution. Referrals guide farmers to NALSA (15100), TNSLSA, DLSA, and TLSC.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
          <select value={authLevel} onChange={(e) => setAuthLevel(e.target.value as typeof authLevel)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            <option value="NALSA">NALSA (National)</option>
            <option value="TNSLSA">TNSLSA (Tamil Nadu State)</option>
            <option value="DLSA">DLSA (District)</option>
            <option value="TLSC">TLSC (Taluk)</option>
          </select>
          <select value={dist} onChange={(e) => setDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            {TN_38_DISTRICTS.map((d) => (
              <option key={d.id} value={d.nameEn}>{d.nameTa} · {d.nameEn}</option>
            ))}
          </select>
          <input value={basis} onChange={(e) => setBasis(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <button
            type="button"
            onClick={() => createReferral(authLevel, dist, basis)}
            className="rounded-xl bg-rose-900 px-3 py-2 font-bold text-white cursor-pointer"
          >
            Generate Referral Note
          </button>
        </div>

        {referrals.length > 0 && (
          <div className="space-y-1.5 text-xs">
            {referrals.map((r) => (
              <div key={r.id} className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-900">
                <strong>{r.id}</strong> · {r.authorityLevel} ({r.district}) · Helpline <strong>{r.helpline}</strong> · {r.eligibilityBasis}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Step 13: Legal Knowledge Centre */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-900">
          {lang === 'ta' ? 'சட்ட அறிவு மையம் (அதிகாரப்பூர்வ ஆதாரங்களுடன்)' : 'Bilingual Legal Knowledge Centre (Source-Verified)'}
        </h3>
        <div className="mt-3 space-y-2.5">
          {LEGAL_KNOWLEDGE_ARTICLES.map((art) => (
            <article key={art.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex justify-between gap-2 text-[10px] text-slate-500">
                <span className="font-bold text-rose-900">{art.id} · {art.version}</span>
                <span>Published: {art.publishedDate} · Verified: {art.verifiedDate}</span>
              </div>
              <h4 className="mt-1 text-sm font-bold text-slate-900">{lang === 'ta' ? art.titleTa : art.titleEn}</h4>
              <p className="mt-1 text-slate-700">{lang === 'ta' ? art.summaryTa : art.summaryEn}</p>
              <a href={art.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 font-bold text-rose-900 hover:underline">
                Authoritative Source <ExternalLink className="h-3 w-3" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Step 14: Retrieval-Grounded Legal AI Assistant */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Bot className="h-4 w-4 text-rose-900" />
            {lang === 'ta' ? 'ஆதாரபூர்வ சட்ட AI உதவியாளர் (வழக்கறிஞர் ஆய்வு அவசியம்)' : 'Retrieval-Grounded Legal AI Assistant (Advocate Review Required)'}
          </h3>
          <span className="text-[10px] font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded-full">No Auto-Filing · No Fabricated Judgments</span>
        </div>
        <div className="flex gap-2 text-xs">
          <input value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <button type="button" onClick={() => setAiOut(runLegalAiAssist(aiQuery))} className="rounded-xl bg-rose-900 px-4 py-2 font-bold text-white cursor-pointer">
            Ask Legal AI
          </button>
        </div>
        <div className={`rounded-xl border p-3 text-xs ${aiOut.refused ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-emerald-200 bg-emerald-50/60 text-slate-800'}`}>
          <p className="font-bold flex items-center gap-1.5">
            {aiOut.refused ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4 text-emerald-700" />}
            {aiOut.refused ? 'Guardrail Refusal' : 'Grounded Guidance (Requires Advocate Verification)'}
          </p>
          <p className="mt-1">{lang === 'ta' ? aiOut.answerTa : aiOut.answerEn}</p>
        </div>
      </section>
    </div>
  );
}

export function MyLegalCasesPanel() {
  const { lang, role } = useAppStore();
  const { requests, contributors, verifyContributor, clearConflictAndAssign, verifyDeadlineAndClose } = useLegalStore();
  const [statusMsg, setStatusMsg] = useState('');

  const verifiedAdvocates = contributors.filter((c) => c.canPractiseAsAdvocate);
  const canViewAggregate = role === 'MLA' || role === 'BLOCK_MOD';

  return (
    <div className="space-y-4">
      {/* Private Matter Workspace */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <FolderLock className="h-4 w-4 text-rose-900" />
            {lang === 'ta' ? 'என் ரகசிய சட்ட வழக்குப் பணியிடம்' : 'My Confidential Legal Case Workspace'}
          </h2>
          <span className="text-[11px] font-semibold text-emerald-800">Hidden from general admins & public</span>
        </div>

        {statusMsg && (
          <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-900 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {statusMsg}
          </p>
        )}

        <div className="space-y-3">
          {requests.map((r) => (
            <article key={r.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-rose-900">{r.caseCode} · {r.categoryCode}</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">{r.status}</span>
              </div>
              <p className="font-semibold text-slate-900">{r.farmerName} ({r.village}, {r.district})</p>
              <p className="text-slate-700">{r.description}</p>
              <p className="text-[11px] text-slate-500">
                Conflict Check: <strong>{r.conflictCheckPassed ? 'Cleared' : 'Pending'}</strong> · Docs: {r.documents.length} · Verified Deadline: {r.verifiedDeadline ?? 'Pending Advocate Verification'}
              </p>

              {/* Conflict-of-Interest & Advocate Assignment */}
              <div className="flex flex-wrap gap-2 pt-1">
                {!r.conflictCheckPassed && verifiedAdvocates.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const res = clearConflictAndAssign(r.id, verifiedAdvocates[0].id);
                      setStatusMsg(res.ok ? `Conflict cleared & assigned to ${verifiedAdvocates[0].fullName}` : res.error || '');
                    }}
                    className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                  >
                    Clear Conflict & Assign Verified Advocate
                  </button>
                )}
                {role === 'ADVOCATE_VERIFIED' && r.status !== 'RESOLVED' && (
                  <button
                    type="button"
                    onClick={() => {
                      verifyDeadlineAndClose(r.id, '2027-03-15', 'Statutory representation filed & relief outcome recorded');
                      setStatusMsg(`Deadline verified & case ${r.caseCode} resolved.`);
                    }}
                    className="rounded-lg bg-rose-900 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                  >
                    Verify Deadline & Record Outcome
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bar Council Verification Queue (Moderator/Admin) */}
      {canViewAggregate && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Bar Council Credential Verification Queue</h3>
          <div className="space-y-2 text-xs">
            {contributors.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                <div>
                  <p className="font-bold text-slate-900">{c.fullName} ({c.contributorType})</p>
                  <p className="text-[11px] text-slate-500">
                    Status: {c.verificationStatus} · Advocate Entitlement: {c.canPractiseAsAdvocate ? 'YES' : 'NO (Restricted)'}
                  </p>
                </div>
                {c.verificationStatus === 'PENDING' && (
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => verifyContributor(c.id, 'VERIFIED')} className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">Verify</button>
                    <button type="button" onClick={() => verifyContributor(c.id, 'REJECTED')} className="rounded-lg bg-rose-900 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Step 15 & Step 18: Authorised Aggregate Metrics Only (Confidentiality Preserved) */}
      {canViewAggregate && (
        <section className="rounded-2xl border border-rose-200 bg-white p-4">
          <h3 className="text-sm font-bold text-slate-900">Authorised Aggregate Legal Metrics (Confidentiality Preserved)</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">{STEP18_SYNTHETIC_BASELINE.label}</p>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            {[
              ['Legal Requests (Demo+Live)', STEP18_SYNTHETIC_BASELINE.legalRequests + requests.length - 1],
              ['Land Acquisition Cases', STEP18_SYNTHETIC_BASELINE.landAcquisitionCases],
              ['Compensation Matters', STEP18_SYNTHETIC_BASELINE.compensationMatters],
              ['Collective Matters', STEP18_SYNTHETIC_BASELINE.collectiveMatters],
              ['Legal Volunteers', STEP18_SYNTHETIC_BASELINE.legalVolunteers],
              ['Advocate Verifications', STEP18_SYNTHETIC_BASELINE.advocateVerifications],
              ['Legal Aid Referrals', STEP18_SYNTHETIC_BASELINE.legalAidReferrals],
              ['Resolved Matters', STEP18_SYNTHETIC_BASELINE.resolvedMatters],
            ].map(([label, count]) => (
              <div key={String(label)} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] text-slate-500 font-semibold">{label}</p>
                <p className="mt-1 text-lg font-bold text-rose-950">{count}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
