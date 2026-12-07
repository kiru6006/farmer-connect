import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BookOpen, Cpu, Database, GitBranch, ShieldCheck } from 'lucide-react';
import { PILOT_KPI_CHART_DATA } from '../../data/pilotData';
import { useAppStore } from '../../store/useAppStore';

const REPO_BASE = 'https://github.com/kiru6006/farmer-connect/blob/main';

const DOC_LINKS = [
  {
    file: 'docs/01-implementation-plan-and-ai-sdlc.md',
    titleEn: '01 — Implementation Plan & AI-SDLC',
    titleTa: '01 — செயல்படுத்தல் திட்டம் & AI-SDLC',
    descEn: 'ADR stack/theme lock (mla-portfolio parity), R0–R5 roadmap, 6-stage AI-SDLC, team pod & risks.',
  },
  {
    file: 'docs/02-high-level-design.md',
    titleEn: '02 — High-Level Design (HLD)',
    titleTa: '02 — உயர்நிலை வடிவமைப்பு (HLD)',
    descEn: 'C4 Level 1/2 Mermaid diagrams, LGD geography, trust graph, 5-workflow AI Gateway, DPDP security.',
  },
  {
    file: 'docs/03-low-level-design.md',
    titleEn: '03 — Low-Level Design (LLD)',
    titleTa: '03 — நுண்ணிலை வடிவமைப்பு (LLD)',
    descEn: 'PostgreSQL 16 + PostGIS DDL, grievance/scheme state machines, REST/WS API contracts & queues.',
  },
  {
    file: 'docs/IMPLEMENTATION_STATUS.md',
    titleEn: '04 — Implementation Status & Legal Gates',
    titleTa: '04 — செயல்பாட்டு நிலை & சட்ட நிபந்தனைகள்',
    descEn: 'Release tracker (R0–R5), DPDP pre-pilot checklist, and external official data dependencies.',
  },
];

export function ArchitectureModule() {
  const { lang } = useAppStore();

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-rose-200 bg-white p-4">
        <h2 className="text-base font-bold text-slate-900">
          {lang === 'ta'
            ? 'கட்டமைப்பு ஆவணங்கள், AI-SDLC & தொழில்நுட்பத் தொகுப்பு'
            : 'Engineering Blueprint: Plan, AI-SDLC, HLD & LLD'}
        </h2>
        <p className="mt-1 text-xs text-slate-600">
          {lang === 'ta'
            ? 'mla-portfolio உடன் ஒரே தொழில்நுட்பத் தொகுப்பு (React 19 + TS + Vite 6 + Tailwind v4 + FastAPI + PostGIS) மற்றும் ஒரே நிற வடிவமைப்பு (#881337 Crimson/Rose + Slate/Amber/Emerald/Teal).'
            : 'Aligned 1:1 with mla-portfolio tech stack (React 19 + TS + Vite 6 + Tailwind v4 + FastAPI + PostgreSQL/PostGIS) and color theme (#881337 Rose/Crimson + Slate/Amber/Emerald/Teal).'}
        </p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {DOC_LINKS.map((doc) => (
            <a
              key={doc.file}
              href={`${REPO_BASE}/${doc.file}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 hover:border-rose-300 hover:bg-rose-50/40 transition-colors block"
            >
              <div className="flex items-center gap-2 text-rose-900 font-bold text-xs sm:text-sm">
                <BookOpen className="h-4 w-4 shrink-0" />
                {lang === 'ta' ? doc.titleTa : doc.titleEn}
              </div>
              <p className="mt-1 text-xs text-slate-600">{doc.descEn}</p>
              <span className="mt-2 inline-block text-[11px] font-bold text-rose-900">{doc.file} →</span>
            </a>
          ))}
        </div>
      </section>

      {/* Architecture Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-rose-900 font-bold text-xs">
            <Cpu className="h-4 w-4" /> AI-SDLC Safety Gates
          </div>
          <p className="mt-1.5 text-xs text-slate-600">
            100% deterministic scheme rules + golden fixtures; 200-Q Tamil eval gold set (≥90% retrieval); zero PII in LLM prompts.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
            <Database className="h-4 w-4" /> Modular Monolith Data
          </div>
          <p className="mt-1.5 text-xs text-slate-600">
            PostgreSQL 16 schemas (identity, geography, farmer, welfare, grievance, governance), monthly partitioned messages, append-only audit.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-teal-800 font-bold text-xs">
            <ShieldCheck className="h-4 w-4" /> DPDP & Trust Guardrails
          </div>
          <p className="mt-1.5 text-xs text-slate-600">
            Zero Aadhaar storage, private phones by default, two-step scheme verifier (`verified_by != edited_by`), non-partisan communities.
          </p>
        </div>
      </div>

      {/* Recharts Pilot Targets vs Demo Seed */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <GitBranch className="h-4 w-4 text-rose-900" />
            {lang === 'ta' ? 'R1 முன்னோடி இலக்குகள் (Pilot Targets)' : 'R1 Pilot Target Gates vs. Demo Seed'}
          </div>
          <span className="text-[11px] text-slate-500">Recharts · BRD §3.2</span>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PILOT_KPI_CHART_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#334155' }} />
              <YAxis tick={{ fontSize: 11, fill: '#334155' }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="target" name="R1 Pilot Target" fill="#881337" radius={[6, 6, 0, 0]} />
              <Bar dataKey="demoSeed" name="R0 Demo Seed" fill="#0f766e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* R5 Multi-State Expansion Readiness */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-900">
          {lang === 'ta' ? 'இந்தியா முழுவதும் விரிவாக்கத் தயார்நிலை (R5)' : 'Multi-State India Expansion Config (R5 — Zero Schema Migration)'}
        </h3>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          {[
            { code: 'TN', name: 'Tamil Nadu (தமிழ்நாடு)', langPack: 'ta + en', status: 'ACTIVE PILOT', badge: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
            { code: 'KA', name: 'Karnataka (ಕರ್ನಾಟಕ)', langPack: 'kn + en', status: 'PACK READY', badge: 'bg-rose-50 text-rose-900 border-rose-200' },
            { code: 'AP', name: 'Andhra Pradesh (ఆంధ్రప్రదేశ్)', langPack: 'te + en', status: 'PACK READY', badge: 'bg-rose-50 text-rose-900 border-rose-200' },
            { code: 'TS', name: 'Telangana (తెలంగాణ)', langPack: 'te + en', status: 'PACK READY', badge: 'bg-rose-50 text-rose-900 border-rose-200' },
          ].map((st) => (
            <div key={st.code} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{st.code}</span>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${st.badge}`}>{st.status}</span>
              </div>
              <p className="mt-1 font-semibold text-slate-800">{st.name}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">Language Pack: {st.langPack}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
