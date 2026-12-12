import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Eye,
  MapPin,
  Save,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { formatPostDateTime } from '../LocationMapPreview';
import { LocationSelector } from '../LocationSelector';
import { formatGeoSummary, TN_38_DISTRICTS, type GeoSelectionValue } from '../../data/tnGeoMaster';
import { useAppStore } from '../../store/useAppStore';
import { MediaUploader } from './MediaUploader';
import {
  getCategoryMeta,
  POST_CATEGORIES,
  validatePostDraft,
  type PostCategoryKey,
  type PostComposerDraft,
} from './postComposerConfig';
import { renderSafeFormattedText, RichTextEditor } from './RichTextEditor';

interface CreatePostModalProps {
  open: boolean;
  initialCategory?: PostCategoryKey;
  editingDraft?: PostComposerDraft | null;
  onClose: () => void;
  onSaveDraft: (draft: PostComposerDraft) => void;
  onPublish: (draft: PostComposerDraft) => void;
}

function createDefaultGeo(districtKey: string): GeoSelectionValue {
  const match =
    TN_38_DISTRICTS.find((d) => d.nameEn.toUpperCase() === districtKey.toUpperCase()) ||
    TN_38_DISTRICTS.find((d) => d.id === 'TN-D-DHARMAPURI') ||
    TN_38_DISTRICTS[0];
  return {
    areaType: 'RURAL',
    districtId: match.id,
    districtNameEn: match.nameEn,
    districtNameTa: match.nameTa,
    approxLat: match.approxLat,
    approxLng: match.approxLng,
  };
}

function buildInitialDraft(category: PostCategoryKey, districtKey: string): PostComposerDraft {
  return {
    category,
    title: '',
    body: '',
    scheduleDateTime: '2026-12-16T08:00',
    geo: createDefaultGeo(districtKey),
    media: [],
    specs: {
      unit: 'kg',
      priceUnit: 'per kg',
      grade: 'Grade A',
      farmingMethod: 'Conventional',
      negotiable: 'Yes',
      deliveryPref: 'Farm Pickup / Delivery',
      serviceCategory: 'Machinery Rental',
      urgency: 'Normal',
      transportMode: 'Need Transport',
    },
    contactPref: 'CALL_AFTER_CONSENT',
  };
}

