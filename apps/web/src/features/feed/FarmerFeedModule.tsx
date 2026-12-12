import { useState } from 'react';
import {
  Bookmark,
  Bot,
  Briefcase,
  CalendarClock,
  CloudRain,
  EyeOff,
  Flag,
  HelpCircle,
  Map,
  MapPin,
  Mic,
  Share2,
  Sprout,
  ThumbsUp,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';
import { CreatePostModal } from '../../components/CreatePostModal/CreatePostModal';
import {
  getCategoryMeta,
  type PostCategoryKey,
  type PostComposerDraft,
  type PostMediaItem,
} from '../../components/CreatePostModal/postComposerConfig';
import { renderSafeFormattedText } from '../../components/CreatePostModal/RichTextEditor';
import { formatPostDateTime, LocationMapPreview } from '../../components/LocationMapPreview';
import { formatGeoSummary, TN_38_DISTRICTS } from '../../data/tnGeoMaster';
import { PILOT_COMMUNITIES, VERIFIED_SCHEMES } from '../../data/pilotData';
import {
  parseFarmerVoiceTranscript,
  SAMPLE_TAMIL_VOICE,
  speakTamilReadback,
} from '../../lib/voiceParser';
import { useAppStore } from '../../store/useAppStore';
import { useEmploymentStore } from '../../store/useEmploymentStore';
import { useExchangeStore } from '../../store/useExchangeStore';
import { useServicesStore } from '../../store/useServicesStore';
import type { LocationScopeFilter } from '../../types/domain';

type FeedChip =
  | 'for_you'
  | 'nearby'
  | 'products'
  | 'services'
  | 'jobs'
  | 'transport'
  | 'experts'
  | 'community'
  | 'government';

type ComposerAction =
  | 'I Have Produce'
  | 'I Need Products'
  | 'I Need a Service'
  | 'I Offer a Service'
  | 'Transport'
  | 'Find Workers'
  | 'Ask an Expert'
  | 'Community Post';

interface UnifiedFeedCard {
  id: string;
  chip: Exclude<FeedChip, 'for_you' | 'nearby'>;
  badgeLabel: string;
  badgeColor: string;
  author: string;
  location: string;
  postedAt: string;
  scheduleDateTime?: string;
  title: string;
  body: string;
  meta: string[];
  primaryCta: string;
  onPrimary: () => void;
  secondaryCta?: string;
  onSecondary?: () => void;
  isDemo?: boolean;
  interestedCount?: number;
  exchangePostId?: string;
  media?: PostMediaItem[];
}

const ACTION_TO_CATEGORY: Record<ComposerAction, PostCategoryKey> = {
  'I Have Produce': 'sell_produce',
  'I Need Products': 'buy_products',
  'I Need a Service': 'need_service',
  'I Offer a Service': 'offer_service',
  Transport: 'transport',
  'Find Workers': 'employment',
  'Ask an Expert': 'ask_expert',
  'Community Post': 'community',
};

export function FarmerFeedModule() {
  const {
    lang,
    subView,
    navigateTo,
    district,
    locationScope,
    setLocationScope,
    globalSearch,
    setAiModalOpen,
  } = useAppStore();

  const { posts, vehicles, queries, addPost, interactPost, askQuestion } = useExchangeStore();
  const { requests: serviceReqs, providers: serviceProviders, createRequest: createServiceReq } = useServicesStore();
  const { jobs } = useEmploymentStore();

  const initialChip: FeedChip = subView === 'transport' ? 'transport' : 'for_you';
  const [chip, setChip] = useState<FeedChip>(initialChip);
  const [hiddenChips, setHiddenChips] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [openMapIds, setOpenMapIds] = useState<string[]>([]);
  const [toast, setToast] = useState('');

  // Popup CreatePostModal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<PostCategoryKey>('sell_produce');
  const [voicePrefillDraft, setVoicePrefillDraft] = useState<PostComposerDraft | null>(null);

  const openComposer = (category: PostCategoryKey) => {
    setVoicePrefillDraft(null);
    setModalCategory(category);
    setModalOpen(true);
  };

  const handleVoiceFill = () => {
    const ext = parseFarmerVoiceTranscript(SAMPLE_TAMIL_VOICE);
    const dpi = TN_38_DISTRICTS.find((d) => d.id === 'TN-D-DHARMAPURI')!;
    setVoicePrefillDraft({
      category: 'transport',
      title: `${ext.produce} ${ext.quantityKg} kg — ${ext.taluk} → ${ext.destination}`,
      body: ext.transcript,
      scheduleDateTime: '2026-12-16T07:00',
      geo: {
        areaType: 'REVENUE',
        districtId: dpi.id,
        districtNameEn: dpi.nameEn,
        districtNameTa: dpi.nameTa,
        talukNameEn: ext.taluk || 'Karimangalam',
        approxLat: dpi.approxLat,
        approxLng: dpi.approxLng,
      },
      media: [],
      specs: {
        transportMode: 'Need Transport',
        destination: ext.destination || 'Hosur Market',
        capacity: String(ext.quantityKg || 1000),
      },
      contactPref: 'CALL_AFTER_CONSENT',
    });
    setModalCategory('transport');
    setModalOpen(true);
    speakTamilReadback(lang === 'ta' ? ext.readbackTa : ext.readbackEn, lang);
  };

  const handleModalSaveDraft = (draft: PostComposerDraft) => {
    const meta = getCategoryMeta(draft.category);
    addPost({
      postType: meta.legacyPostType,
      categoryKey: draft.category,
      status: 'DRAFT',
      ownerName: lang === 'ta' ? 'நீங்கள்' : 'You',
      title: draft.title.trim() || `${meta.labelEn} Draft`,
      summary: draft.body.trim(),
      cropOrItem: draft.specs.cropName || draft.specs.productRequired || draft.specs.cropOrLivestock,
      quantity: draft.specs.quantity ? Number(draft.specs.quantity) : undefined,
      unit: draft.specs.unit || 'kg',
      userPostedPriceInr: draft.specs.price ? Number(draft.specs.price) : undefined,
      district: draft.geo.districtNameEn,
      talukOrBlock: draft.geo.blockNameEn || draft.geo.talukNameEn || draft.geo.districtNameEn,
      villageApprox: formatGeoSummary(draft.geo, 'en'),
      geo: draft.geo,
      scheduleDateTime: draft.scheduleDateTime,
      media: draft.media,
      specs: draft.specs,
    });
    setToast(lang === 'ta' ? 'வரைவு "என் பண்ணை" பகுதியில் சேமிக்கப்பட்டது!' : 'Draft saved! View or edit it in My Farm.');
  };

  const handleModalPublish = (draft: PostComposerDraft) => {
    const meta = getCategoryMeta(draft.category);
    if (draft.category === 'need_service') {
      createServiceReq({
        farmerName: lang === 'ta' ? 'விவசாயி' : 'Farmer',
        categoryCode: 'MACHINERY',
        subcategory: draft.title.trim(),
        description: draft.body.trim(),
        district: draft.geo.districtNameEn,
        taluk: draft.geo.talukNameEn || draft.geo.blockNameEn || draft.geo.districtNameEn,
        village: formatGeoSummary(draft.geo, 'en'),
        details: draft.specs,
        isEmergency: draft.specs.urgency === 'Emergency',
      });
    } else if (draft.category === 'ask_expert') {
      askQuestion(
        lang === 'ta' ? 'விவசாயி' : 'Farmer',
        draft.geo.districtNameEn,
        draft.specs.cropOrLivestock || 'Crop',
        `${draft.title.trim()} — ${draft.body.trim()}`
      );
    }
    addPost({
      postType: meta.legacyPostType,
      categoryKey: draft.category,
      status: 'PUBLISHED',
      ownerName: lang === 'ta' ? 'நீங்கள்' : 'You',
      title: draft.title.trim(),
      summary: draft.body.trim(),
      cropOrItem: draft.specs.cropName || draft.specs.productRequired || draft.specs.cropOrLivestock,
      quantity: draft.specs.quantity ? Number(draft.specs.quantity) : undefined,
      unit: draft.specs.unit || 'kg',
      userPostedPriceInr: draft.specs.price ? Number(draft.specs.price) : undefined,
      district: draft.geo.districtNameEn,
      talukOrBlock: draft.geo.blockNameEn || draft.geo.talukNameEn || draft.geo.districtNameEn,
      villageApprox: formatGeoSummary(draft.geo, 'en'),
      geo: draft.geo,
      scheduleDateTime: draft.scheduleDateTime,
      media: draft.media,
      specs: draft.specs,
    });
    setToast(lang === 'ta' ? 'உங்கள் பதிவு விவசாயிகள் ஊட்டத்தில் வெளியிடப்பட்டது!' : 'Post published to Farmer Community Feed!');
  };

  // Assemble Unified Farmer Feed from all existing live stores (zero duplication)
  const cards: UnifiedFeedCard[] = [];

  posts
    .filter((p) => p.status !== 'DRAFT')
    .forEach((p) => {
      const isTransport = p.postType.toLowerCase().includes('transport') || p.postType.toLowerCase().includes('vehicle');
      const isService = p.postType.toLowerCase().includes('service');
      const isJob = p.postType.toLowerCase().includes('worker') || p.categoryKey === 'employment';
      const isExpert = p.categoryKey === 'ask_expert';
      const isCommunity = p.categoryKey === 'community';
      cards.push({
        id: `post-${p.id}`,
        chip: isTransport
          ? 'transport'
          : isService
          ? 'services'
          : isJob
          ? 'jobs'
          : isExpert
          ? 'experts'
          : isCommunity
          ? 'community'
          : 'products',
        badgeLabel: p.postType,
        badgeColor: isTransport
          ? 'bg-teal-50 text-teal-800 border-teal-200'
          : 'bg-emerald-50 text-emerald-800 border-emerald-200',
        author: p.ownerName,
        location: p.villageApprox.includes(p.district) ? p.villageApprox : `${p.villageApprox}, ${p.district}`,
        postedAt: formatPostDateTime(p.createdAt),
        scheduleDateTime: p.scheduleDateTime ? formatPostDateTime(p.scheduleDateTime) : undefined,
        title: p.title,
        body: p.summary,
        meta: [
          ...(p.quantity ? [`Qty: ${p.quantity} ${p.unit || 'kg'}`] : []),
          ...(p.userPostedPriceInr ? [`Expected: ₹${p.userPostedPriceInr}/${p.unit || 'kg'}`] : []),
        ],
        primaryCta: isTransport ? 'Join Transport' : 'Contact Farmer',
        onPrimary: () => navigateTo(isTransport ? 'services' : 'messages', isTransport ? 'transport' : 'inbox'),
        secondaryCta: `Interested (${p.interestedCount})`,
        onSecondary: () => interactPost(p.id, 'interested'),
        isDemo: p.isDemo,
        exchangePostId: p.id,
        media: p.media,
      });
    });

  vehicles.forEach((v) => {
    cards.push({
      id: `veh-${v.id}`,
      chip: 'transport',
      badgeLabel: 'Shared Transport',
      badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
      author: v.providerName,
      location: `${v.originDistrict} → ${v.destinationMarket}`,
      postedAt: formatPostDateTime('2026-12-12T18:00:00+05:30'),
      scheduleDateTime: `Departure: ${formatPostDateTime(v.departureDate)}`,
      title: `Vehicle Available: ${v.originDistrict} to ${v.destinationMarket}`,
      body: `${v.vehicleType} with spare shared capacity for farmers travelling on the same route.`,
      meta: [
        `Available: ${v.availableCapacityKg}/${v.totalCapacityKg} kg`,
        `Est Cost: ₹${v.estCostPerKgInr}/kg`,
      ],
      primaryCta: 'Join Transport',
      onPrimary: () => navigateTo('market', 'exchange'),
      isDemo: v.isDemo,
    });
  });

  serviceProviders.slice(0, 3).forEach((sp) => {
    cards.push({
      id: `sp-${sp.id}`,
      chip: 'services',
      badgeLabel: sp.categoryCode,
      badgeColor: 'bg-rose-50 text-rose-900 border-rose-200',
      author: sp.name,
      location: `${sp.village}, ${sp.taluk} Taluk, ${sp.district}`,
      postedAt: formatPostDateTime('2026-12-12T17:30:00+05:30'),
      scheduleDateTime: sp.emergencyAvailable ? '24x7 Emergency Available' : 'Available Today (08:00 AM – 07:00 PM)',
      title: `${sp.subcategories[0] || sp.categoryCode} — ${sp.taluk}`,
      body: sp.pricingSummary,
      meta: [sp.farmVisit ? 'Farm Visit' : 'Centre Visit', sp.isFreeService ? 'FREE Service' : 'Paid'],
      primaryCta: sp.categoryCode === 'VETERINARY' ? 'Find Veterinary Help' : 'Request Service',
      onPrimary: () => navigateTo('services', 'all_services'),
      isDemo: sp.isDemoData,
    });
  });

  serviceReqs.forEach((sr) => {
    cards.push({
      id: `sr-${sr.id}`,
      chip: 'services',
      badgeLabel: `Service Needed · ${sr.categoryCode}`,
      badgeColor: 'bg-amber-50 text-amber-900 border-amber-200',
      author: sr.farmerName,
      location: `${sr.village}, ${sr.taluk} Taluk, ${sr.district}`,
      postedAt: formatPostDateTime(sr.createdAt),
      title: `${sr.subcategory} Required`,
      body: sr.description,
      meta: [`Status: ${sr.status}`],
      primaryCta: 'View Quotes / Respond',
      onPrimary: () => navigateTo('my_farm', 'activity'),
    });
  });

  jobs
    .filter((j) => j.moderationStatus === 'PUBLISHED')
    .forEach((j) => {
      cards.push({
        id: `job-${j.id}`,
        chip: 'jobs',
        badgeLabel: `Job · ${j.categoryCode}`,
        badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200',
        author: j.orgName,
        location: `${j.workLocation}, Dharmapuri (AC ${j.constituencyCode})`,
        postedAt: formatPostDateTime(j.createdAt),
        scheduleDateTime: `Apply By: ${formatPostDateTime(j.applicationDeadline)}`,
        title: `${j.designation} (${j.vacanciesCount} Vacancies)`,
        body: j.description,
        meta: [j.locationScope, j.employmentType],
        primaryCta: 'Apply / View Job',
        onPrimary: () => navigateTo('services', 'employment'),
      });
    });

  queries.forEach((q) => {
    cards.push({
      id: `q-${q.id}`,
      chip: 'experts',
      badgeLabel: 'Ask an Expert',
      badgeColor: 'bg-amber-50 text-amber-900 border-amber-200',
      author: q.farmerName,
      location: `${q.district}, Tamil Nadu`,
      postedAt: formatPostDateTime('2026-12-12T16:15:00+05:30'),
      scheduleDateTime: `${q.responses.length} Expert Reply`,
      title: q.question,
      body: q.responses[0]?.body || 'Awaiting agricultural expert guidance.',
      meta: [`Crop: ${q.cropName}`],
      primaryCta: 'Provide Advice / View',
      onPrimary: () => navigateTo('market', 'exchange'),
      isDemo: q.isDemo,
    });
  });

  PILOT_COMMUNITIES.slice(0, 2).forEach((c) => {
    cards.push({
      id: `com-${c.id}`,
      chip: 'community',
      badgeLabel: lang === 'ta' ? c.typeTa : c.typeEn,
      badgeColor: 'bg-slate-100 text-slate-800 border-slate-200',
      author: lang === 'ta' ? c.nameTa : c.nameEn,
      location: `${c.district}, Tamil Nadu`,
      postedAt: formatPostDateTime('2026-12-12T15:00:00+05:30'),
      scheduleDateTime: `${c.members} Members`,
      title: lang === 'ta' ? c.nameTa : c.nameEn,
      body: lang === 'ta' ? c.latestPostTa : c.latestPostEn,
      meta: [c.isOfficialPost ? 'Official Advisory' : 'Community Discussion'],
      primaryCta: 'Open Community',
      onPrimary: () => navigateTo('community', 'groups'),
      isDemo: true,
    });
  });

  VERIFIED_SCHEMES.slice(0, 2).forEach((s) => {
    cards.push({
      id: `sch-${s.id}`,
      chip: 'government',
      badgeLabel: 'Verified Govt Scheme',
      badgeColor: 'bg-rose-50 text-rose-900 border-rose-200',
      author: lang === 'ta' ? s.departmentTa : s.departmentEn,
      location: 'Tamil Nadu',
      postedAt: formatPostDateTime(s.verifiedOn),
      scheduleDateTime: `Deadline: ${s.deadline} (${s.daysLeft}d left)`,
      title: lang === 'ta' ? s.nameTa : s.nameEn,
      body: lang === 'ta' ? s.benefitTa : s.benefitEn,
      meta: [`Deadline: ${s.deadline}`, `Verified: ${s.verifiedOn}`],
      primaryCta: 'Check Eligibility',
      onPrimary: () => navigateTo('more', 'schemes'),
    });
  });

  const filteredCards = cards.filter((c) => {
    if (hiddenChips.includes(c.chip)) return false;
    if (chip !== 'for_you' && chip !== 'nearby' && c.chip !== chip) return false;
    if (chip === 'nearby' && district !== 'ALL') {
      if (!c.location.toLowerCase().includes(district.toLowerCase()) && c.location !== 'Tamil Nadu') return false;
    }
    if (globalSearch.trim()) {
      const q = globalSearch.trim().toLowerCase();
      const hay = `${c.title} ${c.body} ${c.author} ${c.location} ${c.badgeLabel}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const COMPOSER_BUTTONS: Array<{ id: ComposerAction; ta: string; en: string; icon: typeof Sprout }> = [
    { id: 'I Have Produce', ta: 'விளைபொருள் உள்ளது', en: 'I Have Produce', icon: Sprout },
    { id: 'I Need Products', ta: 'பொருள் தேவை', en: 'I Need Products', icon: Sprout },
    { id: 'I Need a Service', ta: 'சேவை தேவை', en: 'I Need a Service', icon: Wrench },
    { id: 'I Offer a Service', ta: 'சேவை வழங்குவேன்', en: 'I Offer a Service', icon: Wrench },
    { id: 'Transport', ta: 'பகிர்வு வாகனம்', en: 'Transport', icon: Truck },
    { id: 'Find Workers', ta: 'வேலை / ஆட்கள்', en: 'Find Workers', icon: Briefcase },
    { id: 'Ask an Expert', ta: 'நிபுணரிடம் கேள்', en: 'Ask an Expert', icon: HelpCircle },
    { id: 'Community Post', ta: 'சமூகப் பதிவு', en: 'Community Post', icon: Users },
  ];

  const CHIPS: Array<{ id: FeedChip; ta: string; en: string }> = [
    { id: 'for_you', ta: 'உங்களுக்காக', en: 'For You' },
    { id: 'nearby', ta: 'அருகில்', en: 'Nearby' },
    { id: 'products', ta: 'விளைபொருள்', en: 'Products' },
    { id: 'services', ta: 'சேவைகள்', en: 'Services' },
    { id: 'jobs', ta: 'வேலைகள்', en: 'Jobs' },
    { id: 'transport', ta: 'போக்குவரத்து', en: 'Transport' },
    { id: 'experts', ta: 'நிபுணர்கள்', en: 'Experts' },
    { id: 'community', ta: 'குழுக்கள்', en: 'Community' },
    { id: 'government', ta: 'அரசு திட்டம்', en: 'Government' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Main Single-Column Feed (Centre) */}
      <div className="lg:col-span-8 space-y-4">
        {/* Feed Intro & Location Scope */}
        <section className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              விவசாயிகள் வலையமைப்பு | Farmer Community
            </h1>
            <p className="text-xs text-slate-600 inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-rose-900" />
              {district === 'KRISHNAGIRI' ? 'Krishnagiri · Hosur' : 'Dharmapuri · Nallampalli'}
            </p>
          </div>
          <div className="flex flex-wrap gap-1 text-[11px]">
            {(
              [
                ['VILLAGE', 'My Village'],
                ['TALUK', 'My Taluk'],
                ['DISTRICT', 'My District'],
                ['TAMIL_NADU', 'Tamil Nadu'],
              ] as Array<[LocationScopeFilter, string]>
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLocationScope(k)}
                className={`rounded-full px-2.5 py-1 font-bold cursor-pointer ${
                  locationScope === k ? 'bg-rose-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </section>

        {/* Facebook-Style Create Post Composer Trigger (Opens Popup CreatePostModal) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openComposer('sell_produce')}
              className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs sm:text-sm text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              {lang === 'ta'
                ? 'மற்ற விவசாயிகளுடன் எதைப் பகிர விரும்புகிறீர்கள்?'
                : 'What do you want to share with other farmers?'}
            </button>
            <button
              type="button"
              onClick={handleVoiceFill}
              aria-label="Tamil Voice Post"
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-900 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer shrink-0"
            >
              <Mic className="h-4 w-4 text-amber-200" />
              <span className="hidden sm:inline">{lang === 'ta' ? 'பேசிப் பதிவிடு' : 'Voice'}</span>
            </button>
          </div>

          {/* 8 Large Composer Action Buttons — Each Opens CreatePostModal with Preselected Category */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {COMPOSER_BUTTONS.map((btn) => {
              const Icon = btn.icon;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => openComposer(ACTION_TO_CATEGORY[btn.id])}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-bold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-950 cursor-pointer transition-colors"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-rose-800" />
                  <span className="truncate">{lang === 'ta' ? btn.ta : btn.en}</span>
                </button>
              );
            })}
          </div>

          <CreatePostModal
            open={modalOpen}
            initialCategory={modalCategory}
            editingDraft={voicePrefillDraft}
            onClose={() => setModalOpen(false)}
            onSaveDraft={handleModalSaveDraft}
            onPublish={handleModalPublish}
          />

          {toast && (
            <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-900">
              {toast}
            </p>
          )}
        </section>

        {/* Horizontal Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CHIPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChip(c.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                chip === c.id
                  ? 'bg-rose-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-rose-300 hover:text-rose-900'
              }`}
            >
              {lang === 'ta' ? c.ta : c.en}
            </button>
          ))}
          {hiddenChips.length > 0 && (
            <button
              type="button"
              onClick={() => setHiddenChips([])}
              className="shrink-0 rounded-full bg-amber-100 px-3 py-1.5 text-[11px] font-bold text-amber-900 cursor-pointer"
            >
              Restore Hidden ({hiddenChips.length})
            </button>
          )}
        </div>

        {/* Social Feed Cards */}
        <div className="space-y-3">
          {filteredCards.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
              No feed posts match your current filter. Try switching to "For You" or publishing a new post above.
            </div>
          ) : (
            filteredCards.map((card) => {
              const isSaved = savedIds.includes(card.id);
              return (
                <article key={card.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900">
                        {card.author.replace('[DEMO]', '').trim().slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-900">{card.author}</p>
                        <p className="truncate text-[11px] text-slate-500 inline-flex items-center gap-1">
                          <CalendarClock className="h-3 w-3 text-slate-400 shrink-0" />
                          {card.postedAt}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${card.badgeColor}`}>
                        {card.badgeLabel}
                      </span>
                      {card.isDemo && (
                        <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-900">DEMO</span>
                      )}
                    </div>
                  </div>

                  {/* Clear Date/Time + Location Bar with Interactive Area Map Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px]">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-700">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <MapPin className="h-3.5 w-3.5 text-rose-900 shrink-0" />
                        {card.location}
                      </span>
                      {card.scheduleDateTime && (
                        <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
                          <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                          {card.scheduleDateTime}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMapIds((prev) =>
                          prev.includes(card.id) ? prev.filter((x) => x !== card.id) : [...prev, card.id]
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2 py-0.5 text-[10px] font-bold text-rose-900 hover:bg-rose-50 cursor-pointer"
                    >
                      <Map className="h-3 w-3" />
                      {openMapIds.includes(card.id)
                        ? lang === 'ta'
                          ? 'வரைபடம் மறை'
                          : 'Hide Map'
                        : lang === 'ta'
                          ? 'இட வரைபடம்'
                          : 'Location Map'}
                    </button>
                  </div>

                  {openMapIds.includes(card.id) && (
                    <LocationMapPreview locationText={card.location} lang={lang} />
                  )}

                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-slate-900">{card.title}</h2>
                    <div className="mt-1">{renderSafeFormattedText(card.body)}</div>
                  </div>

                  {card.media && card.media.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {card.media.map((m) => (
                        <div key={m.id} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                          {m.kind === 'image' ? (
                            <img src={m.dataUrl} alt={m.caption || m.name} className="max-h-56 w-full object-cover" />
                          ) : (
                            <video src={m.dataUrl} controls className="max-h-56 w-full object-cover" />
                          )}
                          {m.caption && <p className="px-2 py-1 text-[11px] text-slate-600 bg-white">{m.caption}</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  {card.meta.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {card.meta.map((m) => (
                        <span key={m} className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-800">
                          {m}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={card.onPrimary}
                        className="rounded-xl bg-rose-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer"
                      >
                        {card.primaryCta}
                      </button>
                      {card.secondaryCta && card.onSecondary && (
                        <button
                          type="button"
                          onClick={card.onSecondary}
                          className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-900 cursor-pointer"
                        >
                          <ThumbsUp className="h-3 w-3" /> {card.secondaryCta}
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-slate-500">
                      <button
                        type="button"
                        aria-label="Save post"
                        onClick={() =>
                          setSavedIds((prev) => (prev.includes(card.id) ? prev.filter((x) => x !== card.id) : [...prev, card.id]))
                        }
                        className={`rounded-lg p-1.5 cursor-pointer ${isSaved ? 'bg-emerald-50 text-emerald-700' : 'hover:bg-slate-100'}`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Share post"
                        onClick={() => setToast('Link copied for sharing with farmers.')}
                        className="rounded-lg p-1.5 hover:bg-slate-100 cursor-pointer"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Hide category"
                        title={`Hide ${card.chip}`}
                        onClick={() => setHiddenChips((prev) => [...prev, card.chip])}
                        className="rounded-lg p-1.5 hover:bg-slate-100 cursor-pointer"
                      >
                        <EyeOff className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Report post"
                        onClick={() => setToast('Post flagged for community moderation.')}
                        className="rounded-lg p-1.5 hover:bg-amber-50 hover:text-amber-800 cursor-pointer"
                      >
                        <Flag className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Desktop-Only Right Sidebar (Never forced onto mobile) */}
      <aside className="hidden lg:block lg:col-span-4 space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="flex items-center gap-2 text-teal-800 font-bold text-xs">
            <CloudRain className="h-4 w-4" /> DAMU Weather Advisory (Today)
          </div>
          <p className="text-xs text-slate-700">
            {lang === 'ta'
              ? 'தருமபுரி & கிருஷ்ணகிரி வட்டாரங்களில் அடுத்த 48 மணி நேரத்தில் லேசான மழைக்கு வாய்ப்பு. அறுவடை செய்த ராகியை பாதுகாக்கவும்.'
              : 'Light to moderate rainfall forecast over Dharmapuri & Krishnagiri in 48 hrs. Protect harvested ragi and groundnut lots.'}
          </p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 space-y-2">
          <div className="flex items-center gap-2 text-rose-900 font-bold text-xs">
            <Bot className="h-4 w-4" /> Ask Uzhavar AI
          </div>
          <p className="text-xs text-slate-700">
            Grounded Tamil/English answers on schemes, weather, and document checklists.
          </p>
          <button
            type="button"
            onClick={() => setAiModalOpen(true)}
            className="w-full rounded-xl bg-rose-900 py-2 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer"
          >
            {lang === 'ta' ? 'உழவர் AI-யிடம் கேள்' : 'Open Uzhavar AI Assistant'}
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 text-xs">
          <h3 className="font-bold text-slate-900">Quick Access</h3>
          <div className="grid grid-cols-2 gap-1.5">
            <button type="button" onClick={() => navigateTo('services', 'legal')} className="rounded-xl border border-slate-200 bg-slate-50 p-2 font-semibold text-slate-800 hover:border-rose-300 cursor-pointer">Legal Aid (15100)</button>
            <button type="button" onClick={() => navigateTo('more', 'schemes')} className="rounded-xl border border-slate-200 bg-slate-50 p-2 font-semibold text-slate-800 hover:border-rose-300 cursor-pointer">Govt Schemes</button>
            <button type="button" onClick={() => navigateTo('services', 'employment')} className="rounded-xl border border-slate-200 bg-slate-50 p-2 font-semibold text-slate-800 hover:border-rose-300 cursor-pointer">Farm Jobs</button>
            <button type="button" onClick={() => navigateTo('market', 'fpo')} className="rounded-xl border border-slate-200 bg-slate-50 p-2 font-semibold text-slate-800 hover:border-rose-300 cursor-pointer">FPO Market</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
