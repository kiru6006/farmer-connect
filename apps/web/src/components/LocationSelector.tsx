import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Crosshair, Filter, MapPin, Search, ShieldCheck } from 'lucide-react';
import {
  detectGpsDistrictMismatch,
  formatGeoSummary,
  getDistrictById,
  resolvePanchayatContext,
  searchGeoLocations,
  TN_38_DISTRICTS,
  TN_DEVELOPMENT_BLOCKS,
  TN_HABITATIONS,
  TN_TALUKS,
  TN_URBAN_LOCAL_BODIES,
  TN_VILLAGE_PANCHAYATS,
  type GeoSearchHit,
  type GeoSelectionValue,
} from '../data/tnGeoMaster';
import {
  filterCategorizedLocalities,
  loadTnDistrictLocalities,
  type LgdDistrictDetail,
  type LgdLocalityRecord,
  type LocalityCategory,
} from '../lib/tnGeoLoader';
import { useAppStore } from '../store/useAppStore';

interface LocationSelectorProps {
  value: GeoSelectionValue;
  onChange: (next: GeoSelectionValue) => void;
  compact?: boolean;
}

export function LocationSelector({ value, onChange, compact = false }: LocationSelectorProps) {
  const { lang } = useAppStore();
  const [query, setQuery] = useState('');
  const [gpsStatus, setGpsStatus] = useState('');
  const [lgdDetail, setLgdDetail] = useState<LgdDistrictDetail | null>(null);
  const [lgdCategory, setLgdCategory] = useState<LocalityCategory>('village_panchayat');
  const [lgdTalukCode, setLgdTalukCode] = useState('');
  const [lgdQuery, setLgdQuery] = useState('');

  const selectedDistrict = useMemo(() => getDistrictById(value.districtId), [value.districtId]);

  useEffect(() => {
    let active = true;
    setLgdTalukCode('');
    setLgdQuery('');
    if (!selectedDistrict?.lgdCode) {
      setLgdDetail(null);
      return;
    }
    loadTnDistrictLocalities(selectedDistrict.lgdCode).then((data) => {
      if (active) setLgdDetail(data);
    });
    return () => {
      active = false;
    };
  }, [selectedDistrict?.lgdCode]);

  const lgdMatches = useMemo(() => {
    if (!lgdDetail) return [];
    return filterCategorizedLocalities(lgdDetail, {
      category: lgdCategory,
      talukCode: lgdTalukCode,
      query: lgdQuery,
      limit: 18,
    });
  }, [lgdDetail, lgdCategory, lgdTalukCode, lgdQuery]);

  const handleSelectLgdLocality = (rec: LgdLocalityRecord) => {
    const taluk = lgdDetail?.taluks.find((t) => t.code === rec.talukCode);
    onChange({
      ...value,
      areaType: rec.category === 'town_panchayat_urban' ? 'URBAN' : 'RURAL',
      talukId: taluk ? `LGD-T-${taluk.code}` : value.talukId,
      talukNameEn: taluk?.nameEn || value.talukNameEn,
      wardOrLocality: `${rec.nameEn}${rec.pincode ? ` (${rec.pincode})` : ''}`,
      approxLat: rec.approxLat ?? value.approxLat,
      approxLng: rec.approxLng ?? value.approxLng,
    });
  };

  const searchHits = useMemo(() => (query.trim().length >= 2 ? searchGeoLocations(query, 8) : []), [query]);

  const taluksForDistrict = useMemo(
    () => TN_TALUKS.filter((t) => t.districtId === value.districtId),
    [value.districtId]
  );
  const blocksForDistrict = useMemo(
    () => TN_DEVELOPMENT_BLOCKS.filter((b) => b.districtId === value.districtId),
    [value.districtId]
  );
  const panchayatsForSelection = useMemo(
    () =>
      TN_VILLAGE_PANCHAYATS.filter(
        (p) => p.districtId === value.districtId && (!value.blockId || p.blockId === value.blockId)
      ),
    [value.districtId, value.blockId]
  );
  const habitationsForSelection = useMemo(
    () =>
      TN_HABITATIONS.filter(
        (h) => h.districtId === value.districtId && (!value.panchayatId || h.panchayatId === value.panchayatId)
      ),
    [value.districtId, value.panchayatId]
  );
  const ulbsForDistrict = useMemo(
    () => TN_URBAN_LOCAL_BODIES.filter((u) => u.districtId === value.districtId),
    [value.districtId]
  );

  const handleDistrictChange = (districtId: string) => {
    const d = getDistrictById(districtId);
    if (!d) return;
    onChange({
      areaType: value.areaType,
      districtId: d.id,
      districtNameEn: d.nameEn,
      districtNameTa: d.nameTa,
      approxLat: d.approxLat,
      approxLng: d.approxLng,
      wardOrLocality: '',
    });
  };

  const handleSelectHit = (hit: GeoSearchHit) => {
    const d = getDistrictById(hit.districtId);
    if (!d) return;
    if (hit.entityType === 'village_panchayat') {
      const ctx = resolvePanchayatContext(hit.id);
      onChange({
        areaType: 'RURAL',
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        blockId: ctx?.block?.id,
        blockNameEn: ctx?.block?.nameEn,
        panchayatId: hit.id,
        panchayatNameEn: hit.nameEn,
        talukId: ctx?.validatedTaluk?.id,
        talukNameEn: ctx?.validatedTaluk?.nameEn,
        approxLat: d.approxLat,
        approxLng: d.approxLng,
      });
    } else if (hit.entityType === 'habitation') {
      const ctx = hit.panchayatId ? resolvePanchayatContext(hit.panchayatId) : null;
      onChange({
        areaType: 'RURAL',
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        blockId: ctx?.block?.id,
        blockNameEn: ctx?.block?.nameEn,
        panchayatId: ctx?.panchayat.id,
        panchayatNameEn: ctx?.panchayat.nameEn,
        habitationId: hit.id,
        habitationNameEn: hit.nameEn,
        approxLat: d.approxLat,
        approxLng: d.approxLng,
      });
    } else if (hit.entityType === 'taluk') {
      const t = TN_TALUKS.find((x) => x.id === hit.id);
      onChange({
        areaType: 'REVENUE',
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        talukId: hit.id,
        talukNameEn: hit.nameEn,
        approxLat: t?.approxLat ?? d.approxLat,
        approxLng: t?.approxLng ?? d.approxLng,
      });
    } else if (hit.entityType === 'urban_local_body') {
      onChange({
        areaType: 'URBAN',
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        ulbId: hit.id,
        ulbNameEn: hit.nameEn,
        approxLat: d.approxLat,
        approxLng: d.approxLng,
      });
    } else {
      handleDistrictChange(d.id);
    }
    setQuery('');
  };

  const handleOptionalGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus(lang === 'ta' ? 'இந்த சாதனத்தில் GPS இல்லை' : 'GPS not available on this device');
      return;
    }
    setGpsStatus(lang === 'ta' ? 'இருப்பிடம் கண்டறியப்படுகிறது...' : 'Detecting approximate area...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const mismatch = detectGpsDistrictMismatch(pos.coords.latitude, pos.coords.longitude, value.districtId);
        // Never overwrite manual selection silently; round coordinates to ~1km precision for privacy
        const approxLat = Number(pos.coords.latitude.toFixed(2));
        const approxLng = Number(pos.coords.longitude.toFixed(2));
        onChange({
          ...value,
          approxLat,
          approxLng,
          gpsDetected: true,
          gpsMismatchWarning: mismatch,
        });
        setGpsStatus(lang === 'ta' ? 'தோராய பகுதி இணைக்கப்பட்டது' : 'Approx area captured (exact GPS kept private)');
      },
      () => {
        setGpsStatus(lang === 'ta' ? 'GPS அனுமதி மறுக்கப்பட்டது — கைமுறையாகத் தேர்ந்தெடுக்கவும்' : 'GPS skipped — select manually below');
      },
      { timeout: 6000 }
    );
  };

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      {/* Bilingual Quick Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'ta'
              ? 'மாவட்டம், தாலுகா, ஊராட்சி தேடுக (எ.கா: தருமபுரி, திருச்சி, நல்லம்பள்ளி)...'
              : 'Search Tamil/English: Dharmapuri, Trichy, Nallampalli, Hosur...'
          }
          className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs focus:border-rose-700 focus:outline-none"
        />
        {searchHits.length > 0 && (
          <div className="absolute left-0 right-0 top-9 z-30 max-h-48 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
            {searchHits.map((hit) => (
              <button
                key={`${hit.entityType}-${hit.id}`}
                type="button"
                onClick={() => handleSelectHit(hit)}
                className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-2 text-left text-xs hover:bg-rose-50 cursor-pointer"
              >
                <span className="font-semibold text-slate-800">
                  {hit.nameTa} · {hit.nameEn}
                </span>
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                  {hit.entityType.replace('_', ' ')} · {hit.districtNameEn}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Hierarchy Mode Switch (Rural Local Body vs Revenue vs Urban) */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap gap-1">
          {(
            [
              ['RURAL', lang === 'ta' ? 'கிராமப்புறம் (ஊராட்சி)' : 'Rural (Block/Panchayat)'],
              ['REVENUE', lang === 'ta' ? 'வருவாய் (தாலுகா)' : 'Revenue (Taluk)'],
              ['URBAN', lang === 'ta' ? 'நகர்ப்புறம் (ULB)' : 'Urban (Municipality/Corp)'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => onChange({ ...value, areaType: mode })}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                value.areaType === mode
                  ? 'bg-rose-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleOptionalGps}
          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
        >
          <Crosshair className="h-3 w-3" /> {lang === 'ta' ? 'GPS (விருப்பம்)' : 'Use GPS (Optional)'}
        </button>
      </div>

      {/* Cascading Selectors */}
      <div className={`grid gap-2 ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
        {/* District (All 38 TN Districts) */}
        <select
          aria-label="Tamil Nadu District"
          value={value.districtId}
          onChange={(e) => handleDistrictChange(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
        >
          {TN_38_DISTRICTS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.nameTa} · {d.nameEn}
            </option>
          ))}
        </select>

        {value.areaType === 'RURAL' && (
          <>
            <select
              aria-label="Development Block"
              value={value.blockId || ''}
              onChange={(e) => {
                const blk = blocksForDistrict.find((b) => b.id === e.target.value);
                onChange({
                  ...value,
                  blockId: blk?.id,
                  blockNameEn: blk?.nameEn,
                  panchayatId: undefined,
                  panchayatNameEn: undefined,
                  habitationId: undefined,
                  habitationNameEn: undefined,
                });
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">{lang === 'ta' ? 'ஊராட்சி ஒன்றியம் (Block)' : 'Select Development Block'}</option>
              {blocksForDistrict.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nameTa} · {b.nameEn}
                </option>
              ))}
            </select>

            <select
              aria-label="Village Panchayat"
              value={value.panchayatId || ''}
              onChange={(e) => {
                const vp = panchayatsForSelection.find((p) => p.id === e.target.value);
                const ctx = vp ? resolvePanchayatContext(vp.id) : null;
                onChange({
                  ...value,
                  blockId: ctx?.block?.id ?? value.blockId,
                  blockNameEn: ctx?.block?.nameEn ?? value.blockNameEn,
                  panchayatId: vp?.id,
                  panchayatNameEn: vp?.nameEn,
                  habitationId: undefined,
                  habitationNameEn: undefined,
                });
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">{lang === 'ta' ? 'கிராம ஊராட்சி (Panchayat)' : 'Select Village Panchayat'}</option>
              {panchayatsForSelection.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nameTa} · {p.nameEn}
                </option>
              ))}
            </select>

            {habitationsForSelection.length > 0 && (
              <select
                aria-label="Habitation"
                value={value.habitationId || ''}
                onChange={(e) => {
                  const h = habitationsForSelection.find((x) => x.id === e.target.value);
                  onChange({ ...value, habitationId: h?.id, habitationNameEn: h?.nameEn });
                }}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="">{lang === 'ta' ? 'குக்கிராமம் (விருப்பம்)' : 'Habitation (Optional)'}</option>
                {habitationsForSelection.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.nameTa} · {h.nameEn}
                  </option>
                ))}
              </select>
            )}
          </>
        )}

        {value.areaType === 'REVENUE' && (
          <select
            aria-label="Revenue Taluk"
            value={value.talukId || ''}
            onChange={(e) => {
              const t = taluksForDistrict.find((x) => x.id === e.target.value);
              onChange({
                ...value,
                talukId: t?.id,
                talukNameEn: t?.nameEn,
                approxLat: t?.approxLat ?? value.approxLat,
                approxLng: t?.approxLng ?? value.approxLng,
              });
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          >
            <option value="">{lang === 'ta' ? 'வருவாய் தாலுகா (Taluk)' : 'Select Revenue Taluk'}</option>
            {taluksForDistrict.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nameTa} · {t.nameEn}
              </option>
            ))}
          </select>
        )}

        {value.areaType === 'URBAN' && (
          <select
            aria-label="Urban Local Body"
            value={value.ulbId || ''}
            onChange={(e) => {
              const u = ulbsForDistrict.find((x) => x.id === e.target.value);
              onChange({ ...value, ulbId: u?.id, ulbNameEn: u?.nameEn });
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          >
            <option value="">{lang === 'ta' ? 'நகராட்சி / பேரூராட்சி' : 'Select Municipality / Corp'}</option>
            {ulbsForDistrict.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nameTa} · {u.nameEn}
              </option>
            ))}
          </select>
        )}

        <input
          value={value.wardOrLocality || ''}
          onChange={(e) => onChange({ ...value, wardOrLocality: e.target.value })}
          placeholder={lang === 'ta' ? 'கிராமம் / வார்டு (விருப்பம்)' : 'Village / Ward / Landmark (Optional)'}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
        />
      </div>

      {/* Categorized LGD Village / Town Panchayat Finder (Lazy-Loaded per District) */}
      {lgdDetail && (
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
            <span className="font-bold text-slate-800 inline-flex items-center gap-1">
              <Filter className="h-3 w-3 text-rose-800" />
              {lang === 'ta'
                ? `${lgdDetail.district.nameTa} — வகை வாரியாகத் தேடு (${lgdDetail.taluks.length} தாலுகாக்கள்)`
                : `${lgdDetail.district.nameEn} LGD Directory (${lgdDetail.taluks.length} Taluks)`}
            </span>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  ['village_panchayat', lang === 'ta' ? `கிராமம் (${lgdDetail.district.counts.village_panchayat})` : `Village (${lgdDetail.district.counts.village_panchayat})`],
                  ['town_panchayat_urban', lang === 'ta' ? `பேரூராட்சி/நகரம் (${lgdDetail.district.counts.town_panchayat_urban})` : `Town/Urban (${lgdDetail.district.counts.town_panchayat_urban})`],
                  ['reserved_forest', lang === 'ta' ? `வனம் (${lgdDetail.district.counts.reserved_forest})` : `Forest (${lgdDetail.district.counts.reserved_forest})`],
                  ['all', lang === 'ta' ? 'அனைத்தும்' : 'All'],
                ] as const
              ).map(([catKey, label]) => (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => setLgdCategory(catKey)}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                    lgdCategory === catKey
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <select
              aria-label="LGD Taluk Filter"
              value={lgdTalukCode}
              onChange={(e) => {
                setLgdTalukCode(e.target.value);
                const t = lgdDetail.taluks.find((x) => x.code === e.target.value);
                if (t) {
                  onChange({ ...value, talukId: `LGD-T-${t.code}`, talukNameEn: t.nameEn });
                }
              }}
              className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-xs"
            >
              <option value="">
                {lang === 'ta' ? `அனைத்து தாலுகாக்கள் (${lgdDetail.taluks.length})` : `All Taluks (${lgdDetail.taluks.length})`}
              </option>
              {lgdDetail.taluks.map((t) => (
                <option key={t.code} value={t.code}>
                  {t.nameTa} · {t.nameEn} ({t.counts.village_panchayat + t.counts.town_panchayat_urban})
                </option>
              ))}
            </select>
            <input
              type="search"
              value={lgdQuery}
              onChange={(e) => setLgdQuery(e.target.value)}
              placeholder={lang === 'ta' ? 'கிராமம் / பேரூராட்சி / அஞ்சல் குறியீடு...' : 'Filter village, town, or pincode...'}
              className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs"
            />
          </div>

          {lgdMatches.length > 0 && (
            <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto pt-0.5">
              {lgdMatches.map((m) => (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => handleSelectLgdLocality(m)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-800 hover:border-rose-400 hover:bg-rose-50 cursor-pointer"
                >
                  <span className="font-semibold">{lang === 'ta' ? m.nameTa : m.nameEn}</span>
                  {m.pincode && <span className="ml-1 text-[10px] text-slate-500">{m.pincode}</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Summary & Privacy Guarantee */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[11px] border border-slate-200">
        <span className="font-semibold text-slate-800 inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-rose-800 shrink-0" />
          {formatGeoSummary(value, lang)} ({value.areaType})
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
          <ShieldCheck className="h-3.5 w-3.5" />
          {lang === 'ta' ? 'தோராய பகுதி மட்டும் பொதுவில் தெரியும்' : 'Approx area public only'}
        </span>
      </div>

      {gpsStatus && <p className="text-[11px] text-slate-600">{gpsStatus}</p>}
      {value.gpsMismatchWarning && (
        <div className="flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50 p-2 text-[11px] text-amber-900">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-700" />
          <span>{value.gpsMismatchWarning}</span>
        </div>
      )}
    </div>
  );
}
