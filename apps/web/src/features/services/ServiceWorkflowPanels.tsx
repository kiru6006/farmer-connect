import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, ClipboardList, Flag, ShieldCheck, UserPlus } from 'lucide-react';
import { PROVIDER_TYPES, SERVICE_CATEGORIES, VERIFICATION_BADGES } from '../../data/servicesMaster';
import { useAppStore } from '../../store/useAppStore';
import { useServicesStore } from '../../store/useServicesStore';

export function ServiceRequestFormPanel({
  initialCategory,
  onCreated,
}: {
  initialCategory: string;
  onCreated: () => void;
}) {
  const { lang } = useAppStore();
  const { createRequest } = useServicesStore();

  const [catCode, setCatCode] = useState(initialCategory || 'MACHINERY');
  const catDef = SERVICE_CATEGORIES.find((c) => c.code === catCode) || SERVICE_CATEGORIES[0];
  const [subcat, setSubcat] = useState(catDef.subcategories[0]);
  const [farmerName, setFarmerName] = useState('');
  const [district, setDistrict] = useState('Dharmapuri');
  const [taluk, setTaluk] = useState('Nallampalli');
  const [village, setVillage] = useState('');
  const [desc, setDesc] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);

  // Category-specific conditional fields
  const [acres, setAcres] = useState(5);
  const [operatorReq, setOperatorReq] = useState(true);
  const [animalType, setAnimalType] = useState('Goat');
  const [animalCount, setAnimalCount] = useState(2);
  const [boreDepth, setBoreDepth] = useState('300 ft (est)');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!farmerName.trim() || !village.trim() || !desc.trim()) return;
    const details: Record<string, string | number | boolean> = {};
    if (catCode === 'MACHINERY') {
      details.acres = acres;
      details.operator_included = operatorReq;
    } else if (catCode === 'VETERINARY') {
      details.animal_type = animalType;
      details.animal_count = animalCount;
    } else if (catCode === 'BOREWELL_WATER') {
      details.estimated_depth = boreDepth;
    }
    createRequest({
      farmerName: farmerName.trim(),
      categoryCode: catCode,
      subcategory: subcat,
      description: desc.trim(),
      district,
      taluk,
      village: village.trim(),
      details,
      isEmergency,
    });
    onCreated();
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 text-xs">
      <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
        <ClipboardList className="h-4 w-4 text-rose-900" />
        {lang === 'ta' ? 'புதிய விவசாய சேவை கோரிக்கை' : 'Create Category-Specific Service Request'}
      </h2>

      {catCode === 'BOREWELL_WATER' && (
        <p className="rounded-xl bg-amber-50 border border-amber-300 p-2.5 text-[11px] font-semibold text-amber-900">
          ⚠ Borewell Notice: Groundwater availability or yield cannot be guaranteed. Require the drilling contractor to state the basis of any estimate.
        </p>
      )}
      {catCode === 'VETERINARY' && (
        <p className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-[11px] font-semibold text-rose-950">
          ⚠ Veterinary Safety: For critical livestock emergencies, contact a registered veterinary doctor immediately.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        <input required value={farmerName} onChange={(e) => setFarmerName(e.target.value)} placeholder="Farmer Name *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        <select
          value={catCode}
          onChange={(e) => {
            const next = e.target.value;
            setCatCode(next);
            const found = SERVICE_CATEGORIES.find((c) => c.code === next);
            if (found) setSubcat(found.subcategories[0]);
          }}
          className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2"
        >
          {SERVICE_CATEGORIES.map((c) => (
            <option key={c.code} value={c.code}>{c.letter}. {lang === 'ta' ? c.nameTa : c.nameEn}</option>
          ))}
        </select>
        <select value={subcat} onChange={(e) => setSubcat(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
          {catDef.subcategories.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
          {['Dharmapuri', 'Krishnagiri', 'Salem', 'Erode', 'Coimbatore', 'Thanjavur'].map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <input required value={taluk} onChange={(e) => setTaluk(e.target.value)} placeholder="Revenue Taluk *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        <input required value={village} onChange={(e) => setVillage(e.target.value)} placeholder="Village *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />

        {/* Conditional Category Fields */}
        {catCode === 'MACHINERY' && (
          <>
            <input type="number" min={0.5} step={0.5} value={acres} onChange={(e) => setAcres(Number(e.target.value))} placeholder="Land Area (Acres)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <label className="flex items-center gap-2 px-2"><input type="checkbox" checked={operatorReq} onChange={(e) => setOperatorReq(e.target.checked)} className="accent-rose-900 h-4 w-4" /> Operator Included</label>
          </>
        )}
        {catCode === 'VETERINARY' && (
          <>
            <select value={animalType} onChange={(e) => setAnimalType(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
              {['Cow', 'Buffalo', 'Goat', 'Sheep', 'Poultry', 'Dog/Cat'].map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
            <input type="number" min={1} value={animalCount} onChange={(e) => setAnimalCount(Number(e.target.value))} placeholder="Animal Count" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          </>
        )}
        {catCode === 'BOREWELL_WATER' && (
          <input value={boreDepth} onChange={(e) => setBoreDepth(e.target.value)} placeholder="Estimated Depth (if known)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        )}
      </div>

      <textarea required rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Describe your service requirement, date & timing in Tamil or English *" className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={isEmergency} onChange={(e) => setIsEmergency(e.target.checked)} className="accent-rose-900 h-4 w-4" />
          <span className="font-bold text-rose-900">Mark as Emergency Request</span>
        </label>
        <button type="submit" className="rounded-xl bg-rose-900 px-5 py-2.5 font-bold text-white hover:bg-rose-800 cursor-pointer">
          Submit Service Request
        </button>
      </div>
    </form>
  );
}

export function MyRequestsQuotesPanel() {
  const { role } = useAppStore();
  const { requests, providers, submitQuote, acceptQuote, updateStatus, reportDispute } = useServicesStore();
  const [quoteAmt, setQuoteAmt] = useState<Record<string, number>>({});

  if (requests.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-600">
        No service requests created yet. Use "பேசி சேவை கேளுங்கள்" or "Request Service" to create one and compare provider quotations.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {requests.map((r) => {
        const matchedProv = providers.find((p) => p.categoryCode === r.categoryCode) || providers[0];
        return (
          <article key={r.id} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold text-rose-900">{r.requestCode} · {r.categoryCode} / {r.subcategory}</span>
                {r.isEmergency && <span className="ml-2 rounded-full bg-rose-900 px-2 py-0.5 text-[10px] font-bold text-white">EMERGENCY</span>}
              </div>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">{r.status}</span>
            </div>
            <p className="font-semibold text-slate-900">{r.farmerName} · {r.village}, {r.taluk} Taluk, {r.district}</p>
            <p className="text-slate-700">{r.description}</p>

            {/* Provider Quotation Submission (Simulated Provider Response) */}
            {r.status !== 'COMPLETED' && r.status !== 'CANCELLED' && matchedProv && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                <span className="font-bold text-slate-700">Provider Quote ({matchedProv.name}):</span>
                <input
                  type="number"
                  min={0}
                  value={quoteAmt[r.id] ?? 2200}
                  onChange={(e) => setQuoteAmt((prev) => ({ ...prev, [r.id]: Number(e.target.value) }))}
                  className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1"
                />
                <button
                  type="button"
                  onClick={() =>
                    submitQuote(r.id, {
                      providerId: matchedProv.id,
                      providerName: matchedProv.name,
                      amountInr: quoteAmt[r.id] ?? 2200,
                      pricingBasis: 'All-inclusive estimate',
                      availableDate: '2026-12-20',
                    })
                  }
                  className="rounded-lg bg-slate-900 px-3 py-1 font-bold text-white cursor-pointer"
                >
                  Submit Quotation
                </button>
              </div>
            )}

            {/* Quotations Compare & Confirm Booking */}
            {r.quotes.length > 0 && (
              <div className="space-y-1.5">
                <p className="font-bold text-slate-800">Quotations Received (Request ≠ Booking until Accepted):</p>
                {r.quotes.map((q) => (
                  <div key={q.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5">
                    <span>
                      <strong>{q.providerName}</strong> · ₹{q.amountInr.toLocaleString('en-IN')} ({q.pricingBasis}) · Date: {q.availableDate}
                    </span>
                    {q.status === 'ACCEPTED' ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-800"><CheckCircle2 className="h-3.5 w-3.5" /> Confirmed Booking</span>
                    ) : (
                      <button type="button" onClick={() => acceptQuote(r.id, q.id)} className="rounded-lg bg-emerald-700 px-3 py-1 font-bold text-white cursor-pointer">
                        Accept & Confirm Booking
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Status Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
              <div className="flex flex-wrap gap-1.5">
                {r.status === 'SCHEDULED' && (
                  <button type="button" onClick={() => updateStatus(r.id, 'IN_PROGRESS', role, 'Work started')} className="rounded-lg bg-teal-700 px-2.5 py-1 font-bold text-white cursor-pointer">
                    Mark In Progress
                  </button>
                )}
                {(r.status === 'SCHEDULED' || r.status === 'IN_PROGRESS') && (
                  <button type="button" onClick={() => updateStatus(r.id, 'COMPLETED', role, 'Service completed cleanly')} className="rounded-lg bg-emerald-700 px-2.5 py-1 font-bold text-white cursor-pointer">
                    Mark Completed
                  </button>
                )}
                {r.status !== 'COMPLETED' && r.status !== 'CANCELLED' && (
                  <button type="button" onClick={() => updateStatus(r.id, 'CANCELLED', role, 'Cancelled by farmer')} className="rounded-lg bg-slate-200 px-2.5 py-1 font-bold text-slate-700 cursor-pointer">
                    Cancel
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => reportDispute(r.farmerName, 'Service quality or pricing dispute', r.id)}
                className="inline-flex items-center gap-1 text-amber-800 font-bold hover:underline cursor-pointer"
              >
                <Flag className="h-3 w-3" /> Report Dispute
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ProviderOnboardingPanel() {
  const { registerProvider } = useServicesStore();
  const [name, setName] = useState('');
  const [pType, setPType] = useState<string>(PROVIDER_TYPES[5]);
  const [cat, setCat] = useState('MACHINERY');
  const [subs, setSubs] = useState('Paddy Harvester, Tractor');
  const [dist, setDist] = useState('Dharmapuri');
  const [taluk, setTaluk] = useState('Nallampalli');
  const [village, setVillage] = useState('');
  const [pricing, setPricing] = useState('₹2,000/acre incl. operator');
  const [isFree, setIsFree] = useState(false);
  const [farmVisit, setFarmVisit] = useState(true);
  const [emergency, setEmergency] = useState(false);
  const [done, setDone] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !village.trim()) return;
    const rec = registerProvider({
      name: name.trim(),
      providerType: pType,
      categoryCode: cat,
      subcategories: subs.split(',').map((s) => s.trim()).filter(Boolean),
      district: dist,
      taluk,
      village: village.trim(),
      farmVisit,
      emergencyAvailable: emergency,
      isFreeService: isFree,
      pricingSummary: isFree ? 'FREE Community / Institutional Service' : pricing,
    });
    setDone(`Provider registered (${rec.id}) at BASIC_PROFILE level. Admin verification upgrades badge.`);
    setName('');
    setVillage('');
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 text-xs">
      <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
        <UserPlus className="h-4 w-4 text-rose-900" /> Register as Farmer Service Provider
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name / Business / Institution *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        <select value={pType} onChange={(e) => setPType(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
          {PROVIDER_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
          {SERVICE_CATEGORIES.map((c) => <option key={c.code} value={c.code}>{c.letter}. {c.nameEn}</option>)}
        </select>
        <input value={subs} onChange={(e) => setSubs(e.target.value)} placeholder="Specific services (comma separated)" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        <select value={dist} onChange={(e) => setDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
          {['Dharmapuri', 'Krishnagiri', 'Salem', 'Erode', 'Coimbatore'].map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <input required value={taluk} onChange={(e) => setTaluk(e.target.value)} placeholder="Taluk *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        <input required value={village} onChange={(e) => setVillage(e.target.value)} placeholder="Village *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
        <input value={pricing} onChange={(e) => setPricing(e.target.value)} disabled={isFree} placeholder="Pricing / Rate Summary" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
      </div>
      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-2"><input type="checkbox" checked={isFree} onChange={(e) => setIsFree(e.target.checked)} className="accent-rose-900 h-4 w-4" /> Free Service</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={farmVisit} onChange={(e) => setFarmVisit(e.target.checked)} className="accent-rose-900 h-4 w-4" /> Farm Visit Available</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={emergency} onChange={(e) => setEmergency(e.target.checked)} className="accent-rose-900 h-4 w-4" /> Emergency Available</label>
      </div>
      {done && <p className="text-emerald-800 font-bold">{done}</p>}
      <button type="submit" className="rounded-xl bg-rose-900 px-5 py-2.5 font-bold text-white cursor-pointer">Register Service Provider</button>
    </form>
  );
}

export function ServicesAdminPanel() {
  const { role } = useAppStore();
  const { providers, requests, disputes, verifyProvider, resolveDispute } = useServicesStore();
  const isAdmin = role === 'BLOCK_MOD' || role === 'MLA';

  if (!isAdmin) {
    return (
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        Switch top-right role to Block Moderator or MLA Office to verify providers, resolve disputes & inspect demand intelligence.
      </div>
    );
  }

  return (
    <div className="space-y-4 text-xs">
      <section className="rounded-2xl border border-rose-200 bg-white p-4">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-rose-900" /> Service Demand Intelligence (Actual Recorded Metrics Only)
        </h2>
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            ['Total Providers', providers.length],
            ['Free Govt / NGO Providers', providers.filter((p) => p.isFreeService).length],
            ['Recorded Requests', requests.length],
            ['Completed Bookings', requests.filter((r) => r.status === 'COMPLETED').length],
          ].map(([k, v]) => (
            <div key={String(k)} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-[10px] font-semibold text-slate-500">{k}</p>
              <p className="mt-1 text-lg font-bold text-rose-950">{v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
        <h3 className="text-sm font-bold text-slate-900">Provider Verification (6 Distinct Levels)</h3>
        {providers.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <div>
              <p className="font-bold text-slate-900">{p.name}</p>
              <p className="text-[11px] text-slate-500">{p.categoryCode} · Current: {p.verificationLevel}</p>
            </div>
            <select
              value={p.verificationLevel}
              onChange={(e) => verifyProvider(p.id, e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold"
            >
              {Object.keys(VERIFICATION_BADGES).map((lvl) => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
          </div>
        ))}
      </section>

      {disputes.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
          <h3 className="text-sm font-bold text-slate-900">Reported Disputes ({disputes.length})</h3>
          {disputes.map((d) => (
            <div key={d.id} className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 p-2.5">
              <span>{d.id}: {d.reason} ({d.status})</span>
              {d.status === 'OPEN' && (
                <button type="button" onClick={() => resolveDispute(d.id)} className="rounded-lg bg-amber-800 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer">
                  Resolve
                </button>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
