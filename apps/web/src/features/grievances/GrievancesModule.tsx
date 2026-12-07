import { useState } from 'react';
import { Calculator, ThumbsUp } from 'lucide-react';
import { PILOT_GRIEVANCES } from '../../data/pilotData';
import { calculateCropLossEstimate } from '../../lib/lossCalculator';
import { useAppStore } from '../../store/useAppStore';

export function GrievancesModule() {
  const { lang, district } = useAppStore();
  const [endorsed, setEndorsed] = useState<string[]>([]);
  const [acres, setAcres] = useState(2.5);
  const [damagePct, setDamagePct] = useState(50);
  const [costPerAcre, setCostPerAcre] = useState(50000);

  const items = PILOT_GRIEVANCES.filter((g) => district === 'ALL' || g.district === district);
  const estimate = calculateCropLossEstimate({
    acres,
    damagePercent: damagePct,
    inputCostPerAcreInr: costPerAcre,
  });

  const toggleEndorse = (id: string) => {
    setEndorsed((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4">
      {/* Collective Grievances */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-bold text-slate-900">
          {lang === 'ta'
            ? 'விவசாயிகள் உரிமை & கூட்டு குறைதீர்ப்பு'
            : 'Farmer Rights & Collective Grievance Pipeline'}
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          {lang === 'ta'
            ? 'அனைத்து நிலை மாற்றங்களும் மாற்ற முடியாத காலவரிசை (Append-Only Timeline) ஆக பதிவு செய்யப்படும்.'
            : 'Every status change is recorded as an append-only timeline event with petition PDF and official reference tracking.'}
        </p>

        <div className="mt-3 space-y-2.5">
          {items.map((g) => {
            const isEndorsed = endorsed.includes(g.id);
            return (
              <div key={g.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-rose-900">{g.caseNo}</span>
                    <span className="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                      {lang === 'ta' ? g.categoryTa : g.categoryEn}
                    </span>
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                    {g.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm font-bold text-slate-900">
                  {lang === 'ta' ? g.titleTa : g.titleEn}
                </p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    {g.blockEn} · {lang === 'ta' ? 'புதுப்பிப்பு' : 'Updated'}: {g.updatedAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleEndorse(g.id)}
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold cursor-pointer ${
                      isEndorsed
                        ? 'bg-emerald-700 text-white'
                        : 'border border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100'
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    {g.endorsements + (isEndorsed ? 1 : 0)} {lang === 'ta' ? 'ஆதரவு' : 'Endorse'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Rule-Based Crop Loss Estimator */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
          <Calculator className="h-4 w-4" />
          {lang === 'ta' ? 'பயிர் சேத மதிப்பீட்டுக் கருவி (விதிமுறைக் கணக்கீடு)' : 'Agricultural Loss Assessment Estimator'}
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block">
            <span className="text-[11px] font-bold text-slate-700">
              {lang === 'ta' ? 'பாதிக்கப்பட்ட பரப்பு (ஏக்கர்)' : 'Affected Area (Acres)'}
            </span>
            <input
              type="number"
              min={0}
              step={0.5}
              value={acres}
              onChange={(e) => setAcres(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold text-slate-700">
              {lang === 'ta' ? 'சேத சதவீதம் (%)' : 'Estimated Damage (%)'}
            </span>
            <input
              type="number"
              min={0}
              max={100}
              value={damagePct}
              onChange={(e) => setDamagePct(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold text-slate-700">
              {lang === 'ta' ? 'ஏக்கர் சாகுபடி செலவு (₹)' : 'Input Cost / Acre (₹)'}
            </span>
            <input
              type="number"
              min={0}
              step={5000}
              value={costPerAcre}
              onChange={(e) => setCostPerAcre(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900"
            />
          </label>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-[11px] text-slate-500">{lang === 'ta' ? 'மொத்த சாகுபடி செலவு' : 'Total Input Cost'}</p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              ₹{estimate.totalInvestmentInr.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
            <p className="text-[11px] text-rose-800">{lang === 'ta' ? 'மதிப்பிடப்பட்ட இழப்பு' : 'Farmer-Estimated Loss'}</p>
            <p className="mt-1 text-lg font-bold text-rose-950">
              ₹{estimate.estimatedLossInr.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3">
            <p className="text-[11px] text-amber-900">
              {lang === 'ta' ? 'குறியீட்டு நிவாரண வரம்பு (≥33%)' : 'Indicative Relief Band (≥33%)'}
            </p>
            <p className="mt-1 text-lg font-bold text-amber-900">
              ₹{estimate.indicativeReliefBandInr.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[11px] font-semibold text-amber-900">
          ⚠ {lang === 'ta' ? estimate.disclaimerTa : estimate.disclaimerEn}
        </p>
      </section>
    </div>
  );
}
