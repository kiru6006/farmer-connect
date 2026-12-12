import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  Briefcase,
  Building2,
  Droplets,
  Edit3,
  FileText,
  Gavel,
  Layers,
  MapPin,
  Plus,
  Scale,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Trash2,
  Users,
  Wrench,
} from 'lucide-react';
import { CreatePostModal } from '../../components/CreatePostModal/CreatePostModal';
import {
  getCategoryMeta,
  type PostComposerDraft,
} from '../../components/CreatePostModal/postComposerConfig';
import {
  formatGeoSummary,
  TN_38_DISTRICTS,
  TN_DEVELOPMENT_BLOCKS,
  TN_HABITATIONS,
  TN_TALUKS,
  TN_URBAN_LOCAL_BODIES,
  TN_VILLAGE_PANCHAYATS,
} from '../../data/tnGeoMaster';
import { canAccessTechnicalDocs } from '../../lib/navigationMap';
import { useAppStore } from '../../store/useAppStore';
import { useEmploymentStore } from '../../store/useEmploymentStore';
import { useExchangeStore } from '../../store/useExchangeStore';
import { useLegalStore } from '../../store/useLegalStore';
import { useServicesStore } from '../../store/useServicesStore';
import { AiLivestockModule } from '../ai-livestock/AiLivestockModule';
import { ArchitectureModule } from '../architecture/ArchitectureModule';
import { CommunitiesModule } from '../communities/CommunitiesModule';
import { DirectoryModule } from '../directory/DirectoryModule';
import { EmploymentModule } from '../employment/EmploymentModule';
import { UzhavarExchangeModule } from '../exchange/UzhavarExchangeModule';
import { GrievancesModule } from '../grievances/GrievancesModule';
import { HomeModule } from '../home/HomeModule';
import { LegalServicesModule } from '../legal/LegalServicesModule';
import { MarketplaceWaterModule } from '../marketplace/MarketplaceWaterModule';
import { SchemesModule } from '../schemes/SchemesModule';
import { FarmerServicesModule } from '../services/FarmerServicesModule';

