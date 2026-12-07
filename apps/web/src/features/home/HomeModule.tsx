import { AlertTriangle, CloudRain, FileCheck2, ShieldCheck, TrendingUp } from 'lucide-react';
import { MARKET_PRICES, PILOT_GRIEVANCES, VERIFIED_SCHEMES } from '../../data/pilotData';
import { useAppStore } from '../../store/useAppStore';

export function HomeModule() {
  const { lang, district, setTab } = useAppStore();

  const filteredPrices = MARKET_PRICES.filter((p) => district === 'ALL' || p.district === district);
  const closingSoonSchemes = VERIFIED_SCHEMES.filter((s) => s.daysLeft <= 14);
  const openGrievances = PILOT_GRIEVANCES.filter((g) => district === 'ALL' || g.district === district);

  return (
    <div className="space-y-4">
      {/* Hero Summary Card */}
      <section className="rounded-2xl border border-rose-200 bg-white p-4 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 border border-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              {lang === 'ta' ? 'நம்பகமான விவசாயிகள் வலையமைப்பு' : 'Trust-Verified Farmer Network'}
            </span>
            <h1 className="mt-2 text-lg sm:text-xl font-bold text-slate-900">
              {lang === 'ta' ? 'இன்றைய முக்கிய பண்ணை தகவல்கள்' : 'My Farm Home — Today’s Actionable Brief'}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {lang === 'ta'
                ? 'வானிலை அறிவுறுத்தல், கடைசி தேதி நெருங்கும் அரசுத் திட்டங்கள், சந்தை விலை மற்றும் குறைதீர்ப்பு நிலை.'
                : 'Block weather advisory, schemes closing within 14 days, sourced market prices, and active grievance tracking.'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab('schemes')}
              className="rounded-xl bg-rose-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer"
            >
              {lang === 'ta' ? 'திட்ட தகுதி சரிபார்க்க' : 'Check Scheme Eligibility'}
            </button>
            <button
              type="button"
              onClick={() => setTab('architecture')}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {lang === 'ta' ? 'SDLC & வடிவமைப்பு' : 'View HLD / LLD'}
            </button>
          </div>
        </div>
      </section>

      {/* Actionable Grid (BRD §10.1: max 4-5 actionable cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Block Weather Advisory */}
        <article className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <CloudRain className="h-4 w-4 text-teal-700" />
              {lang === 'ta' ? 'வட்டார வானிலை அறிவுறுத்தல் (DAMU)' : 'Block Weather Advisory (DAMU/TNAU)'}
            </div>
            <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-800">
              08 Dec 2026
            </span>
          </div>
          <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {lang === 'ta'
              ? 'தருமபுரி & கிருஷ்ணகிரி வட்டாரங்களில் அடுத்த 48 மணி நேரத்தில் லேசானது முதல் மிதமான மழைக்கு வாய்ப்பு. அறுவடை செய்த ராகி மற்றும் நிலக்கடலையை பாதுகாப்பாக சேமிக்கவும்.'
              : 'Light to moderate rainfall forecast over Dharmapuri & Krishnagiri blocks in the next 48 hours. Protect harvested ragi and groundnut lots from moisture.'}
          </p>
          <p className="mt-2 text-[11px] text-slate-500">
            {lang === 'ta'
              ? 'ஆதாரம்: TNAU DAMU மாதிரி அறிக்கை · இரசாயன மருந்து அளவு பரிந்துரைக்கப்படவில்லை'
              : 'Source: TNAU DAMU Demo Bulletin · Advisory only, no pesticide dosage generated'}
          </p>
        </article>

        {/* 2. Schemes Closing in 14 Days */}
        <article className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
              <FileCheck2 className="h-4 w-4" />
              {lang === 'ta' ? '14 நாட்களில் முடியும் திட்டங்கள்' : 'Verified Schemes Closing Within 14 Days'}
            </div>
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
              {closingSoonSchemes.length} {lang === 'ta' ? 'திட்டங்கள்' : 'Active'}
            </span>
          </div>
          <ul className="mt-2.5 space-y-2">
            {closingSoonSchemes.map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-900">
                    {lang === 'ta' ? s.nameTa : s.nameEn}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {lang === 'ta' ? `கடைசி தேதி: ${s.deadline}` : `Deadline: ${s.deadline}`}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-rose-900 px-2 py-1 text-[10px] font-bold text-white">
                  {s.daysLeft}d
                </span>
              </li>
            ))}
          </ul>
        </article>

        {/* 3. Read-Only Market Prices with Source & Date */}
        <article className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <TrendingUp className="h-4 w-4 text-emerald-700" />
              {lang === 'ta' ? 'சந்தை விலை (AGMARKNET)' : 'Market Prices (Read-Only Reference)'}
            </div>
            <span className="text-[10px] font-semibold text-slate-500">
              {lang === 'ta' ? 'விலை உத்தரவாதம் அல்ல' : 'Reference Only'}
            </span>
          </div>
          <div className="mt-2.5 space-y-2">
            {filteredPrices.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    {lang === 'ta' ? p.commodityTa : p.commodityEn}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {lang === 'ta' ? p.marketTa : p.marketEn} · {p.arrivalDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-emerald-800">₹{p.modalInr.toLocaleString('en-IN')}</p>
                  <p className="text-[10px] text-slate-500">{p.unit}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 4. Open Collective Grievances */}
        <article className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <AlertTriangle className="h-4 w-4 text-amber-700" />
              {lang === 'ta' ? 'செயலில் உள்ள விவசாயிகள் கோரிக்கைகள்' : 'Open Collective Grievances'}
            </div>
            <button
              type="button"
              onClick={() => setTab('grievances')}
              className="text-[11px] font-bold text-rose-900 hover:underline cursor-pointer"
            >
              {lang === 'ta' ? 'அனைத்தும் →' : 'View All →'}
            </button>
          </div>
          <div className="mt-2.5 space-y-2">
            {openGrievances.map((g) => (
              <div key={g.id} className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-rose-900">{g.caseNo}</span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                    {g.status}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-900">
                  {lang === 'ta' ? g.titleTa : g.titleEn}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {g.endorsements} {lang === 'ta' ? 'விவசாயிகள் ஆதரவு' : 'farmer endorsements'} · {g.updatedAt}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
