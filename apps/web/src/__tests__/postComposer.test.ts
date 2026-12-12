import { describe, expect, it } from 'vitest';
import {
  POST_CATEGORIES,
  validatePostDraft,
  type PostComposerDraft,
} from '../components/CreatePostModal/postComposerConfig';
import { TN_38_DISTRICTS } from '../data/tnGeoMaster';

function sampleDraft(overrides: Partial<PostComposerDraft> = {}): PostComposerDraft {
  const dpi = TN_38_DISTRICTS.find((d) => d.id === 'TN-D-DHARMAPURI')!;
  return {
    category: 'sell_produce',
    title: 'Fresh Organic Tomato 500 kg',
    body: '**Grade A** fresh harvest ready for pickup.',
    scheduleDateTime: '2026-12-16T08:00',
    geo: {
      areaType: 'RURAL',
      districtId: dpi.id,
      districtNameEn: dpi.nameEn,
      districtNameTa: dpi.nameTa,
      approxLat: dpi.approxLat,
      approxLng: dpi.approxLng,
    },
    media: [],
    specs: { cropName: 'Tomato', quantity: '500', price: '24', unit: 'kg' },
    contactPref: 'CALL_AFTER_CONSENT',
    ...overrides,
  };
}

describe('CreatePostModal Configuration & Validation', () => {
  it('supports all 9 required farmer post categories with bilingual labels and templates', () => {
    expect(POST_CATEGORIES.length).toBe(9);
    expect(POST_CATEGORIES.every((c) => c.labelEn && c.labelTa && c.placeholderEn && c.ctaEn)).toBe(true);
  });

  it('validates category-specific required fields and returns exact field errors', () => {
    const validErrors = validatePostDraft(sampleDraft());
    expect(Object.keys(validErrors).length).toBe(0);

    const invalidProduce = validatePostDraft(
      sampleDraft({ title: 'Hi', body: 'Short', specs: { cropName: '', quantity: '0', price: '' } })
    );
    expect(invalidProduce.title).toBeDefined();
    expect(invalidProduce.body).toBeDefined();
    expect(invalidProduce.cropName).toBeDefined();
    expect(invalidProduce.quantity).toBeDefined();
    expect(invalidProduce.price).toBeDefined();
  });

  it('does not require produce fields for a simple community post', () => {
    const communityErrors = validatePostDraft(
      sampleDraft({
        category: 'community',
        title: 'Nallampalli FPO Water Meeting',
        body: 'All farmers welcome for canal desilting discussion this Sunday.',
        specs: {},
      })
    );
    expect(Object.keys(communityErrors).length).toBe(0);
  });
});
