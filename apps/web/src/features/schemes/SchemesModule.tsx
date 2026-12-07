import { useState } from 'react';
import { CheckCircle2, ExternalLink, Info, XCircle } from 'lucide-react';
import { VERIFIED_SCHEMES } from '../../data/pilotData';
import { evaluateSchemeEligibility } from '../../lib/eligibility';
import { useAppStore } from '../../store/useAppStore';
import type { FarmerCategory, LandBand, WaterSource } from '../../types/domain';

export function SchemesModule() {
  const { lang } = useAppStore();
  const [farmerCategory, setFarmerCategory] = useState<FarmerCategory>('small');
  const [landBand, setLandBand] = useState<LandBand>('under_2.5');
  const [waterSource, setWaterSource] = useState<WaterSource>('borewell');
  const [hasLivestock, setHasLivestock] = useState<boolean>(true);

  const results = evaluateSchemeEligibility(VERIFIED_SCHEMES, {
    farmerCategory,
    landBand,
    waterSource,
    hasLivestock,
  });

  return (
    <div className="space-y-4">
      {/* Deterministic Rules Engine Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {lang === 'ta'
                ? 'அரசுத் திட்டங்கள் & விதிமுறைத் தகுதி சரிபார்ப்பு'
                : 'Verified Schemes & Deterministic Eligibility Engine'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {lang === 'ta'
                ? 'தகுதி மதிப்பீடு 100% விதிமுறை இயந்திரத்தால் கணக்கிடப்படும் (AI யூகம் அல்ல). அனைத்து திட்டங்களும் இருநிலை சரிபார்ப்பு கொண்டவை.'
                : 'Eligibility is computed 100% by deterministic rules (never LLM-guessed). Every scheme carries source URL and verifier audit.'}
            </p>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-900 border border-amber-300">
            {lang === 'ta' ? 'தகவல் வழிகாட்டி மட்டுமே' : 'Informational Only · Not Approval'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="block">
            <span className="text-[11px] font-bold text-slate-700">
              {lang === 'ta' ? 'விவசாயி வகை' : 'Farmer Category'}
            </span>
            <select
              value={farmerCategory}
              onChange={(e) => setFarmerCategory(e.target.value as FarmerCategory)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs text-slate-900"
            >
              <option value="marginal">{lang === 'ta' ? 'குறு விவசாயி' : 'Marginal Farmer'}</option>
              <option value="small">{lang === 'ta' ? 'சிறு விவசாயி' : 'Small Farmer'}</option>
              <option value="medium">{lang === 'ta' ? 'நடுத்தர விவசாயி' : 'Medium Farmer'}</option>
              <option value="tenant">{lang === 'ta' ? 'குத்தகை விவசாயி' : 'Tenant / Sharecropper'}</option>
              <option value="shg">{lang === 'ta' ? 'மகளிர் சுயஉதவிக் குழு' : 'Women SHG Farmer'}</option>
              <option value="livestock">{lang === 'ta' ? 'கால்நடை விவசாயி' : 'Livestock Farmer'}</option>
            </select>
          </label>

          <label className="block">
            <span className="text-[11px] font-bold text-slate-700">
              {lang === 'ta' ? 'நில அளவு' : 'Land Holding Band'}
            </span>
            <select
              value={landBand}
              onChange={(e) => setLandBand(e.target.value as LandBand)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs text-slate-900"
            >
              <option value="landless">{lang === 'ta' ? 'நிலமற்றவர்' : 'Landless'}</option>
              <option value="under_2.5">{lang === 'ta' ? '2.5 ஏக்கருக்குள்' : 'Under 2.5 Acres'}</option>
              <option value="2.5_to_5">{lang === 'ta' ? '2.5 – 5 ஏக்கர்' : '2.5 – 5 Acres'}</option>
              <option value="above_5">{lang === 'ta' ? '5 ஏக்கருக்கு மேல்' : 'Above 5 Acres'}</option>
            </select>
          </label>

          <label className="block">
            <span className="text-[11px] font-bold text-slate-700">
              {lang === 'ta' ? 'நீர் ஆதாரம்' : 'Primary Water Source'}
            </span>
            <select
              value={waterSource}
              onChange={(e) => setWaterSource(e.target.value as WaterSource)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs text-slate-900"
            >
              <option value="borewell">{lang === 'ta' ? 'ஆழ்துளை கிணறு' : 'Borewell / Open Well'}</option>
              <option value="canal">{lang === 'ta' ? 'கால்வாய் பாசனம்' : 'Canal Irrigation'}</option>
              <option value="drip">{lang === 'ta' ? 'சொட்டு நீர்' : 'Existing Drip'}</option>
              <option value="rainfed">{lang === 'ta' ? 'மானாவாரி (மழை)' : 'Rainfed Only'}</option>
            </select>
          </label>

          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 mt-5 sm:mt-0 self-end h-[38px]">
            <input
              type="checkbox"
              checked={hasLivestock}
              onChange={(e) => setHasLivestock(e.target.checked)}
              className="accent-rose-900 h-4 w-4"
            />
            <span className="text-xs font-semibold text-slate-800">
              {lang === 'ta' ? 'கால்நடைகள் உள்ளன' : 'Own Livestock'}
            </span>
          </label>
        </div>
      </section>

      {/* Match Results */}
      <div className="space-y-3">
        {results.map(({ scheme, eligible, passedReasonsTa, passedReasonsEn, failedReasonsTa, failedReasonsEn }) => (
          <article key={scheme.id} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold text-rose-900 bg-rose-50 border border-rose-200 rounded-md px-2 py-0.5">
                    {scheme.code}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {lang === 'ta' ? scheme.departmentTa : scheme.departmentEn}
                  </span>
                </div>
                <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">
                  {lang === 'ta' ? scheme.nameTa : scheme.nameEn}
                </h3>
                <p className="mt-1 text-xs text-slate-700">
                  {lang === 'ta' ? scheme.benefitTa : scheme.benefitEn}
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  eligible
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                {eligible ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                {eligible
                  ? lang === 'ta'
                    ? 'தகுதி பொருத்தம்'
                    : 'Rule Match'
                  : lang === 'ta'
                    ? 'பொருந்தவில்லை'
                    : 'Not Matched'}
              </span>
            </div>

            <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs space-y-1">
              {(lang === 'ta' ? passedReasonsTa : passedReasonsEn).map((r) => (
                <p key={r} className="text-emerald-800">
                  ✓ {r}
                </p>
              ))}
              {(lang === 'ta' ? failedReasonsTa : failedReasonsEn).map((r) => (
                <p key={r} className="text-rose-800">
                  ✕ {r}
                </p>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>
                {lang === 'ta' ? 'சரிபார்க்கப்பட்டது' : 'Verified'}: {scheme.verifiedOn} · {scheme.verifiedBy}
              </span>
              <a
                href={scheme.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-rose-900 hover:underline"
              >
                {lang === 'ta' ? 'அதிகாரப்பூர்வ ஆதாரம்' : 'Official Source'} <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 flex items-start gap-2">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <span>
          {lang === 'ta'
            ? 'குறிப்பு: இது அரசு தளம் அல்ல. விண்ணப்பிக்கும் முன் உங்கள் வட்டார வேளாண் அலுவலகத்தில் அதிகாரப்பூர்வ தகுதியை உறுதிப்படுத்தவும்.'
            : 'Disclaimer: Not a government portal and not an approval. Confirm final eligibility at your Block Agriculture Office before applying.'}
        </span>
      </div>
    </div>
  );
}
