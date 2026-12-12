import {
  Bot,
  Briefcase,
  FileText,
  Gavel,
  Home,
  Layers,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Repeat,
  Scale,
  Users,
  Wrench,
} from 'lucide-react';
import { DHARMAPURI_CONSTITUENCIES } from '../data/employmentMaster';
import { useAppStore } from '../store/useAppStore';
import type { ConstituencyKey, DistrictKey, PortalTab, RoleKey } from '../types/domain';

const NAV_ITEMS: Array<{ id: PortalTab; labelTa: string; labelEn: string; icon: typeof Home }> = [
  { id: 'home', labelTa: 'என் பண்ணை', labelEn: 'Farm Home', icon: Home },
  { id: 'services', labelTa: 'விவசாய சேவைகள்', labelEn: 'Farmer Services', icon: Wrench },
  { id: 'exchange', labelTa: 'உழவர் பரிமாற்றம்', labelEn: 'Uzhavar Exchange', icon: Repeat },
  { id: 'employment', labelTa: 'வேலைவாய்ப்பு', labelEn: 'Employment', icon: Briefcase },
  { id: 'legal', labelTa: 'சட்ட உதவி', labelEn: 'Legal Services', icon: Gavel },
  { id: 'directory', labelTa: 'உழவர் அடைவு', labelEn: 'Directory', icon: Users },
  { id: 'communities', labelTa: 'குழுக்கள்', labelEn: 'Communities', icon: MessageSquare },
  { id: 'chat', labelTa: 'உரையாடல்', labelEn: 'Chat & DPDP', icon: MessageCircle },
  { id: 'schemes', labelTa: 'திட்டங்கள்', labelEn: 'Schemes', icon: FileText },
  { id: 'grievances', labelTa: 'குறைதீர்ப்பு', labelEn: 'Grievances', icon: Scale },
  { id: 'market', labelTa: 'FPO & நீர்', labelEn: 'FPO & Water', icon: Package },
  { id: 'ai', labelTa: 'உழவர் AI', labelEn: 'AI & Livestock', icon: Bot },
  { id: 'architecture', labelTa: 'வடிவமைப்பு', labelEn: 'SDLC & Docs', icon: Layers },
];

