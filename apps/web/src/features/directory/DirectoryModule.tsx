import { useState } from 'react';
import { Lock, Search, ShieldCheck, UserPlus } from 'lucide-react';
import { PILOT_FARMERS } from '../../data/pilotData';
import { useAppStore } from '../../store/useAppStore';

export function DirectoryModule() {
  const { lang, district } = useAppStore();
  const [query, setQuery] = useState('');
  const [requestedIds, setRequestedIds] = useState<string[]>([]);

  const farmers = PILOT_FARMERS.filter((f) => {
    if (district !== 'ALL' && f.district !== district) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      f.nameEn.toLowerCase().includes(q) ||
      f.nameTa.includes(q) ||
      f.blockEn.toLowerCase().includes(q) ||
      f.cropsEn.some((c) => c.toLowerCase().includes(q)) ||
      f.cropsTa.some((c) => c.includes(q))
    );
  });

  const requestConnect = (id: string) => {
    if (!requestedIds.includes(id)) setRequestedIds([...requestedIds, id]);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {lang === 'ta' ? 'உழவர் அடைவு | Farmer Directory' : 'Farmer Directory (Privacy-First)'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'ta'
                ? 'தொலைபேசி எண்கள் இயல்பாக மறைக்கப்படும். இருதரப்பு ஒப்புதலுக்கு பிறகே தொடர்பு அனுமதி.'
                : 'Phone numbers are private by default (DPDP). Contact details unlock only after mutual consent.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-900 border border-rose-200">
            <Lock className="h-3 w-3" /> {lang === 'ta' ? 'ஆதார் சேமிப்பு இல்லை' : 'Zero Aadhaar Stored'}
          </span>
        </div>

        <div className="mt-3 relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ta'
                ? 'பெயர், வட்டாரம் அல்லது பயிர் தேடவும் (எ.கா. ராகி, மாம்பழம்)...'
                : 'Search farmer, block, or crop (e.g., Mango, Millet, Pennagaram)...'
            }
            className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-900 focus:border-rose-800 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {farmers.map((f) => {
          const sent = requestedIds.includes(f.id);
          return (
            <article key={f.id} className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{lang === 'ta' ? f.nameTa : f.nameEn}</h3>
                    <p className="text-[11px] text-slate-500">
                      {lang === 'ta'
                        ? `${f.villageTa}, ${f.blockTa}`
                        : `${f.villageEn}, ${f.blockEn} Block`}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      f.verificationLevel >= 2
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    <ShieldCheck className="h-3 w-3" /> V{f.verificationLevel}
                  </span>
                </div>

                {f.fpoName && (
                  <p className="mt-2 text-[11px] font-semibold text-rose-900">{f.fpoName}</p>
                )}

                <div className="mt-2.5 flex flex-wrap gap-1">
                  {(lang === 'ta' ? f.cropsTa : f.cropsEn).map((crop) => (
                    <span
                      key={crop}
                      className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">
                  {lang === 'ta' ? 'எண்: +91 ••••• ••••' : 'Phone: Private (Consent Required)'}
                </span>
                <button
                  type="button"
                  disabled={sent}
                  onClick={() => requestConnect(f.id)}
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold transition-colors ${
                    sent
                      ? 'bg-emerald-100 text-emerald-800 cursor-default'
                      : 'bg-rose-900 text-white hover:bg-rose-800 cursor-pointer'
                  }`}
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  {sent
                    ? lang === 'ta'
                      ? 'கோரிக்கை அனுப்பப்பட்டது'
                      : 'Requested'
                    : lang === 'ta'
                      ? 'இணையக் கோரிக்கை'
                      : 'Request Connect'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
