import { useState, type FormEvent } from 'react';
import { Award, CheckCircle2, HelpCircle, MessageSquarePlus, Sprout, Truck } from 'lucide-react';
import { SECTION22_DEMO_COUNTS, TN_DUAL_GEO_DISTRICTS } from '../../data/exchangeMaster';
import { useAppStore } from '../../store/useAppStore';
import { useExchangeStore } from '../../store/useExchangeStore';

export function SharedTransportTab() {
  const { lang } = useAppStore();
  const { vehicles, addVehicle, joinTransport } = useExchangeStore();

  const [prov, setProv] = useState('');
  const [vType, setVType] = useState('Mini Tempo 3T');
  const [orig, setOrig] = useState('Dharmapuri');
  const [dest, setDest] = useState('Hosur Mandi');
  const [cap, setCap] = useState(2500);
  const [rate, setRate] = useState(2);
  const [depDate, setDepDate] = useState('2026-12-20');
  const [joinKg, setJoinKg] = useState(500);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const submitVehicle = (e: FormEvent) => {
    e.preventDefault();
    if (!prov.trim() || !dest.trim()) return;
    addVehicle({
      providerName: prov.trim(),
      vehicleType: vType,
      originDistrict: orig,
      destinationMarket: dest.trim(),
      totalCapacityKg: cap,
      estCostPerKgInr: rate,
      departureDate: depDate,
      verified: false,
    });
    setProv('');
    setMsg(lang === 'ta' ? 'பகிர்வு வாகனத் திறன் பதிவு செய்யப்பட்டது.' : 'Vehicle spare capacity published.');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={submitVehicle} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Truck className="h-4 w-4 text-rose-900" />
          {lang === 'ta' ? 'பகிர்வு வாகனத் திறன் வெளியீடு' : 'Publish Vehicle Spare Capacity (Shared Transport)'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
          <input required value={prov} onChange={(e) => setProv(e.target.value)} placeholder="Vehicle Owner / Provider *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input value={vType} onChange={(e) => setVType(e.target.value)} placeholder="Vehicle Type" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <select value={orig} onChange={(e) => setOrig(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            {TN_DUAL_GEO_DISTRICTS.map((d) => <option key={d.lgd} value={d.nameEn}>{d.nameEn}</option>)}
          </select>
          <input required value={dest} onChange={(e) => setDest(e.target.value)} placeholder="Destination Market *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input type="number" min={100} value={cap} onChange={(e) => setCap(Number(e.target.value))} placeholder="Capacity (kg)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input type="number" step="0.5" min={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} placeholder="Est ₹/kg" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <input type="date" value={depDate} onChange={(e) => setDepDate(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <button type="submit" className="rounded-xl bg-rose-900 px-3 py-2 font-bold text-white cursor-pointer">Publish Route</button>
        </div>
        {msg && <p className="text-xs font-semibold text-emerald-800">{msg}</p>}
        {err && <p className="text-xs font-bold text-rose-800">{err}</p>}
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {vehicles.map((v) => (
          <article key={v.id} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold">
              <span className="text-slate-900 text-sm">{v.originDistrict} → {v.destinationMarket}</span>
              <span className="text-teal-800">{v.availableCapacityKg}/{v.totalCapacityKg} kg Free</span>
            </div>
            <p className="text-slate-600">{v.providerName} · {v.vehicleType} · Est ₹{v.estCostPerKgInr}/kg · Dep: {v.departureDate}</p>
            <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-rose-900"
                style={{ width: `${Math.round(((v.totalCapacityKg - v.availableCapacityKg) / v.totalCapacityKg) * 100)}%` }}
              />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <input type="number" min={50} value={joinKg} onChange={(e) => setJoinKg(Number(e.target.value))} className="w-24 rounded-lg border border-slate-300 px-2 py-1" />
              <button
                type="button"
                onClick={() => {
                  const res = joinTransport(v.id, 'Farmer Member', 'Tomato', joinKg);
                  if (res.ok) {
                    setErr('');
                    setMsg(`Joined shared route (${joinKg} kg · Est share ₹${Math.round(joinKg * v.estCostPerKgInr)}).`);
                  } else {
                    setErr(res.error || '');
                  }
                }}
                className="rounded-lg bg-teal-700 px-3 py-1 font-bold text-white cursor-pointer"
              >
                Join Shared Route (Est ₹{Math.round(joinKg * v.estCostPerKgInr)})
              </button>
            </div>
            {v.sharedRiders.length > 0 && (
              <div className="pt-1 border-t border-slate-100 text-[11px] text-slate-600">
                Shared Farmers ({v.sharedRiders.length}): {v.sharedRiders.map((r) => `${r.farmerName} (${r.weightKg}kg)`).join(', ')}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function AskExpertTab() {
  const { lang } = useAppStore();
  const { queries, askQuestion, replyQuery } = useExchangeStore();

  const [fName, setFName] = useState('');
  const [dist, setDist] = useState('Dharmapuri');
  const [crop, setCrop] = useState('Tomato');
  const [question, setQuestion] = useState('');
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const submitQ = (e: FormEvent) => {
    e.preventDefault();
    if (!fName.trim() || !question.trim()) return;
    askQuestion(fName.trim(), dist, crop, question.trim());
    setFName('');
    setQuestion('');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={submitQ} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5 text-xs">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-rose-900" />
          {lang === 'ta' ? 'வேளாண் நிபுணரிடம் கேள்வி கேளுங்கள்' : 'Ask an Agricultural Expert'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input required value={fName} onChange={(e) => setFName(e.target.value)} placeholder="Farmer Name *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          <select value={dist} onChange={(e) => setDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
            {TN_DUAL_GEO_DISTRICTS.map((d) => <option key={d.lgd} value={d.nameEn}>{d.nameEn}</option>)}
          </select>
          <input value={crop} onChange={(e) => setCrop(e.target.value)} placeholder="Crop" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        </div>
        <textarea required rows={2} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Describe crop, soil, pest or irrigation question in Tamil or English *" className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        <button type="submit" className="rounded-xl bg-rose-900 px-4 py-2 font-bold text-white cursor-pointer">Submit Question</button>
      </form>

      <div className="space-y-3">
        {queries.map((q) => (
          <article key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs space-y-2.5">
            <div className="flex justify-between font-bold">
              <span className="text-rose-900">{q.cropName} · {q.district}</span>
              <span className="text-slate-500">By {q.farmerName}</span>
            </div>
            <p className="text-sm font-bold text-slate-900">{q.question}</p>

            <div className="space-y-1.5">
              {q.responses.map((r) => (
                <div key={r.id} className={`rounded-xl p-2.5 border ${r.isFollowup ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50/70 border-emerald-200'}`}>
                  <p className="font-bold text-slate-900">
                    {r.authorName} {r.isFollowup ? '(Farmer Follow-up)' : '(Expert Response)'}
                  </p>
                  <p className="mt-0.5 text-slate-700">{r.body}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <input
                value={replyText[q.id] || ''}
                onChange={(e) => setReplyText((prev) => ({ ...prev, [q.id]: e.target.value }))}
                placeholder="Write expert response or farmer follow-up..."
                className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5"
              />
              <button
                type="button"
                onClick={() => {
                  if (!replyText[q.id]?.trim()) return;
                  replyQuery(q.id, 'Agri Expert', replyText[q.id].trim(), false);
                  setReplyText((prev) => ({ ...prev, [q.id]: '' }));
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 font-bold text-white cursor-pointer"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" /> Expert Reply
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!replyText[q.id]?.trim()) return;
                  replyQuery(q.id, q.farmerName, replyText[q.id].trim(), true);
                  setReplyText((prev) => ({ ...prev, [q.id]: '' }));
                }}
                className="rounded-lg bg-slate-800 px-3 py-1.5 font-bold text-white cursor-pointer"
              >
                Follow-up
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ExpertsNurseriesTab() {
  const { role } = useAppStore();
  const { experts, seedsNurseries, registerExpert, verifyExpertProfessional, addSeedNursery } = useExchangeStore();

  const [eName, setEName] = useState('');
  const [eDist, setEDist] = useState('Dharmapuri');
  const [eSpecs, setESpecs] = useState('Horticulture, Soil Science');
  const [eMode, setEMode] = useState<'FREE' | 'PAID' | 'HYBRID'>('FREE');

  const [sProv, setSProv] = useState('');
  const [sCrop, setSCrop] = useState('');
  const [sMode, setSMode] = useState<'FREE' | 'PAID'>('FREE');
  const [sLic, setSLic] = useState('');

  const canVerify = role === 'BLOCK_MOD' || role === 'MLA';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Expert Directory */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 text-xs">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Award className="h-4 w-4 text-rose-900" /> Agricultural Expert Directory (Separate Verification)
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!eName.trim()) return;
              registerExpert({
                fullName: eName.trim(),
                district: eDist,
                specialisations: eSpecs.split(',').map((x) => x.trim()).filter(Boolean),
                serviceMode: eMode,
              });
              setEName('');
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2"
          >
            <input required value={eName} onChange={(e) => setEName(e.target.value)} placeholder="Expert Name *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5" />
            <input value={eSpecs} onChange={(e) => setESpecs(e.target.value)} placeholder="Specialisations (comma separated)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5" />
            <select value={eDist} onChange={(e) => setEDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2 py-1.5">
              {TN_DUAL_GEO_DISTRICTS.map((d) => <option key={d.lgd} value={d.nameEn}>{d.nameEn}</option>)}
            </select>
            <select value={eMode} onChange={(e) => setEMode(e.target.value as 'FREE' | 'PAID' | 'HYBRID')} className="rounded-xl border border-slate-300 bg-slate-50 px-2 py-1.5">
              <option value="FREE">FREE Service</option>
              <option value="PAID">PAID Consultation</option>
              <option value="HYBRID">HYBRID</option>
            </select>
            <button type="submit" className="sm:col-span-2 rounded-xl bg-rose-900 py-1.5 font-bold text-white cursor-pointer">Register Expert Profile</button>
          </form>

          <div className="space-y-2">
            {experts.map((exp) => (
              <div key={exp.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex justify-between gap-2 font-bold text-slate-900">
                  <span>{exp.fullName}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${exp.serviceMode === 'FREE' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>{exp.serviceMode}</span>
                </div>
                <p className="text-slate-600 mt-0.5">{exp.district} · {exp.specialisations.join(' · ')}</p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <span>
                    Community: <strong>{exp.communityVerified ? 'Verified' : 'No'}</strong> · Professional Credential:{' '}
                    <strong className={exp.professionalVerified ? 'text-emerald-800' : 'text-amber-900'}>
                      {exp.professionalVerified ? 'Verified' : 'Pending'}
                    </strong>
                  </span>
                  {canVerify && !exp.professionalVerified && (
                    <button type="button" onClick={() => verifyExpertProfessional(exp.id)} className="rounded-lg bg-emerald-700 px-2 py-0.5 font-bold text-white cursor-pointer">
                      Verify Credential
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seed & Nursery Network */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 text-xs">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Sprout className="h-4 w-4 text-emerald-700" /> Seed & Nursery Network (Free vs Paid)
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!sProv.trim() || !sCrop.trim()) return;
              addSeedNursery({
                providerName: sProv.trim(),
                itemType: 'NURSERY',
                cropOrPlant: sCrop.trim(),
                district: 'Dharmapuri',
                serviceMode: sMode,
                licenceRef: sLic.trim() || undefined,
              });
              setSProv('');
              setSCrop('');
              setSLic('');
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2"
          >
            <input required value={sProv} onChange={(e) => setSProv(e.target.value)} placeholder="Seed / Nursery Provider *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5" />
            <input required value={sCrop} onChange={(e) => setSCrop(e.target.value)} placeholder="Seed / Sapling Variety *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5" />
            <select value={sMode} onChange={(e) => setSMode(e.target.value as 'FREE' | 'PAID')} className="rounded-xl border border-slate-300 bg-slate-50 px-2 py-1.5">
              <option value="FREE">FREE Seed Exchange</option>
              <option value="PAID">PAID Nursery</option>
            </select>
            <input value={sLic} onChange={(e) => setSLic(e.target.value)} placeholder="Licence Ref (Optional)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5" />
            <button type="submit" className="sm:col-span-2 rounded-xl bg-emerald-700 py-1.5 font-bold text-white cursor-pointer">Publish Seed / Nursery</button>
          </form>

          <div className="space-y-2">
            {seedsNurseries.map((sn) => (
              <div key={sn.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-slate-900">{sn.cropOrPlant}</p>
                  <p className="text-slate-600">{sn.providerName} · {sn.district} {sn.licenceRef ? `· Lic: ${sn.licenceRef}` : ''}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${sn.serviceMode === 'FREE' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>
                  {sn.serviceMode}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function MyPostsAndAnalyticsTab() {
  const { role } = useAppStore();
  const { posts } = useExchangeStore();
  const myPosts = posts.filter((p) => p.isMine || p.saved);
  const canViewAdmin = role === 'MLA' || role === 'BLOCK_MOD';

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
        <h2 className="text-sm font-bold text-slate-900">My Posts & Saved Exchange Items ({myPosts.length})</h2>
        {myPosts.length === 0 ? (
          <p className="mt-2 text-slate-500">Create a voice post or save a feed post to see it here.</p>
        ) : (
          <div className="mt-2.5 space-y-2">
            {myPosts.map((p) => (
              <div key={p.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-900">{p.title}</p>
                  <p className="text-slate-600">{p.postType} · {p.villageApprox}, {p.district}</p>
                </div>
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              </div>
            ))}
          </div>
        )}
      </section>

      {canViewAdmin && (
        <section className="rounded-2xl border border-rose-200 bg-white p-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900">Exchange Aggregate Analytics (Section 22 DEMO Baseline — Zero Private Farmer Data)</h3>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              ['Produce Posts (DEMO)', SECTION22_DEMO_COUNTS.producePosts],
              ['Buyer Requirements', SECTION22_DEMO_COUNTS.buyerRequirements],
              ['Shared Transport', SECTION22_DEMO_COUNTS.sharedTransportListings],
              ['Vehicle Providers', SECTION22_DEMO_COUNTS.vehicleProviders],
              ['Agri Experts', SECTION22_DEMO_COUNTS.agriExperts],
              ['Seed & Nurseries', SECTION22_DEMO_COUNTS.seedNurseryProviders],
              ['Agri Questions', SECTION22_DEMO_COUNTS.agriQuestions],
              ['Expert Responses', SECTION22_DEMO_COUNTS.expertResponses],
            ].map(([label, val]) => (
              <div key={String(label)} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] font-semibold text-slate-500">{label}</p>
                <p className="mt-1 text-lg font-bold text-rose-950">{val}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
