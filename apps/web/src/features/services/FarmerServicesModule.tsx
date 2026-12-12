import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  Mic,
  Search,
  ShieldCheck,
  UserPlus,
  Volume2,
  Wrench,
} from 'lucide-react';
import { SERVICE_CATEGORIES, VERIFICATION_BADGES } from '../../data/servicesMaster';
import { rankByProximity } from '../../data/tnGeoMaster';
import {
  expandServiceSynonyms,
  parseServiceVoiceTranscript,
  SAMPLE_SERVICE_VOICE_TA,
  type ServiceVoiceExtraction,
} from '../../lib/serviceVoiceParser';
import { speakTamilReadback } from '../../lib/voiceParser';
import { useAppStore } from '../../store/useAppStore';
import { useServicesStore } from '../../store/useServicesStore';
import {
  MyRequestsQuotesPanel,
  ProviderOnboardingPanel,
  ServiceRequestFormPanel,
  ServicesAdminPanel,
} from './ServiceWorkflowPanels';

type ServicesView = 'discover' | 'request' | 'my_requests' | 'provider' | 'admin';

export function FarmerServicesModule() {
  const { lang, district } = useAppStore();
  const { providers, requests, createRequest } = useServicesStore();

  const [view, setView] = useState<ServicesView>('discover');
  const [selectedCat, setSelectedCat] = useState<string>('');
  const [showAllCats, setShowAllCats] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [freeOnly, setFreeOnly] = useState(false);
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [banner, setBanner] = useState('');

  // Tamil Voice-First Service Request State ("பேசி சேவை கேளுங்கள்")
  const [voiceInput, setVoiceInput] = useState('');
  const [voiceDraft, setVoiceDraft] = useState<ServiceVoiceExtraction | null>(null);

  const terms = expandServiceSynonyms(searchText);
  const filteredProviders = rankByProximity(
    providers.filter((p) => {
      if (selectedCat && p.categoryCode !== selectedCat) return false;
      if (freeOnly && !p.isFreeService) return false;
      if (emergencyOnly && !p.emergencyAvailable) return false;
      if (terms.length > 0) {
        const hay = `${p.name} ${p.categoryCode} ${p.district} ${p.taluk} ${p.village} ${p.subcategories.join(' ')}`.toLowerCase();
        if (!terms.some((t) => hay.includes(t))) return false;
      }
      return true;
    }),
    district
  );

  const visibleCategories = showAllCats ? SERVICE_CATEGORIES : SERVICE_CATEGORIES.filter((c) => c.featuredOnHome);

  const confirmVoiceServiceRequest = () => {
    if (!voiceDraft || voiceDraft.needsClarification || !voiceDraft.categoryCode) return;
    const req = createRequest({
      farmerName: lang === 'ta' ? 'விவசாயி (குரல் கோரிக்கை)' : 'Farmer (Voice Request)',
      categoryCode: voiceDraft.categoryCode,
      subcategory: voiceDraft.subcategory || 'General Service',
      description: voiceDraft.transcript,
      district: voiceDraft.district || 'Dharmapuri',
      taluk: voiceDraft.taluk || 'District Taluk',
      village: voiceDraft.taluk || 'Village',
      details: {
        ...(voiceDraft.acres ? { acres: voiceDraft.acres } : {}),
        ...(voiceDraft.preferredTime ? { preferred_time: voiceDraft.preferredTime } : {}),
      },
      isEmergency: voiceDraft.categoryCode === 'VETERINARY',
      voiceTranscript: voiceDraft.transcript,
    });
    setBanner(
      lang === 'ta'
        ? `உங்கள் குரல் சேவை கோரிக்கை (${req.requestCode}) பதிவு செய்யப்பட்டது!`
        : `Voice service request submitted (${req.requestCode})!`
    );
    setVoiceDraft(null);
    setVoiceInput('');
    setView('my_requests');
  };

  return (
    <div className="space-y-4">
      {/* Hero + Primary Voice Button + Quick Navigation */}
      <section className="rounded-2xl border border-rose-200 bg-white p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
              <Wrench className="h-3.5 w-3.5" /> {lang === 'ta' ? 'விவசாய சேவைகள் வலையமைப்பு (17 பிரிவுகள்)' : 'Farmer Services Network (17 Categories A–Q)'}
            </span>
            <h1 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-900">
              {lang === 'ta' ? 'விவசாய சேவைகள் | Farmer Services' : 'Farmer Services | விவசாய சேவைகள்'}
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              {lang === 'ta'
                ? '1. என்ன சேவை தேவை? · 2. அருகில் யார் உள்ளனர்? · 3. எப்படிப் பெறுவது? — எளிய குரல் & தேடல் வசதி.'
                : 'Find, request, compare quotations & book agricultural, veterinary, machinery, borewell, seed, transport & legal services.'}
            </p>
          </div>

          {/* Large Voice-First CTA */}
          <button
            type="button"
            onClick={() => {
              setVoiceInput(SAMPLE_SERVICE_VOICE_TA);
              setVoiceDraft(parseServiceVoiceTranscript(SAMPLE_SERVICE_VOICE_TA));
              setView('discover');
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-rose-900 px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-rose-800 cursor-pointer"
          >
            <Mic className="h-5 w-5 text-amber-200" />
            பேசி சேவை கேளுங்கள்
          </button>
        </div>

        {/* Workflow Switcher */}
        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 text-xs">
          {(
            [
              ['discover', 'சேவை தேடல்', 'Browse & Find', Search],
              ['request', 'சேவை கோரிக்கை', 'Request Service', ClipboardList],
              ['my_requests', `என் கோரிக்கைகள் (${requests.length})`, `My Requests & Quotes (${requests.length})`, CheckCircle2],
              ['provider', 'சேவை வழங்குநர்', 'Register / Quote', UserPlus],
              ['admin', 'நிர்வாகம் & தேவை', 'Admin & Demand', ShieldCheck],
            ] as const
          ).map(([id, ta, en, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-bold cursor-pointer ${
                view === id ? 'bg-rose-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {lang === 'ta' ? ta : en}
            </button>
          ))}
        </div>

        {banner && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {banner}
          </div>
        )}
      </section>

      {/* VIEW 1: DISCOVER SERVICES, VOICE CONFIRMATION & NEARBY PROVIDERS */}
      {view === 'discover' && (
        <div className="space-y-4">
          {/* Voice Confirmation Box */}
          {voiceDraft && (
            <section className="rounded-2xl border-2 border-rose-800 bg-rose-50/50 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-rose-950">தமிழ் குரல் சேவை சுருக்கம் (உறுதிப்படுத்தவும்)</span>
                <button
                  type="button"
                  onClick={() => speakTamilReadback(lang === 'ta' ? voiceDraft.readbackTa : voiceDraft.readbackEn, lang)}
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1 font-bold text-white cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" /> {lang === 'ta' ? 'குரலில் படி' : 'Read Aloud'}
                </button>
              </div>
              <input
                value={voiceInput}
                onChange={(e) => {
                  setVoiceInput(e.target.value);
                  setVoiceDraft(parseServiceVoiceTranscript(e.target.value));
                }}
                className="w-full rounded-xl border border-rose-200 bg-white px-3 py-2 text-slate-900"
              />
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-white rounded-xl p-2.5 border border-rose-100">
                <div><strong>Category:</strong> {voiceDraft.categoryCode ?? 'Clarify'}</div>
                <div><strong>Service:</strong> {voiceDraft.subcategory ?? 'Clarify'}</div>
                <div><strong>District:</strong> {voiceDraft.district ?? 'Clarify'}</div>
                <div><strong>Taluk:</strong> {voiceDraft.taluk ?? 'Optional'}</div>
                <div><strong>Area / Time:</strong> {voiceDraft.acres ? `${voiceDraft.acres} acres` : '—'} {voiceDraft.preferredTime ?? ''}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={voiceDraft.needsClarification}
                  onClick={confirmVoiceServiceRequest}
                  className="rounded-xl bg-emerald-700 px-4 py-2 font-bold text-white disabled:opacity-40 cursor-pointer"
                >
                  சரி, பதிவு செய்யவும்
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (voiceDraft.categoryCode) setSelectedCat(voiceDraft.categoryCode);
                    setView('request');
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-bold text-slate-800 cursor-pointer"
                >
                  மாற்ற வேண்டும்
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVoiceDraft(null);
                    setVoiceInput('');
                  }}
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 font-bold text-rose-900 cursor-pointer"
                >
                  மீண்டும் பேசவும்
                </button>
              </div>
            </section>
          )}

          {/* Search Bar + Emergency & Free Filters */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap gap-2 text-xs">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder={lang === 'ta' ? 'தேடுக: ஜேசிபி, ஆழ்துளை கிணறு, கால்நடை மருத்துவர், அறுவடை இயந்திரம், தென்னை கன்றுகள்...' : 'Search Tamil/English: JCB, Borewell, Vet, Harvester, Coconut saplings...'}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-slate-900"
                />
              </div>
              <button
                type="button"
                onClick={() => setEmergencyOnly((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 font-bold cursor-pointer ${
                  emergencyOnly ? 'bg-rose-900 text-white' : 'bg-amber-50 border border-amber-300 text-amber-900'
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5" /> {lang === 'ta' ? 'அவசர உதவி' : 'Emergency Vet'}
              </button>
              <button
                type="button"
                onClick={() => setFreeOnly((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 font-bold cursor-pointer ${
                  freeOnly ? 'bg-emerald-700 text-white' : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                }`}
              >
                <HeartHandshake className="h-3.5 w-3.5" /> {lang === 'ta' ? 'இலவச அரசு/சமூக சேவை' : 'Free Govt & NGO'}
              </button>
              {selectedCat && (
                <button type="button" onClick={() => setSelectedCat('')} className="rounded-xl bg-slate-200 px-3 py-2 font-bold text-slate-800 cursor-pointer">
                  Clear Filter ({selectedCat})
                </button>
              )}
            </div>

            {emergencyOnly && (
              <p className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] font-bold text-rose-950">
                ⚠ Veterinary Emergency Notice: Contact a registered veterinary doctor immediately. Never delay emergency livestock treatment for AI chat.
              </p>
            )}
          </section>

          {/* Visual Category Cards */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                {lang === 'ta' ? 'சேவைப் பிரிவுகள்' : 'Browse Service Categories'}
              </h2>
              <button
                type="button"
                onClick={() => setShowAllCats((v) => !v)}
                className="text-xs font-bold text-rose-900 hover:underline cursor-pointer"
              >
                {showAllCats ? 'Show Top 12' : 'Show All 17 Categories (A–Q)'}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {visibleCategories.map((cat) => {
                const count = providers.filter((p) => p.categoryCode === cat.code).length;
                const active = selectedCat === cat.code;
                return (
                  <article
                    key={cat.code}
                    className={`rounded-2xl border p-3.5 text-xs flex flex-col justify-between ${
                      active ? 'border-rose-900 bg-rose-50/50' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-md bg-rose-900 px-1.5 py-0.5 text-[10px] font-bold text-white">{cat.letter}</span>
                        {count > 0 && <span className="text-[10px] font-bold text-emerald-800">{count} Provider(s)</span>}
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-slate-900">{lang === 'ta' ? cat.nameTa : cat.nameEn}</h3>
                      <p className="mt-0.5 text-[11px] text-slate-600">{lang === 'ta' ? cat.purposeTa : cat.purposeEn}</p>
                    </div>
                    <div className="mt-3 flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedCat(cat.code)}
                        className="flex-1 rounded-lg border border-slate-300 bg-slate-50 py-1.5 text-[11px] font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                      >
                        Find Service
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCat(cat.code);
                          setView('request');
                        }}
                        className="flex-1 rounded-lg bg-rose-900 py-1.5 text-[11px] font-bold text-white hover:bg-rose-800 cursor-pointer"
                      >
                        Request
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Nearby Matched Providers */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-900">
              {lang === 'ta' ? `அருகிலுள்ள சேவை வழங்குநர்கள் (${filteredProviders.length})` : `Matched Service Providers (${filteredProviders.length})`}
            </h2>
            {filteredProviders.length === 0 ? (
              <p className="text-xs text-slate-500">No providers match this filter yet (zero fabricated availability). Submit a service request or register as a provider.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredProviders.map((p) => {
                  const badge = VERIFICATION_BADGES[p.verificationLevel] || VERIFICATION_BADGES.BASIC_PROFILE;
                  return (
                    <article key={p.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${badge.color}`}>
                          {lang === 'ta' ? badge.labelTa : badge.labelEn}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${p.isFreeService ? 'bg-emerald-700 text-white' : 'bg-amber-100 text-amber-900'}`}>
                          {p.isFreeService ? 'FREE' : 'PAID'}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">{p.name}</h3>
                      <p className="text-slate-600">{p.village}, {p.taluk} Taluk, {p.district} · {p.farmVisit ? 'Farm Visit Available' : 'Centre Visit'}</p>
                      <p className="font-semibold text-rose-900">{p.pricingSummary}</p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {p.subcategories.map((sub) => (
                          <span key={sub} className="rounded bg-white border border-slate-200 px-2 py-0.5 text-[10px] text-slate-700">{sub}</span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {view === 'request' && (
        <ServiceRequestFormPanel
          initialCategory={selectedCat}
          onCreated={() => {
            setBanner(lang === 'ta' ? 'சேவை கோரிக்கை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!' : 'Service request submitted! Compare quotations below.');
            setView('my_requests');
          }}
        />
      )}
      {view === 'my_requests' && <MyRequestsQuotesPanel />}
      {view === 'provider' && <ProviderOnboardingPanel />}
      {view === 'admin' && <ServicesAdminPanel />}
    </div>
  );
}