export function MarketHub() {
  const { lang, subView } = useAppStore();
  const [tab, setTab] = useState<'exchange' | 'fpo'>(subView === 'fpo' ? 'fpo' : 'exchange');

  useEffect(() => {
    if (subView === 'fpo') setTab('fpo');
    else if (subView === 'exchange' || subView === 'produce') setTab('exchange');
  }, [subView]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-2 text-xs">
        <button
          type="button"
          onClick={() => setTab('exchange')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold cursor-pointer ${
            tab === 'exchange' ? 'bg-rose-900 text-white' : 'text-slate-700 hover:bg-rose-50'
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          {lang === 'ta' ? 'விளைபொருள், விதைகள் & போக்குவரத்து' : 'Produce, Buyers, Seeds & Transport'}
        </button>
        <button
          type="button"
          onClick={() => setTab('fpo')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold cursor-pointer ${
            tab === 'fpo' ? 'bg-rose-900 text-white' : 'text-slate-700 hover:bg-rose-50'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          {lang === 'ta' ? 'FPO மொத்த சந்தை & நீர் பதிவேடு' : 'FPO Bulk Marketplace & Water'}
        </button>
      </div>

      {tab === 'exchange' ? <UzhavarExchangeModule /> : <MarketplaceWaterModule />}
    </div>
  );
}

export function ServicesHub() {
  const { lang, subView } = useAppStore();
  const [tab, setTab] = useState<'all_services' | 'legal' | 'employment'>(
    subView === 'legal' ? 'legal' : subView === 'employment' ? 'employment' : 'all_services'
  );

  useEffect(() => {
    if (subView === 'legal') setTab('legal');
    else if (subView === 'employment') setTab('employment');
    else if (subView === 'all_services') setTab('all_services');
  }, [subView]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-2 text-xs">
        <button
          type="button"
          onClick={() => setTab('all_services')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold cursor-pointer ${
            tab === 'all_services' ? 'bg-rose-900 text-white' : 'text-slate-700 hover:bg-rose-50'
          }`}
        >
          <Wrench className="h-3.5 w-3.5" />
          {lang === 'ta' ? 'விவசாய சேவைகள் (இயந்திரம்/கால்நடை/ஆழ்துளை)' : 'All Farmer Services (Machinery, Vet, Borewell)'}
        </button>
        <button
          type="button"
          onClick={() => setTab('employment')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold cursor-pointer ${
            tab === 'employment' ? 'bg-rose-900 text-white' : 'text-slate-700 hover:bg-rose-50'
          }`}
        >
          <Briefcase className="h-3.5 w-3.5" />
          {lang === 'ta' ? 'வேலைவாய்ப்பு & தொழிலாளர்கள்' : 'Farm Labour & Employment'}
        </button>
        <button
          type="button"
          onClick={() => setTab('legal')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold cursor-pointer ${
            tab === 'legal' ? 'bg-rose-900 text-white' : 'text-slate-700 hover:bg-rose-50'
          }`}
        >
          <Gavel className="h-3.5 w-3.5" />
          {lang === 'ta' ? 'சட்ட உதவி & இழப்பீடு' : 'Legal & Compensation Aid'}
        </button>
      </div>

      {tab === 'all_services' && <FarmerServicesModule />}
      {tab === 'employment' && <EmploymentModule />}
      {tab === 'legal' && <LegalServicesModule />}
    </div>
  );
}

export function CommunityHub() {
  return <CommunitiesModule />;
}

export function MyFarmHub() {
  const { lang, navigateTo } = useAppStore();
  const { posts, produceLots, addPost, updatePost, publishDraft, deletePost } = useExchangeStore();
  const { requests: serviceRequests } = useServicesStore();
  const { seekers, applications } = useEmploymentStore();
  const { requests: legalCases } = useLegalStore();

  const [tab, setTab] = useState<'activity' | 'records' | 'support'>('activity');
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState<PostComposerDraft | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const myDrafts = posts.filter((p) => p.status === 'DRAFT');
  const myPublished = posts.filter((p) => p.status !== 'DRAFT');

  const openEditForPost = (p: (typeof posts)[number]) => {
    const fallbackDistrict =
      TN_38_DISTRICTS.find((d) => d.nameEn.toLowerCase() === p.district.toLowerCase()) ||
      TN_38_DISTRICTS.find((d) => d.id === 'TN-D-DHARMAPURI')!;
    setEditingPostId(p.id);
    setEditingDraft({
      id: p.id,
      category: p.categoryKey || 'sell_produce',
      title: p.title,
      body: p.summary,
      scheduleDateTime: p.scheduleDateTime || '2026-12-16T08:00',
      geo: p.geo || {
        areaType: 'RURAL',
        districtId: fallbackDistrict.id,
        districtNameEn: fallbackDistrict.nameEn,
        districtNameTa: fallbackDistrict.nameTa,
        approxLat: fallbackDistrict.approxLat,
        approxLng: fallbackDistrict.approxLng,
      },
      media: p.media || [],
      specs: p.specs || {
        cropName: p.cropOrItem || '',
        quantity: p.quantity ? String(p.quantity) : '',
        price: p.userPostedPriceInr ? String(p.userPostedPriceInr) : '',
        unit: p.unit || 'kg',
      },
      contactPref: 'CALL_AFTER_CONSENT',
    });
    setComposerOpen(true);
  };

  const handleSaveDraft = (d: PostComposerDraft) => {
    const meta = getCategoryMeta(d.category);
    if (editingPostId) {
      updatePost(editingPostId, {
        postType: meta.legacyPostType,
        categoryKey: d.category,
        status: 'DRAFT',
        title: d.title.trim() || `${meta.labelEn} Draft`,
        summary: d.body.trim(),
        district: d.geo.districtNameEn,
        villageApprox: formatGeoSummary(d.geo, 'en'),
        geo: d.geo,
        scheduleDateTime: d.scheduleDateTime,
        media: d.media,
        specs: d.specs,
      });
    } else {
      addPost({
        postType: meta.legacyPostType,
        categoryKey: d.category,
        status: 'DRAFT',
        ownerName: lang === 'ta' ? 'நீங்கள்' : 'You',
        title: d.title.trim() || `${meta.labelEn} Draft`,
        summary: d.body.trim(),
        district: d.geo.districtNameEn,
        talukOrBlock: d.geo.blockNameEn || d.geo.talukNameEn || d.geo.districtNameEn,
        villageApprox: formatGeoSummary(d.geo, 'en'),
        geo: d.geo,
        scheduleDateTime: d.scheduleDateTime,
        media: d.media,
        specs: d.specs,
      });
    }
    setEditingPostId(null);
    setEditingDraft(null);
  };

  const handlePublish = (d: PostComposerDraft) => {
    const meta = getCategoryMeta(d.category);
    if (editingPostId) {
      updatePost(editingPostId, {
        postType: meta.legacyPostType,
        categoryKey: d.category,
        status: 'PUBLISHED',
        title: d.title.trim(),
        summary: d.body.trim(),
        district: d.geo.districtNameEn,
        villageApprox: formatGeoSummary(d.geo, 'en'),
        geo: d.geo,
        scheduleDateTime: d.scheduleDateTime,
        media: d.media,
        specs: d.specs,
      });
    } else {
      addPost({
        postType: meta.legacyPostType,
        categoryKey: d.category,
        status: 'PUBLISHED',
        ownerName: lang === 'ta' ? 'நீங்கள்' : 'You',
        title: d.title.trim(),
        summary: d.body.trim(),
        district: d.geo.districtNameEn,
        talukOrBlock: d.geo.blockNameEn || d.geo.talukNameEn || d.geo.districtNameEn,
        villageApprox: formatGeoSummary(d.geo, 'en'),
        geo: d.geo,
        scheduleDateTime: d.scheduleDateTime,
        media: d.media,
        specs: d.specs,
      });
    }
    setEditingPostId(null);
    setEditingDraft(null);
  };

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-rose-200 bg-white p-4">
        <h1 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <Sprout className="h-5 w-5 text-rose-900" />
          {lang === 'ta' ? 'என் பண்ணை — தனிப்பட்ட பணியிடம்' : 'My Farm — Personal Workspace'}
        </h1>
        <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
          {(
            [
              ['activity', 'என் செயல்பாடுகள்', 'My Activity'],
              ['records', 'என் பதிவுகள் & கால்நடை', 'My Records & Livestock'],
              ['support', 'என் சட்ட & அரசு உதவி', 'My Support & Cases'],
            ] as const
          ).map(([id, ta, en]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-xl px-3.5 py-2 font-bold cursor-pointer ${
                tab === id ? 'bg-rose-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-rose-50'
              }`}
            >
              {lang === 'ta' ? ta : en}
            </button>
          ))}
        </div>
      </section>

      {tab === 'activity' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <button type="button" onClick={() => navigateTo('market', 'exchange')} className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-rose-300 cursor-pointer">
              <p className="text-slate-500 font-semibold">My Feed Posts & Produce</p>
              <p className="mt-1 text-2xl font-bold text-rose-950">{posts.length + produceLots.length}</p>
              <p className="mt-1 text-[11px] font-bold text-rose-900">Manage Listings →</p>
            </button>
            <button type="button" onClick={() => navigateTo('services', 'all_services')} className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-rose-300 cursor-pointer">
              <p className="text-slate-500 font-semibold">My Service Requests & Bookings</p>
              <p className="mt-1 text-2xl font-bold text-rose-950">{serviceRequests.length}</p>
              <p className="mt-1 text-[11px] font-bold text-rose-900">Compare Quotes →</p>
            </button>
            <button type="button" onClick={() => navigateTo('services', 'employment')} className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-rose-300 cursor-pointer">
              <p className="text-slate-500 font-semibold">My Job Profiles & Applications</p>
              <p className="mt-1 text-2xl font-bold text-rose-950">{seekers.length + applications.length}</p>
              <p className="mt-1 text-[11px] font-bold text-rose-900">Track Status →</p>
            </button>
            <button type="button" onClick={() => navigateTo('messages', 'inbox')} className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-rose-300 cursor-pointer">
              <p className="text-slate-500 font-semibold">Messages & DPDP Privacy</p>
              <p className="mt-1 text-sm font-bold text-emerald-800">Private & Encrypted</p>
              <p className="mt-1 text-[11px] font-bold text-rose-900">Open Messages / Export →</p>
            </button>
          </div>

          {/* My Drafts & Published Posts Management */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900">
                {lang === 'ta' ? 'என் பதிவுகள் & வரைவுகள்' : 'My Posts & Drafts'} ({myDrafts.length} drafts · {myPublished.length} published)
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditingPostId(null);
                  setEditingDraft(null);
                  setComposerOpen(true);
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-rose-900 px-3 py-1.5 font-bold text-white hover:bg-rose-800 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> {lang === 'ta' ? 'புதிய பதிவு' : 'Create Post'}
              </button>
            </div>

            {myDrafts.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800">Saved Drafts</p>
                {myDrafts.map((d) => (
                  <div key={d.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                    <div>
                      <p className="font-bold text-slate-900">{d.title}</p>
                      <p className="text-[11px] text-slate-600">{d.postType} · {d.villageApprox}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditForPost(d)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 cursor-pointer"
                      >
                        <Edit3 className="h-3 w-3" /> Continue Editing
                      </button>
                      <button
                        type="button"
                        onClick={() => publishDraft(d.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 font-bold text-white cursor-pointer"
                      >
                        <Send className="h-3 w-3" /> Publish
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(d.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2 py-1 font-bold text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Published Posts</p>
              {myPublished.slice(0, 6).map((p) => (
                <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <div>
                    <p className="font-bold text-slate-900">{p.title}</p>
                    <p className="text-[11px] text-slate-600">{p.postType} · {p.villageApprox}, {p.district}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditForPost(p)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                    {confirmDeleteId === p.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deletePost(p.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-lg bg-red-600 px-2 py-1 font-bold text-white cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-slate-300 bg-white px-2 py-1 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(p.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2 py-1 font-bold text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <CreatePostModal
            open={composerOpen}
            editingDraft={editingDraft}
            onClose={() => {
              setComposerOpen(false);
              setEditingPostId(null);
              setEditingDraft(null);
            }}
            onSaveDraft={handleSaveDraft}
            onPublish={handlePublish}
          />
        </div>
      )}

      {tab === 'records' && <AiLivestockModule />}

      {tab === 'support' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <button type="button" onClick={() => navigateTo('services', 'legal')} className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-rose-300 cursor-pointer">
              <p className="font-bold text-slate-900">My Confidential Legal Cases</p>
              <p className="mt-1 text-xl font-bold text-rose-950">{legalCases.length}</p>
              <p className="mt-1 text-[11px] text-emerald-800">Private — hidden from public & admins</p>
            </button>
            <button type="button" onClick={() => navigateTo('more', 'grievances')} className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-rose-300 cursor-pointer">
              <p className="font-bold text-slate-900">My Government Grievances</p>
              <p className="mt-1 text-[11px] text-rose-900 font-bold">Track & Print Petition →</p>
            </button>
            <button type="button" onClick={() => navigateTo('more', 'schemes')} className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-rose-300 cursor-pointer">
              <p className="font-bold text-slate-900">My Scheme Eligibility</p>
              <p className="mt-1 text-[11px] text-rose-900 font-bold">Run Deterministic Matcher →</p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function MoreHub() {
  const { lang, subView, navigateTo, role } = useAppStore();
  const isTechOrAdmin = canAccessTechnicalDocs(role);

  if (subView && subView !== 'menu') {
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => navigateTo('more', 'menu')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {lang === 'ta' ? 'மேலும் பட்டியலுக்குத் திரும்பு' : 'Back to More Menu'}
        </button>
        {subView === 'schemes' && <SchemesModule />}
        {subView === 'grievances' && <GrievancesModule />}
        {subView === 'directory' && <DirectoryModule />}
        {subView === 'ai' && <AiLivestockModule />}
        {subView === 'home_brief' && <HomeModule />}
        {subView === 'water' && <MarketplaceWaterModule />}
        {subView === 'architecture' &&
          (isTechOrAdmin ? (
            <ArchitectureModule />
          ) : (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-semibold text-amber-900">
              Technical documentation & SDLC views are restricted to authorised Administrator / MLA roles (enable via Profile → Admin / Role Settings).
            </div>
          ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Government Support */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FileText className="h-4 w-4 text-rose-900" /> {lang === 'ta' ? 'அரசு நலத்திட்டங்கள் & குறைதீர்ப்பு' : 'Government Support'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button type="button" onClick={() => navigateTo('more', 'schemes')} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left font-bold hover:border-rose-300 cursor-pointer">Schemes & Eligibility Matcher</button>
            <button type="button" onClick={() => navigateTo('more', 'grievances')} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left font-bold hover:border-rose-300 cursor-pointer">Farmer Grievances & Mutual Aid</button>
          </div>
        </section>

        {/* Legal Support */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Scale className="h-4 w-4 text-rose-900" /> {lang === 'ta' ? 'சட்ட உதவி & இழப்பீடு' : 'Legal Support (NALSA 15100)'}
          </h2>
          <button type="button" onClick={() => navigateTo('services', 'legal')} className="w-full rounded-xl border border-rose-200 bg-rose-50/60 p-3 text-left font-bold text-rose-950 hover:bg-rose-50 cursor-pointer">
            Open Legal Services, Land Acquisition, Compensation Calculator & My Legal Cases →
          </button>
        </section>

        {/* People & Organisations */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="h-4 w-4 text-teal-700" /> {lang === 'ta' ? 'விவசாயிகள் & அமைப்புகள் அடைவு' : 'People & Organisations'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button type="button" onClick={() => navigateTo('more', 'directory')} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left font-bold hover:border-rose-300 cursor-pointer">Farmer Directory (DPDP Private)</button>
            <button type="button" onClick={() => navigateTo('market', 'exchange')} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left font-bold hover:border-rose-300 cursor-pointer">Agri Experts & Seed Nurseries</button>
          </div>
        </section>

        {/* Agricultural Intelligence */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Bot className="h-4 w-4 text-emerald-700" /> {lang === 'ta' ? 'வேளாண் நுண்ணறிவு & வானிலை' : 'Agricultural Intelligence'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button type="button" onClick={() => navigateTo('more', 'ai')} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-left font-bold hover:border-rose-300 cursor-pointer">Uzhavar AI & Livestock</button>
            <button type="button" onClick={() => navigateTo('more', 'home_brief')} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-left font-bold hover:border-rose-300 cursor-pointer">Weather & Market Prices</button>
            <button type="button" onClick={() => navigateTo('more', 'water')} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-left font-bold hover:border-rose-300 cursor-pointer flex items-center gap-1"><Droplets className="h-3.5 w-3.5 text-teal-700" /> Water Registry</button>
          </div>
        </section>
      </div>

      {/* Administration & Technical (Role-Protected — Hidden from Ordinary Farmers!) */}
      {isTechOrAdmin && (
        <section className="rounded-2xl border border-rose-200 bg-white p-4 space-y-2.5 text-xs">
          <h2 className="text-sm font-bold text-rose-950 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" /> Administration & Technical Documentation ({role})
          </h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => navigateTo('more', 'architecture')} className="inline-flex items-center gap-1.5 rounded-xl bg-rose-900 px-3.5 py-2 font-bold text-white cursor-pointer">
              <Layers className="h-3.5 w-3.5" /> SDLC, HLD, LLD & Multi-State Docs
            </button>
            <button type="button" onClick={() => navigateTo('services', 'employment')} className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 font-bold text-slate-800 cursor-pointer">
              MLA Employment Dashboard
            </button>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
            <p className="font-bold text-slate-800 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-rose-800" />
              TN Geographic Master Status (Dual Hierarchy · Revenue vs Local Government)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center">
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <p className="text-[10px] text-slate-500">Districts</p>
                <p className="text-sm font-bold text-emerald-800">{TN_38_DISTRICTS.length} / 38</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <p className="text-[10px] text-slate-500">Revenue Taluks</p>
                <p className="text-sm font-bold text-slate-900">{TN_TALUKS.length}</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <p className="text-[10px] text-slate-500">Dev. Blocks</p>
                <p className="text-sm font-bold text-slate-900">{TN_DEVELOPMENT_BLOCKS.length}</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <p className="text-[10px] text-slate-500">V. Panchayats</p>
                <p className="text-sm font-bold text-slate-900">{TN_VILLAGE_PANCHAYATS.length}</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <p className="text-[10px] text-slate-500">Habitations</p>
                <p className="text-sm font-bold text-slate-900">{TN_HABITATIONS.length}</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <p className="text-[10px] text-slate-500">Urban ULBs</p>
                <p className="text-sm font-bold text-slate-900">{TN_URBAN_LOCAL_BODIES.length}</p>
              </div>
            </div>
            <p className="text-[10px] text-amber-800">
              Bulk official LGD / TN RDPR CSV import pending for full 12,525 village panchayats across non-pilot districts (use apps/api/scripts/validate_geo_master.py).
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
