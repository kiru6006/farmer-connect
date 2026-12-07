import { useState } from 'react';
import { CheckCircle2, ShieldAlert, Users } from 'lucide-react';
import { PILOT_COMMUNITIES } from '../../data/pilotData';
import { useAppStore } from '../../store/useAppStore';

export function CommunitiesModule() {
  const { lang, district } = useAppStore();
  const [joined, setJoined] = useState<string[]>(['C-001']);

  const items = PILOT_COMMUNITIES.filter((c) => district === 'ALL' || c.district === district);

  const toggleJoin = (id: string) => {
    setJoined((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-bold text-slate-900">
          {lang === 'ta' ? 'விவசாயிகள் குழுக்கள் & செய்தி ஓடை' : 'Farmer Communities & Verified Feed'}
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          {lang === 'ta'
            ? 'அரசியல் சார்பற்ற, வட்டார ஒருங்கிணைப்பாளர் கண்காணிப்பு கொண்ட குழுக்கள். அதிகாரப்பூர்வ அறிவிப்புகள் தனித்து காட்டப்படும்.'
            : 'Non-partisan, block-moderated groups. Official institutional advisories are visually separated from user posts.'}
        </p>
      </div>

      <div className="space-y-3">
        {items.map((c) => {
          const isMember = joined.includes(c.id);
          return (
            <article key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold text-rose-900 border border-rose-200">
                      {lang === 'ta' ? c.typeTa : c.typeEn}
                    </span>
                    {c.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" /> {lang === 'ta' ? 'சரிபார்க்கப்பட்டது' : 'Verified Group'}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-sm sm:text-base font-bold text-slate-900">
                    {lang === 'ta' ? c.nameTa : c.nameEn}
                  </h3>
                  <p className="text-[11px] text-slate-500 inline-flex items-center gap-1 mt-0.5">
                    <Users className="h-3.5 w-3.5" /> {c.members.toLocaleString('en-IN')}{' '}
                    {lang === 'ta' ? 'உறுப்பினர்கள்' : 'members'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleJoin(c.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                    isMember
                      ? 'border border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'bg-rose-900 text-white hover:bg-rose-800'
                  }`}
                >
                  {isMember
                    ? lang === 'ta'
                      ? 'இணைந்துள்ளீர்கள்'
                      : 'Joined'
                    : lang === 'ta'
                      ? 'குழுவில் சேர'
                      : 'Join Group'}
                </button>
              </div>

              <div
                className={`mt-3 rounded-xl p-3 border ${
                  c.isOfficialPost
                    ? 'bg-teal-50/70 border-teal-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide">
                  {c.isOfficialPost ? (
                    <span className="text-teal-800">
                      {lang === 'ta' ? 'அதிகாரப்பூர்வ அறிவிப்பு (Verified Source)' : 'Official Institutional Advisory'}
                    </span>
                  ) : (
                    <span className="text-slate-600 inline-flex items-center gap-1">
                      <ShieldAlert className="h-3 w-3" />
                      {lang === 'ta' ? 'குழு உறுப்பினர் பதிவு' : 'Community Member Post'}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-800">
                  {lang === 'ta' ? c.latestPostTa : c.latestPostEn}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
