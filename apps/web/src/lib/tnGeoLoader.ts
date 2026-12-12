export type LocalityCategory = 'all' | 'village_panchayat' | 'town_panchayat_urban' | 'reserved_forest';

export interface LgdTaluk {
  code: string;
  districtCode: string;
  nameEn: string;
  nameTa: string;
  counts: {
    village_panchayat: number;
    town_panchayat_urban: number;
    reserved_forest: number;
  };
}

export interface LgdDistrictSummary {
  code: string;
  nameEn: string;
  nameTa: string;
  talukCount: number;
  counts: {
    village_panchayat: number;
    town_panchayat_urban: number;
    reserved_forest: number;
  };
}

export interface LgdSummaryPayload {
  source: string;
  sourceDate: string;
  originRepo: string;
  counts: {
    districts: number;
    taluks: number;
    totalLocalities: number;
    village_panchayat: number;
    town_panchayat_urban: number;
    reserved_forest: number;
  };
  districts: LgdDistrictSummary[];
  taluks: LgdTaluk[];
}

// Compact tuple: [villageCode, talukCode, nameEn, nameTa, pincode, lat?, lng?]
export type LgdLocalityTuple = [string, string, string, string, string, number?, number?];

export interface LgdLocalityRecord {
  code: string;
  talukCode: string;
  nameEn: string;
  nameTa: string;
  pincode: string;
  category: Exclude<LocalityCategory, 'all'>;
  approxLat?: number;
  approxLng?: number;
}

export interface LgdDistrictDetail {
  district: LgdDistrictSummary;
  taluks: LgdTaluk[];
  categories: {
    village_panchayat: LgdLocalityTuple[];
    town_panchayat_urban: LgdLocalityTuple[];
    reserved_forest: LgdLocalityTuple[];
  };
}

let summaryCache: LgdSummaryPayload | null = null;
const districtCache = new Map<string, LgdDistrictDetail>();

/**
 * Resolve public data URLs safely on GitHub Pages even when visited without a trailing slash
 * (e.g. https://kiru6006.github.io/farmer-connect vs https://kiru6006.github.io/farmer-connect/).
 */
export function resolveGeoAssetUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, '');
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname;
    // If hosted under a repo subpath without trailing slash (no file extension), append '/'
    const dirPath =
      pathname.endsWith('/') || pathname.split('/').pop()?.includes('.')
        ? pathname.slice(0, pathname.lastIndexOf('/') + 1)
        : `${pathname}/`;
    return `${window.location.origin}${dirPath}${clean}`;
  }
  return `./${clean}`;
}

export async function loadTnGeoSummary(): Promise<LgdSummaryPayload | null> {
  if (summaryCache) return summaryCache;
  try {
    const res = await fetch(resolveGeoAssetUrl('data/tn-geo/summary.json'));
    if (!res.ok) return null;
    summaryCache = (await res.json()) as LgdSummaryPayload;
    return summaryCache;
  } catch {
    return null;
  }
}

export async function loadTnDistrictLocalities(districtLgdCode: string): Promise<LgdDistrictDetail | null> {
  if (districtCache.has(districtLgdCode)) {
    return districtCache.get(districtLgdCode)!;
  }
  try {
    const res = await fetch(resolveGeoAssetUrl(`data/tn-geo/districts/${districtLgdCode}.json`));
    if (!res.ok) return null;
    const data = (await res.json()) as LgdDistrictDetail;
    districtCache.set(districtLgdCode, data);
    return data;
  } catch {
    return null;
  }
}

export function filterCategorizedLocalities(
  detail: LgdDistrictDetail,
  opts: {
    category?: LocalityCategory;
    talukCode?: string;
    query?: string;
    limit?: number;
  } = {}
): LgdLocalityRecord[] {
  const { category = 'all', talukCode = '', query = '', limit = 30 } = opts;
  const needle = query.trim().toLowerCase();
  const buckets: Array<Exclude<LocalityCategory, 'all'>> =
    category === 'all'
      ? ['village_panchayat', 'town_panchayat_urban', 'reserved_forest']
      : [category];

  const results: LgdLocalityRecord[] = [];
  for (const bucket of buckets) {
    const rows = detail.categories[bucket] || [];
    for (const row of rows) {
      const [code, tCode, nameEn, nameTa, pincode, lat, lng] = row;
      if (talukCode && tCode !== talukCode) continue;
      if (needle) {
        const hay = `${nameEn} ${nameTa} ${pincode} ${code}`.toLowerCase();
        if (!hay.includes(needle)) continue;
      }
      results.push({
        code,
        talukCode: tCode,
        nameEn,
        nameTa,
        pincode,
        category: bucket,
        approxLat: lat,
        approxLng: lng,
      });
      if (results.length >= limit) return results;
    }
  }
  return results;
}
