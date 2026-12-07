import { useState } from 'react';
import { BadgeCheck, Droplets, Package, Send } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const FPO_LOTS = [
  {
    id: 'LOT-01',
    org: 'Pennagaram Millet FPO',
    district: 'DHARMAPURI' as const,
    titleTa: 'இயற்கை ராகி — 12 டன் FPO மொத்தத் தொகுதி',
    titleEn: 'Organic Finger Millet (Ragi) — 12 Tonne FPO Lot',
    qty: '12,000 kg',
    price: '₹38.50 / kg (Indicative)',
    licence: null,
  },
  {
    id: 'LOT-02',
    org: 'Krishnagiri Mango FPC',
    district: 'KRISHNAGIRI' as const,
    titleTa: 'சான்றளிக்கப்பட்ட மாங்கன்றுகள் (2,000 கன்றுகள்)',
    titleEn: 'Certified Alphonso & Banganapalli Grafts (2,000 Saplings)',
    qty: '2,000 units',
    price: '₹95 / sapling',
    licence: 'TN-HORT-NUR-2026-441',
  },
];

const WATER_BODIES = [
  {
    id: 'W-01',
    district: 'DHARMAPURI' as const,
    nameTa: 'பெரும்பாலை பாசன ஏரி',
    nameEn: 'Perumbalai Irrigation Tank',
    storagePct: 42,
    needsDesilting: true,
  },
  {
    id: 'W-02',
    district: 'KRISHNAGIRI' as const,
    nameTa: 'பாரூர் பிரதான பாசனக் கால்வாய்',
    nameEn: 'Barur Main Canal Feeder',
    storagePct: 68,
    needsDesilting: false,
  },
];

export function MarketplaceWaterModule() {
  const { lang, district } = useAppStore();
  const [enquiredIds, setEnquiredIds] = useState<string[]>([]);

  const lots = FPO_LOTS.filter((l) => district === 'ALL' || l.district === district);
  const waters = WATER_BODIES.filter((w) => district === 'ALL' || w.district === district);

  const sendEnquiry = (id: string) => {
    if (!enquiredIds.includes(id)) setEnquiredIds([...enquiredIds, id]);
  };

  return (
    <div className="space-y-4">
      {/* FPO Commerce Wedge — No Payments */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Package className="h-4 w-4 text-rose-900" />
              {lang === 'ta' ? 'FPO மொத்த விற்பனைத் தொகுதிகள் (R3)' : 'FPO Bulk-Lot Marketplace (R3 — Enquiries Only)'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {lang === 'ta'
                ? 'சரிபார்க்கப்பட்ட FPO-க்கள் மட்டும். பணப் பரிவர்த்தனை இல்லை — நேரடி விசாரணை மட்டுமே.'
                : 'Verified FPOs only. Zero payment processing or escrow; regulated nurseries display mandatory licence numbers.'}
            </p>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-900 border border-amber-300">
            {lang === 'ta' ? 'பணப் பரிவர்த்தனை இல்லை' : 'No In-App Payments'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          {lots.map((lot) => {
            const done = enquiredIds.includes(lot.id);
            return (
              <article key={lot.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                    <BadgeCheck className="h-3.5 w-3.5" /> {lot.org}
                  </span>
                  <span className="text-[11px] font-bold text-rose-900">{lot.qty}</span>
                </div>
                <h3 className="mt-1 text-xs sm:text-sm font-bold text-slate-900">
                  {lang === 'ta' ? lot.titleTa : lot.titleEn}
                </h3>
                <p className="mt-1 text-xs font-semibold text-slate-700">{lot.price}</p>
                {lot.licence && (
                  <p className="mt-1 text-[10px] font-semibold text-teal-800">
                    Licence: {lot.licence}
                  </p>
                )}
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    disabled={done}
                    onClick={() => sendEnquiry(lot.id)}
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold ${
                      done
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-900 text-white hover:bg-rose-800 cursor-pointer'
                    }`}
                  >
                    <Send className="h-3 w-3" />
                    {done
                      ? lang === 'ta'
                        ? 'விசாரணை அனுப்பப்பட்டது'
                        : 'Enquiry Sent'
                      : lang === 'ta'
                        ? 'நேரடி விசாரணை'
                        : 'Send Buyer Enquiry'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Water Conservation & Irrigation Registry */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Droplets className="h-4 w-4 text-teal-700" />
          {lang === 'ta' ? 'நீர்நிலைகள் & பாசன கண்காணிப்பு' : 'Water Conservation & Irrigation Registry'}
        </h3>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          {waters.map((w) => (
            <div key={w.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{lang === 'ta' ? w.nameTa : w.nameEn}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    w.needsDesilting ? 'bg-amber-100 text-amber-900' : 'bg-emerald-50 text-emerald-800'
                  }`}
                >
                  {w.needsDesilting
                    ? lang === 'ta'
                      ? 'தூர்வாரல் தேவை'
                      : 'Needs Desilting'
                    : lang === 'ta'
                      ? 'நல்ல நிலை'
                      : 'Healthy'}
                </span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-teal-700 rounded-full" style={{ width: `${w.storagePct}%` }} />
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                {lang === 'ta' ? `நீர் இருப்பு: ${w.storagePct}%` : `Current Storage: ${w.storagePct}%`}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
