import { describe, expect, it } from 'vitest';
import { EXCHANGE_POST_TYPES, TN_DUAL_GEO_DISTRICTS } from '../data/exchangeMaster';
import { parseFarmerVoiceTranscript, SAMPLE_TAMIL_VOICE } from '../lib/voiceParser';

describe('Uzhavar Exchange & Expert Network (DOC-26)', () => {
  it('supports all 12 community feed post types and dual TN LGD geographic hierarchies', () => {
    expect(EXCHANGE_POST_TYPES).toHaveLength(12);
    expect(TN_DUAL_GEO_DISTRICTS).toHaveLength(38);
    const dpi = TN_DUAL_GEO_DISTRICTS.find((d) => d.nameEn === 'Dharmapuri');
    expect(dpi?.lgd).toBe('571');
    expect(dpi?.taluks.length).toBeGreaterThan(0);
    expect(dpi?.blocks.length).toBeGreaterThan(0);
  });

  it('extracts exact structured fields from BRD Section 6 Tamil voice input', () => {
    const out = parseFarmerVoiceTranscript(SAMPLE_TAMIL_VOICE);
    expect(out.postType).toBe('Need Transport');
    expect(out.produce).toBe('Tomato');
    expect(out.quantityKg).toBe(1000);
    expect(out.district).toBe('Dharmapuri');
    expect(out.taluk).toBe('Karimangalam');
    expect(out.destination).toBe('Hosur');
    expect(out.needsClarification).toBe(false);
  });

  it('requests clarification when essential fields are missing and never fabricates values', () => {
    const out = parseFarmerVoiceTranscript('எனக்கு வாகனம் தேவை');
    expect(out.needsClarification).toBe(true);
    expect(out.quantityKg).toBeNull();
    expect(out.missingFields).toContain('produce');
    expect(out.missingFields).toContain('quantity');
  });
});