export function CreatePostModal({
  open,
  initialCategory = 'sell_produce',
  editingDraft,
  onClose,
  onSaveDraft,
  onPublish,
}: CreatePostModalProps) {
  const { lang, district } = useAppStore();
  const [draft, setDraft] = useState<PostComposerDraft>(() =>
    editingDraft ? editingDraft : buildInitialDraft(initialCategory, district)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [showUnsavedWarn, setShowUnsavedWarn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(editingDraft ? editingDraft : buildInitialDraft(initialCategory, district));
      setErrors({});
      setDirty(false);
      setShowUnsavedWarn(false);
      setIsSubmitting(false);
      setMobileView('edit');
    }
  }, [open, initialCategory, editingDraft, district]);

  if (!open) return null;

  const meta = getCategoryMeta(draft.category);

  const updateField = <K extends keyof PostComposerDraft>(key: K, val: PostComposerDraft[K]) => {
    setDirty(true);
    setDraft((prev) => ({ ...prev, [key]: val }));
  };

  const updateSpec = (key: string, val: string) => {
    setDirty(true);
    setDraft((prev) => ({ ...prev, specs: { ...prev.specs, [key]: val } }));
  };

  const handleCategorySwitch = (nextCat: PostCategoryKey) => {
    setDirty(true);
    setErrors({});
    // Safely clear category-specific specs while preserving title/body/geo/media
    setDraft((prev) => ({
      ...prev,
      category: nextCat,
      specs: {
        unit: 'kg',
        priceUnit: 'per kg',
        grade: 'Grade A',
        farmingMethod: 'Conventional',
        negotiable: 'Yes',
        deliveryPref: 'Farm Pickup / Delivery',
        serviceCategory: 'Machinery Rental',
        urgency: 'Normal',
        transportMode: 'Need Transport',
      },
    }));
  };

  const requestClose = () => {
    if (dirty && (draft.title.trim() || draft.body.trim())) {
      setShowUnsavedWarn(true);
      return;
    }
    onClose();
  };

  const handleDraftSave = () => {
    onSaveDraft(draft);
    setDirty(false);
    onClose();
  };

  const handlePublishClick = () => {
    if (isSubmitting) return; // Double-click guard
    const validationErrors = validatePostDraft(draft);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMobileView('edit');
      return;
    }
    setIsSubmitting(true);
    onPublish(draft);
    setDirty(false);
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 120);
  };

  // Build concise preview chips from current category specs
  const previewChips: string[] = [];
  if (draft.category === 'sell_produce' || draft.category === 'sell_farm_products') {
    if (draft.specs.cropName) previewChips.push(draft.specs.cropName);
    if (draft.specs.quantity) previewChips.push(`${draft.specs.quantity} ${draft.specs.unit || 'kg'}`);
    if (draft.specs.price) previewChips.push(`₹${draft.specs.price} ${draft.specs.priceUnit || ''}`);
    if (draft.specs.grade) previewChips.push(draft.specs.grade);
    if (draft.specs.farmingMethod) previewChips.push(draft.specs.farmingMethod);
  } else if (draft.category === 'buy_products') {
    if (draft.specs.productRequired) previewChips.push(draft.specs.productRequired);
    if (draft.specs.quantity) previewChips.push(`Need: ${draft.specs.quantity} ${draft.specs.unit || 'kg'}`);
    if (draft.specs.budget) previewChips.push(`Budget: ₹${draft.specs.budget}`);
  } else if (draft.category === 'offer_service' || draft.category === 'need_service') {
    if (draft.specs.serviceCategory) previewChips.push(draft.specs.serviceCategory);
    if (draft.specs.price) previewChips.push(`₹${draft.specs.price}`);
    if (draft.specs.urgency) previewChips.push(`Priority: ${draft.specs.urgency}`);
  } else if (draft.category === 'employment') {
    if (draft.specs.workersCount) previewChips.push(`Workers: ${draft.specs.workersCount}`);
    if (draft.specs.wage) previewChips.push(`Wage: ${draft.specs.wage}`);
    if (draft.specs.duration) previewChips.push(draft.specs.duration);
  } else if (draft.category === 'transport') {
    if (draft.specs.transportMode) previewChips.push(draft.specs.transportMode);
    if (draft.specs.destination) previewChips.push(`To: ${draft.specs.destination}`);
    if (draft.specs.capacity) previewChips.push(`${draft.specs.capacity} kg`);
  } else if (draft.category === 'ask_expert') {
    if (draft.specs.cropOrLivestock) previewChips.push(draft.specs.cropOrLivestock);
    if (draft.specs.symptoms) previewChips.push(draft.specs.symptoms);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Create a Post"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 sm:p-4"
    >
      <div className="flex h-full sm:h-auto sm:max-h-[92vh] w-full max-w-5xl flex-col bg-white sm:rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-rose-950 px-4 py-3 text-white">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold">
                {editingDraft
                  ? lang === 'ta'
                    ? 'பதிவைத் திருத்து'
                    : 'Edit Post'
                  : lang === 'ta'
                  ? 'புதிய பதிவு உருவாக்கு'
                  : 'Create a Post'}
              </h2>
              <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-bold text-rose-950">
                {lang === 'ta' ? meta.labelTa : meta.labelEn}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-rose-100">
              {lang === 'ta' ? meta.instructionTa : meta.instructionEn}
            </p>
          </div>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close composer"
            className="rounded-lg p-1.5 text-rose-100 hover:bg-rose-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Unsaved Changes Warning Banner */}
        {showUnsavedWarn && (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-950">
            <span className="font-semibold">
              {lang === 'ta'
                ? 'சேமிக்கப்படாத மாற்றங்கள் உள்ளன. வரைவாகச் சேமிக்கவா அல்லது மூடவா?'
                : 'You have unsaved changes. Save as draft or discard?'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDraftSave}
                className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                {lang === 'ta' ? 'வரைவாகச் சேமி' : 'Save Draft'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                {lang === 'ta' ? 'மாற்றங்களை விடு' : 'Discard'}
              </button>
              <button
                type="button"
                onClick={() => setShowUnsavedWarn(false)}
                className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-semibold cursor-pointer"
              >
                {lang === 'ta' ? 'தொடர்' : 'Keep Editing'}
              </button>
            </div>
          </div>
        )}

        {/* Mobile Edit / Preview Switcher */}
        <div className="flex lg:hidden border-b border-slate-200 bg-slate-50 px-3 py-1.5 gap-2">
          <button
            type="button"
            onClick={() => setMobileView('edit')}
            className={`flex-1 rounded-lg py-1.5 text-xs font-bold cursor-pointer ${
              mobileView === 'edit' ? 'bg-rose-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {lang === 'ta' ? 'விவரங்கள்' : 'Edit Post'}
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`flex-1 rounded-lg py-1.5 text-xs font-bold cursor-pointer inline-flex items-center justify-center gap-1 ${
              mobileView === 'preview' ? 'bg-rose-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            <Eye className="h-3.5 w-3.5" /> {lang === 'ta' ? 'முன்னோட்டம்' : 'Live Preview'}
          </button>
        </div>

        {/* Main 2-Column Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Form Column */}
          <div
            className={`lg:col-span-7 p-4 space-y-4 border-r border-slate-200 ${
              mobileView === 'preview' ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* 1. Post Type Selector */}
            <div>
              <p className="text-xs font-bold text-slate-700 mb-2">
                {lang === 'ta' ? '1. பதிவு வகையைத் தேர்ந்தெடுக்கவும்' : '1. Choose Post Category'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {POST_CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => handleCategorySwitch(cat.key)}
                    className={`rounded-xl border p-2 text-left transition-all cursor-pointer ${
                      draft.category === cat.key
                        ? 'border-rose-800 bg-rose-50 ring-1 ring-rose-700'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900 leading-tight">
                      {lang === 'ta' ? cat.labelTa : cat.labelEn}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                      {lang === 'ta' ? cat.descTa : cat.descEn}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Title & Schedule */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  {lang === 'ta' ? 'தலைப்பு *' : 'Post Title *'}
                </label>
                <input
                  value={draft.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder={lang === 'ta' ? 'தெளிவான தலைப்பு எழுதவும்...' : 'Clear, informative title...'}
                  className={`w-full rounded-lg border px-3 py-2 text-xs ${
                    errors.title ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                  }`}
                />
                {errors.title && (
                  <p className="mt-0.5 text-[11px] text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {errors.title}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  {lang === 'ta' ? 'தேதி & நேரம்' : 'Date & Time'}
                </label>
                <input
                  type="datetime-local"
                  value={draft.scheduleDateTime}
                  onChange={(e) => updateField('scheduleDateTime', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
            </div>

            {/* 3. Dynamic Category-Specific Fields */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
              <p className="text-xs font-bold text-slate-800">
                {lang === 'ta' ? '2. வகை சார்ந்த விவரங்கள்' : `2. ${meta.labelEn} Details`}
              </p>

              {(draft.category === 'sell_produce' || draft.category === 'sell_farm_products') && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <div>
                    <input
                      value={draft.specs.cropName || ''}
                      onChange={(e) => updateSpec('cropName', e.target.value)}
                      placeholder="Crop / Product *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.cropName ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.cropName && <p className="text-[10px] text-red-600 mt-0.5">{errors.cropName}</p>}
                  </div>
                  <input
                    value={draft.specs.variety || ''}
                    onChange={(e) => updateSpec('variety', e.target.value)}
                    placeholder="Variety / Breed"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <div className="flex gap-1">
                    <input
                      type="number"
                      min="1"
                      value={draft.specs.quantity || ''}
                      onChange={(e) => updateSpec('quantity', e.target.value)}
                      placeholder="Qty *"
                      className={`w-full rounded-lg border bg-white px-2 py-1.5 text-xs ${errors.quantity ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    <select
                      value={draft.specs.unit || 'kg'}
                      onChange={(e) => updateSpec('unit', e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-1.5 py-1.5 text-xs"
                    >
                      <option value="kg">kg</option>
                      <option value="quintal">quintal</option>
                      <option value="tonne">tonne</option>
                      <option value="bags">bags</option>
                      <option value="saplings">saplings</option>
                    </select>
                  </div>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={draft.specs.price || ''}
                      onChange={(e) => updateSpec('price', e.target.value)}
                      placeholder="Expected Price ₹ *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.price ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.price && <p className="text-[10px] text-red-600 mt-0.5">{errors.price}</p>}
                  </div>
                  <select
                    value={draft.specs.farmingMethod || 'Conventional'}
                    onChange={(e) => updateSpec('farmingMethod', e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    <option value="Conventional">Conventional</option>
                    <option value="Organic (Self-Declared)">Organic (Self-Declared)</option>
                    <option value="Natural Farming">Natural Farming</option>
                  </select>
                  <select
                    value={draft.specs.negotiable || 'Yes'}
                    onChange={(e) => updateSpec('negotiable', e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    <option value="Yes">Negotiable: Yes</option>
                    <option value="Fixed">Price: Fixed</option>
                  </select>
                </div>
              )}

              {draft.category === 'buy_products' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <input
                      value={draft.specs.productRequired || ''}
                      onChange={(e) => updateSpec('productRequired', e.target.value)}
                      placeholder="Product required *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.productRequired ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.productRequired && <p className="text-[10px] text-red-600 mt-0.5">{errors.productRequired}</p>}
                  </div>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={draft.specs.quantity || ''}
                      onChange={(e) => updateSpec('quantity', e.target.value)}
                      placeholder="Quantity required *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.quantity ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.quantity && <p className="text-[10px] text-red-600 mt-0.5">{errors.quantity}</p>}
                  </div>
                  <input
                    value={draft.specs.budget || ''}
                    onChange={(e) => updateSpec('budget', e.target.value)}
                    placeholder="Expected budget ₹"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {(draft.category === 'offer_service' || draft.category === 'need_service') && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    value={draft.specs.serviceCategory || 'Machinery Rental'}
                    onChange={(e) => updateSpec('serviceCategory', e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Machinery Rental">Machinery Rental</option>
                    <option value="Veterinary Services">Veterinary Services</option>
                    <option value="Borewell & Irrigation">Borewell & Irrigation</option>
                    <option value="Soil & Crop Advisory">Soil & Crop Advisory</option>
                    <option value="Legal & Compensation">Legal & Compensation</option>
                    <option value="Farm Construction">Farm Construction</option>
                    <option value="Storage & Cold Chain">Storage & Cold Chain</option>
                  </select>
                  <input
                    value={draft.specs.price || ''}
                    onChange={(e) => updateSpec('price', e.target.value)}
                    placeholder={draft.category === 'offer_service' ? 'Rate (e.g. ₹1,800/acre)' : 'Est. Budget ₹ (Optional)'}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <select
                    value={draft.specs.urgency || 'Normal'}
                    onChange={(e) => updateSpec('urgency', e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Normal">Priority: Normal</option>
                    <option value="Urgent">Priority: Urgent</option>
                    <option value="Emergency">Priority: Emergency</option>
                  </select>
                </div>
              )}

              {draft.category === 'employment' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={draft.specs.workersCount || ''}
                      onChange={(e) => updateSpec('workersCount', e.target.value)}
                      placeholder="No. of workers *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.workersCount ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.workersCount && <p className="text-[10px] text-red-600 mt-0.5">{errors.workersCount}</p>}
                  </div>
                  <div>
                    <input
                      value={draft.specs.wage || ''}
                      onChange={(e) => updateSpec('wage', e.target.value)}
                      placeholder="Daily wage / Salary *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.wage ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.wage && <p className="text-[10px] text-red-600 mt-0.5">{errors.wage}</p>}
                  </div>
                  <input
                    value={draft.specs.duration || ''}
                    onChange={(e) => updateSpec('duration', e.target.value)}
                    placeholder="Duration (e.g. 5 days)"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {draft.category === 'transport' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    value={draft.specs.transportMode || 'Need Transport'}
                    onChange={(e) => updateSpec('transportMode', e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Need Transport">Need Transport</option>
                    <option value="Vehicle Available">Vehicle Available (Share Space)</option>
                  </select>
                  <div>
                    <input
                      value={draft.specs.destination || ''}
                      onChange={(e) => updateSpec('destination', e.target.value)}
                      placeholder="Destination Market *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.destination ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.destination && <p className="text-[10px] text-red-600 mt-0.5">{errors.destination}</p>}
                  </div>
                  <input
                    type="number"
                    min="50"
                    value={draft.specs.capacity || ''}
                    onChange={(e) => updateSpec('capacity', e.target.value)}
                    placeholder="Weight / Spare Capacity (kg)"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {draft.category === 'ask_expert' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <input
                      value={draft.specs.cropOrLivestock || ''}
                      onChange={(e) => updateSpec('cropOrLivestock', e.target.value)}
                      placeholder="Crop or Livestock type *"
                      className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs ${errors.cropOrLivestock ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.cropOrLivestock && <p className="text-[10px] text-red-600 mt-0.5">{errors.cropOrLivestock}</p>}
                  </div>
                  <input
                    value={draft.specs.symptoms || ''}
                    onChange={(e) => updateSpec('symptoms', e.target.value)}
                    placeholder="Key symptoms / start date"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {draft.category === 'community' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    value={draft.specs.communityGroup || ''}
                    onChange={(e) => updateSpec('communityGroup', e.target.value)}
                    placeholder="Group / FPO Name (Optional)"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    value={draft.specs.topic || ''}
                    onChange={(e) => updateSpec('topic', e.target.value)}
                    placeholder="Discussion topic (e.g. Irrigation, Meeting)"
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}
            </div>

            {/* 4. Safe Rich Text Editor */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {lang === 'ta' ? '3. விரிவான விளக்கம் *' : '3. Formatted Description *'}
              </label>
              <RichTextEditor
                value={draft.body}
                onChange={(next) => updateField('body', next)}
                placeholder={lang === 'ta' ? meta.placeholderTa : meta.placeholderEn}
                templateText={meta.templateEn}
                lang={lang}
                error={errors.body}
              />
              {errors.body && (
                <p className="mt-1 text-[11px] text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.body}
                </p>
              )}
            </div>

            {/* 5. Photo & Video Upload */}
            <div>
              <p className="text-xs font-bold text-slate-700 mb-1.5">
                {lang === 'ta' ? '4. புகைப்படம் / வீடியோ' : '4. Photos & Videos'}
              </p>
              <MediaUploader
                items={draft.media}
                onChange={(next) => updateField('media', next)}
                lang={lang}
              />
            </div>

            {/* 6. Central TN 38-District Location Selector */}
            <div>
              <p className="text-xs font-bold text-slate-700 mb-1.5">
                {lang === 'ta' ? '5. தமிழ்நாடு இருப்பிடம்' : '5. Tamil Nadu Location (38 Districts)'}
              </p>
              <LocationSelector value={draft.geo} onChange={(next) => updateField('geo', next)} />
            </div>
          </div>

          {/* Right Live Feed-Card Preview Column */}
          <div
            className={`lg:col-span-5 bg-slate-50 p-4 space-y-3 ${
              mobileView === 'edit' ? 'hidden lg:block' : 'block'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5 text-rose-800" />
                {lang === 'ta' ? 'நேரடி முன்னோட்டம்' : 'Live Feed Card Preview'}
              </span>
              <span className="text-[10px] text-slate-500">
                {lang === 'ta' ? 'உடனுக்குடன் புதுப்பிக்கப்படும்' : 'Updates as you type'}
              </span>
            </div>

            <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-full bg-rose-900 text-white flex items-center justify-center text-xs font-bold">
                    வி
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {lang === 'ta' ? 'விவசாயி உறுப்பினர் (நீங்கள்)' : 'Farmer Member (You)'}
                    </p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <CalendarClock className="h-3 w-3 text-slate-400" />
                      {formatPostDateTime(new Date().toISOString())}
                    </p>
                  </div>
                </div>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeColor}`}>
                  {lang === 'ta' ? meta.labelTa : meta.labelEn}
                </span>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-2.5 py-2 text-[11px] space-y-1">
                <p className="font-semibold text-slate-800 inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-rose-800 shrink-0" />
                  {formatGeoSummary(draft.geo, lang)}
                </p>
                {draft.scheduleDateTime && (
                  <p className="text-emerald-800 font-semibold inline-flex items-center gap-1 ml-2">
                    <CalendarClock className="h-3 w-3" /> {formatPostDateTime(draft.scheduleDateTime)}
                  </p>
                )}
              </div>

              <h3 className="text-sm font-bold text-slate-900">
                {draft.title.trim() || (lang === 'ta' ? 'உங்கள் பதிவு தலைப்பு இங்கே தோன்றும்' : 'Your post title will appear here')}
              </h3>

              {draft.body.trim() ? (
                renderSafeFormattedText(draft.body)
              ) : (
                <p className="text-xs text-slate-400 italic">
                  {lang === 'ta' ? meta.placeholderTa : meta.placeholderEn}
                </p>
              )}

              {previewChips.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {previewChips.map((chip, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}

              {draft.media.length > 0 && (
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {draft.media.slice(0, 4).map((m) => (
                    <div key={m.id} className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                      {m.kind === 'image' ? (
                        <img src={m.dataUrl} alt={m.caption || m.name} className="h-24 w-full object-cover" />
                      ) : (
                        <video src={m.dataUrl} controls className="h-24 w-full object-cover" />
                      )}
                      {m.caption && <p className="px-1.5 py-0.5 text-[10px] text-slate-600 truncate">{m.caption}</p>}
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {lang === 'ta' ? 'தொடர்பு எண் ஒப்புதலுக்குப் பின்னரே' : 'Contact shared only with consent'}
                </span>
                <span className="rounded-lg bg-rose-900 px-3 py-1.5 text-xs font-bold text-white">
                  {lang === 'ta' ? meta.ctaTa : meta.ctaEn}
                </span>
              </div>
            </article>

            {Object.keys(errors).length > 0 && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {lang === 'ta' ? 'வெளியிடும் முன் சரிசெய்யவும்:' : 'Please fix before publishing:'}
                </p>
                <ul className="list-disc pl-4 text-[11px]">
                  {Object.values(errors).map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3">
          <button
            type="button"
            onClick={handleDraftSave}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5 text-slate-600" />
            {lang === 'ta' ? 'வரைவாகச் சேமி' : 'Save as Draft'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileView(mobileView === 'preview' ? 'edit' : 'preview')}
              className="lg:hidden inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" /> {mobileView === 'preview' ? 'Edit' : 'Preview'}
            </button>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handlePublishClick}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-900 px-5 py-2 text-xs font-bold text-white hover:bg-rose-800 disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {isSubmitting ? <CheckCircle2 className="h-4 w-4" /> : <Send className="h-3.5 w-3.5" />}
              {editingDraft
                ? lang === 'ta'
                  ? 'மாற்றங்களைச் சேமி'
                  : 'Update Post'
                : lang === 'ta'
                ? 'பதிவு வெளியிடு'
                : 'Publish Post'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