export function Navbar() {
  const { lang, setLang, tab, setTab, district, setDistrict, constituency, setConstituency, role, setRole } = useAppStore();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rose-900/15 bg-white/95 backdrop-blur">
        {/* Pilot Scope Banner — matches mla-portfolio rose-950 + amber-200 strip */}
        <div className="bg-rose-950 px-3 py-1 text-center text-[11px] font-medium text-amber-200">
          {lang === 'ta'
            ? 'உழவர் உறவு முன்னோடித் திட்டம் (R0–R1) · தருமபுரி & கிருஷ்ணகிரி · மாதிரித் தரவு (அரசு தளம் அல்ல)'
            : 'Uzhavar Uravu Pilot Blueprint (R0–R1) · Dharmapuri & Krishnagiri · Demo Data (Not a Govt Portal)'}
        </div>

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="./icon.svg"
              alt="Uzhavar Uravu"
              className="h-9 w-9 shrink-0 rounded-xl shadow-xs"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm sm:text-base font-bold text-slate-900">
                  {lang === 'ta' ? 'உழவர் உறவு' : 'Uzhavar Uravu'}
                </span>
                <span className="hidden xs:inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-rose-950 border border-amber-300">
                  TN-IFN
                </span>
              </div>
              <p className="truncate text-[11px] text-slate-500">
                {lang === 'ta'
                  ? 'ஒருங்கிணைந்த விவசாயிகள் வலையமைப்பு · தமிழ்நாடு'
                  : 'Tamil Nadu Integrated Farmers Network · React 19 PWA'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Role Selector */}
            <select
              aria-label="Active Persona Role"
              value={role}
              onChange={(e) => setRole(e.target.value as RoleKey)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-2 py-1.5 text-[11px] font-bold text-slate-800 max-w-[130px] sm:max-w-none"
            >
              <option value="FARMER">{lang === 'ta' ? 'விவசாயி / வேலை தேடுவோர்' : 'Farmer / Job Seeker'}</option>
              <option value="EMPLOYER_VERIFIED">{lang === 'ta' ? 'சரிபார்க்கப்பட்ட வேலையளிப்போர்' : 'Verified Employer'}</option>
              <option value="ADVOCATE_VERIFIED">{lang === 'ta' ? 'சரிபார்க்கப்பட்ட வழக்கறிஞர்' : 'Verified Advocate'}</option>
              <option value="FPO_SECRETARY">{lang === 'ta' ? 'FPO செயலாளர்' : 'FPO Secretary'}</option>
              <option value="BLOCK_MOD">{lang === 'ta' ? 'வட்டார ஒருங்கிணைப்பாளர்' : 'Block Moderator'}</option>
              <option value="MLA">{lang === 'ta' ? 'MLA / தொகுதி கண்காணிப்பு' : 'MLA Office'}</option>
              <option value="SCHEME_VERIFIER">{lang === 'ta' ? 'திட்ட சரிபார்ப்பாளர்' : 'Scheme Verifier'}</option>
            </select>

            {/* Dharmapuri 5-AC Constituency Selector */}
            <div className="inline-flex items-center gap-1 rounded-xl border-2 border-rose-800 bg-rose-50 px-2 py-1">
              <MapPin className="h-3.5 w-3.5 text-rose-900 shrink-0" />
              <select
                aria-label="Dharmapuri Constituency Scope"
                value={constituency}
                onChange={(e) => setConstituency(e.target.value as ConstituencyKey)}
                className="bg-transparent text-xs font-bold text-rose-950 focus:outline-none"
              >
                <option value="ALL">{lang === 'ta' ? 'தருமபுரி (5 தொகுதிகள்)' : 'Dharmapuri (All 5 ACs)'}</option>
                {DHARMAPURI_CONSTITUENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {lang === 'ta' ? c.nameTa : c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* District Filter */}
            <select
              aria-label="Pilot District Scope"
              value={district}
              onChange={(e) => setDistrict(e.target.value as DistrictKey)}
              className="hidden lg:block rounded-xl border border-slate-300 bg-slate-50 px-2 py-1.5 text-[11px] font-semibold text-slate-700"
            >
              <option value="ALL">{lang === 'ta' ? 'அனைத்து மாவட்டங்கள்' : 'All Districts'}</option>
              <option value="DHARMAPURI">{lang === 'ta' ? 'தருமபுரி' : 'Dharmapuri'}</option>
              <option value="KRISHNAGIRI">{lang === 'ta' ? 'கிருஷ்ணகிரி' : 'Krishnagiri'}</option>
            </select>

            {/* Bilingual Toggle */}
            <button
              type="button"
              onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}
              className="rounded-xl bg-rose-900 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-rose-800 transition-colors cursor-pointer"
            >
              {lang === 'ta' ? 'EN' : 'தமிழ்'}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <nav aria-label="Primary Navigation" className="hidden md:block border-t border-slate-200 bg-slate-50/70">
          <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 py-1.5 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-rose-900 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-rose-50 hover:text-rose-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {lang === 'ta' ? item.labelTa : item.labelEn}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Mobile 360px Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white md:hidden"
      >
        <div className="flex items-center justify-around overflow-x-auto gap-0.5 px-1 py-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center justify-center rounded-lg py-1 text-[10px] font-semibold ${
                  active ? 'bg-rose-50 text-rose-900' : 'text-slate-600'
                }`}
              >
                <Icon className="h-4 w-4 mb-0.5" />
                <span className="truncate max-w-full px-0.5">
                  {lang === 'ta' ? item.labelTa : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
