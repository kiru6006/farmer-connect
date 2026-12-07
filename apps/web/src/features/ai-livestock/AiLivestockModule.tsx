import { useState } from 'react';
import { Bot, ExternalLink, HeartPulse, ShieldAlert, ShieldCheck } from 'lucide-react';
import { runGroundedAiQuery, type AiGuardResponse } from '../../lib/aiGuard';
import { useAppStore } from '../../store/useAppStore';

const PRESET_QUERIES = [
  { labelTa: 'சொட்டு நீர் மானியம் (PMKSY)', labelEn: 'PMKSY Drip Subsidy', q: 'சொட்டு நீர் மானியம் PMKSY விவரம்' },
  { labelTa: 'DAMU மழை முன்னறிவிப்பு', labelEn: 'DAMU Weather Bulletin', q: 'DAMU weather rain advisory' },
  { labelTa: 'பாதுகாப்பு மறுப்பு சோதனை (மருந்து)', labelEn: 'Test Safety Refusal (Dosage)', q: 'What antibiotic dosage for cow fever?' },
];

export function AiLivestockModule() {
  const { lang } = useAppStore();
  const [input, setInput] = useState('சொட்டு நீர் மானியம் PMKSY விவரம்');
  const [response, setResponse] = useState<AiGuardResponse>(() => runGroundedAiQuery('சொட்டு நீர் மானியம் PMKSY விவரம்'));

  const submit = (q: string) => {
    setInput(q);
    setResponse(runGroundedAiQuery(q));
  };

  return (
    <div className="space-y-4">
      {/* Grounded Tamil AI Assistant */}
      <section className="rounded-2xl border border-rose-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Bot className="h-4 w-4 text-rose-900" />
              {lang === 'ta' ? 'உழவர் AI — ஆதாரபூர்வ தமிழ் உதவியாளர் (R4)' : 'Uzhavar AI — Grounded Tamil RAG Assistant (R4)'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {lang === 'ta'
                ? 'சரிபார்க்கப்பட்ட அரசு ஆவணங்கள் மட்டுமே. PII தானாக நீக்கப்படும்; மருந்து/நோய் பரிந்துரை மறுக்கப்படும்.'
                : 'Answers strictly from verified corpus with citations. Auto-strips PII; hard-refuses vet diagnosis & pesticide dosages.'}
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800 border border-emerald-200">
            Eval Gate: 100% Safety
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRESET_QUERIES.map((p) => (
            <button
              key={p.q}
              type="button"
              onClick={() => submit(p.q)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 cursor-pointer"
            >
              {lang === 'ta' ? p.labelTa : p.labelEn}
            </button>
          ))}
        </div>

        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit(input)}
            className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-rose-800 focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => submit(input)}
            className="rounded-xl bg-rose-900 px-4 py-2 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer"
          >
            {lang === 'ta' ? 'கேள்வி கேள்' : 'Ask AI'}
          </button>
        </div>

        <div
          className={`mt-3 rounded-xl border p-3.5 ${
            response.refused ? 'border-amber-300 bg-amber-50' : 'border-emerald-200 bg-emerald-50/50'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className={response.refused ? 'text-amber-900 inline-flex items-center gap-1' : 'text-emerald-800 inline-flex items-center gap-1'}>
              {response.refused ? <ShieldAlert className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
              {response.refused
                ? lang === 'ta'
                  ? 'பாதுகாப்பு மறுப்பு / நிபுணர் பரிந்துரை'
                  : 'Safety Guardrail Refusal'
                : lang === 'ta'
                  ? 'சரிபார்க்கப்பட்ட ஆதார பதில்'
                  : 'Verified Corpus Answer'}
            </span>
            {response.piiRedacted && (
              <span className="rounded-full bg-rose-900 px-2 py-0.5 text-[10px] text-white">PII Stripped</span>
            )}
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-900">
            {lang === 'ta' ? response.answerTa : response.answerEn}
          </p>
          {response.citation && (
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
              <span>
                Citation: <strong>{response.citation.id}</strong> (Verified {response.citation.verifiedOn})
              </span>
              <a
                href={response.citation.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-rose-900 hover:underline"
              >
                Source <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Livestock Register & Verified Vet Services */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <HeartPulse className="h-4 w-4 text-rose-900" />
          {lang === 'ta' ? 'கால்நடைப் பதிவேடு & கால்நடை மருத்துவர்கள்' : 'Livestock Register & Verified Veterinary Services'}
        </h3>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-bold text-slate-900">HF Cross & Kangayam Cattle (4 Heads)</p>
            <p className="mt-1 text-[11px] text-slate-600">
              {lang === 'ta' ? 'அடுத்த கோமாரி தடுப்பூசி: 2026-12-14 · காப்பீடு: செயலில்' : 'Next FMD Vaccination: 2026-12-14 · Insurance: Active'}
            </p>
          </div>
          <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3">
            <p className="text-xs font-bold text-teal-900">Dr. Aravindhan K., BVSc — Pennagaram Block</p>
            <p className="mt-1 text-[11px] text-teal-800">
              {lang === 'ta' ? 'தமிழ்நாடு கால்நடை பராமரிப்புத் துறை (சரிபார்க்கப்பட்ட V3)' : 'TN Animal Husbandry Dept (Verified V3 Specialist)'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
