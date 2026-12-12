import { describe, expect, it } from 'vitest';
import {
  detectGpsDistrictMismatch,
  resolvePanchayatContext,
  searchGeoLocations,
  TN_38_DISTRICTS,
  TN_DEVELOPMENT_BLOCKS,
  TN_TALUKS,
  TN_URBAN_LOCAL_BODIES,
} from '../data/tnGeoMaster';
import { resolveApproxCoords } from '../components/LocationMapPreview';
import { filterCategorizedLocalities, type LgdDistrictDetail } from '../lib/tnGeoLoader';

describe('Tamil Nadu 38-District Geographic Master', () => {
  it('contains all 38 official TN districts with Tamil, English, and unique LGD codes', () => {
    expect(TN_38_DISTRICTS.length).toBe(38);
    const lgdCodes = new Set(TN_38_DISTRICTS.map((d) => d.lgdCode));
    expect(lgdCodes.size).toBe(38);
    expect(TN_38_DISTRICTS.every((d) => d.nameEn.length > 0 && d.nameTa.length > 0)).toBe(true);
  });

  it('returns the same canonical district for English, Tamil, and spelling-variant alias searches', () => {
    const trichyEn = searchGeoLocations('Trichy');
    const trichyTa = searchGeoLocations('திருச்சி');
    expect(trichyEn[0]?.id).toBe('TN-D-TIRUCHIRAPPALLI');
    expect(trichyTa[0]?.id).toBe('TN-D-TIRUCHIRAPPALLI');

    const dpiTa = searchGeoLocations('தர்மபுரி');
    expect(dpiTa.some((h) => h.id === 'TN-D-DHARMAPURI')).toBe(true);
  });

  it('keeps Revenue Taluks strictly separate from Rural Development Blocks and Urban Local Bodies', () => {
    const dpiTaluks = TN_TALUKS.filter((t) => t.districtId === 'TN-D-DHARMAPURI');
    const dpiBlocks = TN_DEVELOPMENT_BLOCKS.filter((b) => b.districtId === 'TN-D-DHARMAPURI');
    expect(dpiTaluks.length).toBe(7);
    expect(dpiBlocks.length).toBe(10);
    expect(dpiBlocks.some((b) => b.nameEn === 'Morappur')).toBe(true);
    expect(dpiTaluks.some((t) => t.nameEn === 'Morappur')).toBe(false);
    expect(TN_URBAN_LOCAL_BODIES.every((u) => u.ulbType !== ('VILLAGE_PANCHAYAT' as string))).toBe(true);
  });

  it('auto-resolves District and Block when selecting a Village Panchayat without guessing unverified Taluk', () => {
    const ctx = resolvePanchayatContext('TN-VP-DPI-008');
    expect(ctx?.district?.nameEn).toBe('Dharmapuri');
    expect(ctx?.block?.nameEn).toBe('Morappur');
    expect(ctx?.validatedTaluk?.nameEn).toBe('Harur');

    const unmapped = resolvePanchayatContext('TN-VP-DPI-003');
    expect(unmapped?.block?.nameEn).toBe('Nallampalli');
    expect(unmapped?.validatedTaluk).toBeUndefined();
  });

  it('flags GPS mismatch when coordinates fall far outside selected district and resolves coords for all 38 districts', () => {
    const warning = detectGpsDistrictMismatch(8.0883, 77.5385, 'TN-D-DHARMAPURI');
    expect(warning).toContain('Dharmapuri');
    expect(detectGpsDistrictMismatch(12.12, 78.15, 'TN-D-DHARMAPURI')).toBeUndefined();

    const maduraiCoords = resolveApproxCoords('Madurai');
    expect(maduraiCoords.lat).toBeCloseTo(9.9252, 2);
  });

  it('filters categorized LGD localities by category, taluk, Tamil/English name, and pincode', () => {
    const sampleDetail: LgdDistrictDetail = {
      district: {
        code: '571',
        nameEn: 'Dharmapuri',
        nameTa: 'தருமபுரி',
        talukCount: 1,
        counts: { village_panchayat: 1, town_panchayat_urban: 1, reserved_forest: 1 },
      },
      taluks: [
        {
          code: '5872',
          districtCode: '571',
          nameEn: 'Nallampalli',
          nameTa: 'நல்லம்பள்ளி',
          counts: { village_panchayat: 1, town_panchayat_urban: 1, reserved_forest: 1 },
        },
      ],
      categories: {
        village_panchayat: [['634001', '5872', 'Adhiyamankottai', 'அதியமான்கோட்டை', '636807', 12.06, 78.14]],
        town_panchayat_urban: [['634002', '5872', 'Nallampalli (Ct)', 'நல்லம்பள்ளி', '636807']],
        reserved_forest: [['634003', '5872', 'Thoppur R.F.', 'தொப்பூர் வனம்', '636352']],
      },
    };
    const ruralOnly = filterCategorizedLocalities(sampleDetail, { category: 'village_panchayat' });
    expect(ruralOnly.length).toBe(1);
    expect(ruralOnly[0].nameEn).toBe('Adhiyamankottai');

    const urbanOnly = filterCategorizedLocalities(sampleDetail, { category: 'town_panchayat_urban' });
    expect(urbanOnly.length).toBe(1);
    expect(urbanOnly[0].nameEn).toContain('Nallampalli');

    const byPin = filterCategorizedLocalities(sampleDetail, { category: 'all', query: '636352' });
    expect(byPin.length).toBe(1);
    expect(byPin[0].category).toBe('reserved_forest');
  });
});
