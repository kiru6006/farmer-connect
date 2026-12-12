import { describe, expect, it } from 'vitest';
import { draftToPostPayload, type PostComposerDraft } from '../components/CreatePostModal/postComposerConfig';
import { createDefaultGeo, DEFAULT_DISTRICT, rankByProximity } from '../data/tnGeoMaster';
import { newId } from '../lib/id';

describe('Safe Refactor Regression Suite', () => {
  it('generates unique collision-resistant prefixed IDs', () => {
    const a = newId('EX');
    const b = newId('EX');
    expect(a.startsWith('EX-')).toBe(true);
    expect(a).not.toBe(b);
  });

  it('creates canonical default geo from district hint or falls back to Dharmapuri', () => {
    const kri = createDefaultGeo('KRISHNAGIRI');
    expect(kri.districtId).toBe('TN-D-KRISHNAGIRI');
    const fallback = createDefaultGeo('UNKNOWN');
    expect(fallback.districtId).toBe(DEFAULT_DISTRICT.id);
  });

  it('converts a composer draft into a canonical post payload consistently', () => {
    const draft: PostComposerDraft = {
      category: 'sell_produce',
      title: 'Organic Turmeric 300 kg',
      body: '**Grade A** cured turmeric.',
      scheduleDateTime: '2026-12-18T09:00',
      geo: createDefaultGeo('ERODE'),
      media: [],
      specs: { cropName: 'Turmeric', quantity: '300', unit: 'kg', price: '110' },
      contactPref: 'CALL_AFTER_CONSENT',
    };
    const payload = draftToPostPayload(draft, 'PUBLISHED', 'You');
    expect(payload.status).toBe('PUBLISHED');
    expect(payload.district).toBe('Erode');
    expect(payload.quantity).toBe(300);
    expect(payload.userPostedPriceInr).toBe(110);
  });

  it('ranks service providers nearest to the selected district first', () => {
    const providers = [
      { id: '1', district: 'Chennai', taluk: 'Chennai' },
      { id: '2', district: 'Krishnagiri', taluk: 'Hosur' },
      { id: '3', district: 'Dharmapuri', taluk: 'Nallampalli' },
    ];
    const ranked = rankByProximity(providers, 'DHARMAPURI');
    expect(ranked[0].id).toBe('3');
    expect(ranked[2].id).toBe('1');
  });
});
