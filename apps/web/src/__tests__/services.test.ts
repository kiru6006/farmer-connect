import { describe, expect, it } from 'vitest';
import { SERVICE_CATEGORIES, VERIFICATION_BADGES } from '../data/servicesMaster';
import {
  expandServiceSynonyms,
  parseServiceVoiceTranscript,
  SAMPLE_SERVICE_VOICE_TA,
} from '../lib/serviceVoiceParser';

describe('Farmer Services Network', () => {
  it('contains all 17 categories (A-Q) and 6 distinct verification levels', () => {
    expect(SERVICE_CATEGORIES).toHaveLength(17);
    expect(Object.keys(VERIFICATION_BADGES)).toHaveLength(6);
  });

  it('expands Tamil and English synonym queries accurately', () => {
    expect(expandServiceSynonyms('ஜேசிபி')).toContain('jcb');
    expect(expandServiceSynonyms('ஆழ்துளை கிணறு')).toContain('borewell');
    expect(expandServiceSynonyms('கால்நடை மருத்துவர்')).toContain('veterinary');
    expect(expandServiceSynonyms('அறுவடை இயந்திரம்')).toContain('harvester');
    expect(expandServiceSynonyms('தென்னை கன்றுகள்')).toContain('coconut saplings');
  });

  it('extracts exact structured fields from Tamil voice harvester request', () => {
    const out = parseServiceVoiceTranscript(SAMPLE_SERVICE_VOICE_TA);
    expect(out.categoryCode).toBe('MACHINERY');
    expect(out.subcategory).toBe('Paddy Harvester');
    expect(out.district).toBe('Dharmapuri');
    expect(out.taluk).toBe('Nallampalli');
    expect(out.acres).toBe(5);
    expect(out.preferredTime).toBe('Next Week');
    expect(out.needsClarification).toBe(false);
  });
});
