import { useState, type FormEvent } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Flag,
  HelpCircle,
  MapPin,
  Mic,
  Repeat,
  Sprout,
  ThumbsUp,
  Truck,
  Users,
  Volume2,
} from 'lucide-react';
import {
  EXCHANGE_POST_TYPES,
  OFFICIAL_REFERENCE_PRICES,
  PRODUCE_UNITS,
  TN_DUAL_GEO_DISTRICTS,
} from '../../data/exchangeMaster';
import {
  parseFarmerVoiceTranscript,
  SAMPLE_TAMIL_VOICE,
  speakTamilReadback,
  type VoiceExtractionResult,
} from '../../lib/voiceParser';
import { useAppStore } from '../../store/useAppStore';
import { useExchangeStore } from '../../store/useExchangeStore';
import {
  AskExpertTab,
  ExpertsNurseriesTab,
  MyPostsAndAnalyticsTab,
  SharedTransportTab,
} from './ExchangeSubTabs';

type ExchangeTab = 'feed' | 'produce' | 'transport' | 'ask_expert' | 'experts' | 'my_posts';

export function UzhavarExchangeModule() {
  const { lang } = useAppStore();
  const { posts, produceLots, addPost, interactPost, addProduceLot, allocateProduce } = useExchangeStore();

  const [tab, setTab] = useState<ExchangeTab>('feed');
  const [filter, setFilter] = useState('all');
  const [banner, setBanner] = useState('');

  // Voice-First Composer State (Section 6)
  const [voiceText, setVoiceText] = useState('');
  const [extracted, setExtracted] = useState<VoiceExtractionResult | null>(null);
  const [listening, setListening] = useState(false);

  // Produce Listing Form State
  const [pOwner, setPOwner] = useState('');
  const [pCrop, setPCrop] = useState('Tomato');
  const [pVar, setPVar] = useState('Local Grade A');
  const [pQty, setPQty] = useState(500);
  const [pUnit, setPUnit] = useState('kg');
  const [pPrice, setPPrice] = useState(25);
  const [pDist, setPDist] = useState('Dharmapuri');
  const [pVillage, setPVillage] = useState('');
  const [allocQty, setAllocQty] = useState(200);
  const [allocErr, setAllocErr] = useState('');

  const startBrowserVoice = () => {
    const SpeechRec = (window as unknown as { webkitSpeechRecognition?: new () => { lang: string; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; start: () => void } }).webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceText(SAMPLE_TAMIL_VOICE);
      setExtracted(parseFarmerVoiceTranscript(SAMPLE_TAMIL_VOICE));
      return;
    }
    setListening(true);
    const rec = new SpeechRec();
    rec.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    rec.onresult = (ev) => {
      const tr = ev.results[0][0].transcript;
      setVoiceText(tr);
      setExtracted(parseFarmerVoiceTranscript(tr));
    };
    rec.onend = () => setListening(false);
    rec.start();
  };

  const confirmVoicePost = () => {
    if (!extracted || extracted.needsClarification) return;
    addPost({
      postType: extracted.postType,
      ownerName: lang === 'ta' ? 'நீங்கள் (குரல் பதிவு)' : 'You (Voice Post)',
      title: `${extracted.produce} ${extracted.quantityKg} kg — ${extracted.district}${extracted.destination ? ` → ${extracted.destination}` : ''}`,
      summary: extracted.transcript,
      cropOrItem: extracted.produce ?? undefined,
      quantity: extracted.quantityKg ?? undefined,
      unit: 'kg',
      district: extracted.district ?? 'Dharmapuri',
      talukOrBlock: extracted.taluk ?? 'District Block',
      villageApprox: `${extracted.taluk ?? extracted.district} (Approx)`,
      voiceTranscript: extracted.transcript,
    });
    setBanner(lang === 'ta' ? 'குரல் பதிவு உறுதிப்படுத்தப்பட்டு வெளியிடப்பட்டது!' : 'Voice post confirmed and published to Community Feed!');
    setExtracted(null);
    setVoiceText('');
  };

  const submitProduce = (e: FormEvent) => {
    e.preventDefault();
    if (!pOwner.trim() || !pVillage.trim()) return;
    addProduceLot({
      ownerName: pOwner.trim(),
      cropName: pCrop,
      variety: pVar,
      totalQty: pQty,
      unit: pUnit,
      grade: 'Grade A',
      userPricePerUnitInr: pPrice,
      negotiable: true,
      district: pDist,
      taluk: `${pDist} Taluk`,
      villageApprox: `${pVillage.trim()} (Approx)`,
    });
    setBanner(lang === 'ta' ? 'விளைபொருள் விற்பனைப் பதிவு சேர்க்கப்பட்டது.' : 'Produce listing published (approximate village shown publicly).');
    setPOwner('');
    setPVillage('');
  };

  const filteredPosts = posts.filter((p) => {
    if (filter === 'all') return true;
    const meta = EXCHANGE_POST_TYPES.find((t) => t.code === p.postType);
    return meta?.filter === filter;
  });

  const TABS: Array<{ id: ExchangeTab; ta: string; en: string; icon: typeof Repeat }> = [
    { id: 'feed', ta: 'சமூக ஊட்டம்', en: 'Community Feed', icon: Repeat },
    { id: 'produce', ta: 'விளைபொருள் & வாங்குபவர்', en: 'Produce & Buyers', icon: Sprout },
    { id: 'transport', ta: 'பகிர்வு வாகனம்', en: 'Shared Transport', icon: Truck },
    { id: 'ask_expert', ta: 'நிபுணரிடம் கேள்', en: 'Ask an Expert', icon: HelpCircle },
    { id: 'experts', ta: 'நிபுணர்கள் & நாற்றங்கால்', en: 'Experts & Nurseries', icon: Users },
    { id: 'my_posts', ta: 'என் பதிவுகள்', en: 'My Posts', icon: Bookmark },
  ];

  return (
    <div className="space-y-4">
      {/* Header & 5 Tabs + My Posts */}
      <section className="rounded-2xl border border-rose-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
              <Repeat className="h-3.5 w-3.5" /> DOC-26 · UZHAVAR EXCHANGE | உழவர் பரிமாற்றம்
            </span>
            <h1 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-900">
              {lang === 'ta' ? 'உழவர் பரிமாற்றம் & வேளாண் நிபுணர் வலையமைப்பு' : 'Uzhavar Exchange & Agricultural Expert Network'}
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              {lang === 'ta'
                ? 'குரல் மூலம் பதிவு, விளைபொருள் பரிமாற்றம், பகிர்வு வாகனம், வேளாண் நிபுணர் ஆலோசனை & விதை/நாற்றங்கால்.'
                : 'Voice-first Tamil/English posting, produce-buyer matching, shared transport allocation, expert Q&A & seed/nursery network.'}
            </p>
          </div>
          <span className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-1 text-[11px] font-bold text-rose-900">
            Exact Farm GPS Hidden Publicly
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold cursor-pointer ${
                  active ? 'bg-rose-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {lang === 'ta' ? t.ta : t.en}
              </button>
            );
          })}
        </div>

        {banner && (
          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {banner}
          </div>
        )}
      </section>

      {/* TAB 1: COMMUNITY FEED + VOICE-FIRST POSTING */}
      {tab === 'feed' && (
        <div className="space-y-4">
          {/* Voice-First Composer */}
          <section className="rounded-2xl border border-rose-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Mic className="h-4 w-4 text-rose-900" />
                {lang === 'ta' ? 'குரல் வழி பதிவு (தட்டச்சு தேவையில்லை)' : 'Voice-First Posting (No Typing Required)'}
              </h2>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={startBrowserVoice}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-900 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  <Mic className="h-3.5 w-3.5" /> {listening ? 'Listening...' : lang === 'ta' ? 'பேசத் தொடங்கு' : 'Speak Now'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVoiceText(SAMPLE_TAMIL_VOICE);
                    setExtracted(parseFarmerVoiceTranscript(SAMPLE_TAMIL_VOICE));
                  }}
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-900 cursor-pointer"
                >
                  {lang === 'ta' ? 'மாதிரி தமிழ் குரல்' : 'Try Tamil Voice Example'}
                </button>
              </div>
            </div>

            <div className="flex gap-2 text-xs">
              <input
                value={voiceText}
                onChange={(e) => setVoiceText(e.target.value)}
                placeholder={lang === 'ta' ? 'பேசிய உரை இங்கு தோன்றும் அல்லது தட்டச்சு செய்யவும்...' : 'Spoken Tamil/English transcript appears here...'}
                className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2"
              />
              <button
                type="button"
                onClick={() => voiceText.trim() && setExtracted(parseFarmerVoiceTranscript(voiceText))}
                className="rounded-xl bg-slate-900 px-3.5 py-2 font-bold text-white cursor-pointer"
              >
                Extract
              </button>
            </div>

            {extracted && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-emerald-900">Structured Voice Preview (Confirm Before Publishing)</span>
                  <button
                    type="button"
                    onClick={() => speakTamilReadback(lang === 'ta' ? extracted.readbackTa : extracted.readbackEn, lang)}
                    className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> {lang === 'ta' ? 'குரலில் படி' : 'Read Back'}
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <div><strong>Post Type:</strong> {extracted.postType}</div>
                  <div><strong>Produce:</strong> {extracted.produce ?? 'Clarify'}</div>
                  <div><strong>Quantity:</strong> {extracted.quantityKg ? `${extracted.quantityKg} kg` : 'Clarify'}</div>
                  <div><strong>District:</strong> {extracted.district ?? 'Clarify'}</div>
                  <div><strong>Taluk:</strong> {extracted.taluk ?? 'Optional'}</div>
                  <div><strong>Destination:</strong> {extracted.destination ?? 'Optional'}</div>
                </div>
                {extracted.needsClarification ? (
                  <p className="text-amber-900 font-bold">
                    Clarification needed (missing: {extracted.missingFields.join(', ')}). System never invents missing fields.
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={confirmVoicePost}
                    className="rounded-xl bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    {lang === 'ta' ? 'உறுதிப்படுத்தி வெளியிடு' : 'Confirm & Publish Voice Post'}
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Feed Filter Bar */}
          <div className="flex flex-wrap gap-1.5 text-xs">
            {[
              ['all', 'All'],
              ['produce', 'Produce'],
              ['buyers', 'Buyers'],
              ['transport', 'Transport'],
              ['seeds', 'Seeds & Plants'],
              ['services', 'Services'],
            ].map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`rounded-full px-3 py-1 font-bold cursor-pointer ${
                  filter === k ? 'bg-rose-900 text-white' : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Practical Agricultural Feed Cards */}
          <div className="space-y-3">
            {filteredPosts.map((p) => (
              <article key={p.id} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[10px] font-bold text-rose-900">{p.postType}</span>
                    {p.isDemo && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">DEMO</span>}
                  </div>
                  <span className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {p.villageApprox}, {p.district} · {p.createdAt}
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm sm:text-base font-bold text-slate-900">{p.title}</h3>
                <p className="mt-1 text-slate-700">{p.summary}</p>
                {p.userPostedPriceInr && (
                  <p className="mt-1.5 text-[11px] font-bold text-emerald-800">
                    User-Posted Price: ₹{p.userPostedPriceInr}/{p.unit} (Separate from Official AGMARKNET)
                  </p>
                )}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500">By {p.ownerName}</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" onClick={() => interactPost(p.id, 'interested')} className="inline-flex items-center gap-1 rounded-lg bg-rose-50 border border-rose-200 px-2.5 py-1 font-bold text-rose-900 cursor-pointer">
                      <ThumbsUp className="h-3 w-3" /> Interested ({p.interestedCount})
                    </button>
                    <button type="button" onClick={() => interactPost(p.id, 'save')} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-bold cursor-pointer ${p.saved ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}>
                      <Bookmark className="h-3 w-3" /> {p.saved ? 'Saved' : 'Save'}
                    </button>
                    <button type="button" onClick={() => interactPost(p.id, 'report')} className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 font-bold text-amber-900 cursor-pointer">
                      <Flag className="h-3 w-3" /> {p.reported ? 'Reported' : 'Report'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCE & BUYERS (Partial Quantity Allocation + Official Price Separation) */}
      {tab === 'produce' && (
        <div className="space-y-4">
          <form onSubmit={submitProduce} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-900">
              {lang === 'ta' ? 'விளைபொருள் விற்பனைப் பதிவு' : 'Publish Structured Produce Listing'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              <input required value={pOwner} onChange={(e) => setPOwner(e.target.value)} placeholder="Farmer Name *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={pCrop} onChange={(e) => setPCrop(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
                {['Tomato', 'Mango', 'Finger Millet', 'Turmeric', 'Coconut', 'Paddy'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input value={pVar} onChange={(e) => setPVar(e.target.value)} placeholder="Variety" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <div className="flex gap-1.5">
                <input type="number" min={1} value={pQty} onChange={(e) => setPQty(Number(e.target.value))} className="w-24 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2" />
                <select value={pUnit} onChange={(e) => setPUnit(e.target.value)} className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-2 py-2">
                  {PRODUCE_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <input type="number" min={1} value={pPrice} onChange={(e) => setPPrice(Number(e.target.value))} placeholder="Expected Price ₹/unit" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <select value={pDist} onChange={(e) => setPDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2">
                {TN_DUAL_GEO_DISTRICTS.map((d) => <option key={d.lgd} value={d.nameEn}>{d.nameEn}</option>)}
              </select>
              <input required value={pVillage} onChange={(e) => setPVillage(e.target.value)} placeholder="Village (Approx) *" className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
              <button type="submit" className="rounded-xl bg-rose-900 px-4 py-2 font-bold text-white cursor-pointer">Publish Produce</button>
            </div>
          </form>

          {allocErr && <p className="text-xs font-bold text-rose-800">{allocErr}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {produceLots.map((lot) => {
              const official = OFFICIAL_REFERENCE_PRICES[lot.cropName];
              return (
                <article key={lot.id} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs space-y-2">
                  <div className="flex justify-between font-bold">
                    <span className="text-slate-900 text-sm">{lot.cropName} ({lot.variety})</span>
                    <span className="text-emerald-800">{lot.availableQty}/{lot.totalQty} {lot.unit}</span>
                  </div>
                  <p className="text-slate-600">{lot.ownerName} · {lot.villageApprox}, {lot.district}</p>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 space-y-1">
                    <p className="font-bold text-rose-900">User-Posted Price: ₹{lot.userPricePerUnitInr}/{lot.unit} {lot.negotiable ? '(Negotiable)' : ''}</p>
                    {official && (
                      <p className="text-[11px] text-teal-800">
                        Official Market Ref: ₹{official.modalPerKgInr}/kg ({official.source}, {official.date})
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <input type="number" min={1} value={allocQty} onChange={(e) => setAllocQty(Number(e.target.value))} className="w-24 rounded-lg border border-slate-300 px-2 py-1" />
                    <button
                      type="button"
                      onClick={() => {
                        const res = allocateProduce(lot.id, allocQty);
                        setAllocErr(res.ok ? '' : res.error || '');
                      }}
                      className="rounded-lg bg-rose-900 px-3 py-1 font-bold text-white cursor-pointer"
                    >
                      Allocate Partial Qty
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'transport' && <SharedTransportTab />}
      {tab === 'ask_expert' && <AskExpertTab />}
      {tab === 'experts' && <ExpertsNurseriesTab />}
      {tab === 'my_posts' && <MyPostsAndAnalyticsTab />}
    </div>
  );
}
