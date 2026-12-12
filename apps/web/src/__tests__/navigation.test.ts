import { describe, expect, it } from 'vitest';
import { formatPostDateTime, resolveApproxCoords } from '../components/LocationMapPreview';
import { canAccessTechnicalDocs, resolveLegacyTab } from '../lib/navigationMap';

describe('Navigation Reorganisation & Legacy Route Preservation', () => {
  it('maps every legacy tab to its consolidated 6-item navigation destination without losing access', () => {
    expect(resolveLegacyTab('exchange')).toEqual({ section: 'market', subView: 'exchange' });
    expect(resolveLegacyTab('employment')).toEqual({ section: 'services', subView: 'employment' });
    expect(resolveLegacyTab('legal')).toEqual({ section: 'services', subView: 'legal' });
    expect(resolveLegacyTab('communities')).toEqual({ section: 'community', subView: 'groups' });
    expect(resolveLegacyTab('chat')).toEqual({ section: 'messages', subView: 'inbox' });
    expect(resolveLegacyTab('schemes')).toEqual({ section: 'more', subView: 'schemes' });
    expect(resolveLegacyTab('grievances')).toEqual({ section: 'more', subView: 'grievances' });
    expect(resolveLegacyTab('directory')).toEqual({ section: 'more', subView: 'directory' });
    expect(resolveLegacyTab('architecture')).toEqual({ section: 'more', subView: 'architecture' });
  });

  it('hides technical SDLC documentation from ordinary farmers and permits admin/MLA roles', () => {
    expect(canAccessTechnicalDocs('FARMER')).toBe(false);
    expect(canAccessTechnicalDocs('EMPLOYER_VERIFIED')).toBe(false);
    expect(canAccessTechnicalDocs('BLOCK_MOD')).toBe(true);
    expect(canAccessTechnicalDocs('MLA')).toBe(true);
  });

  it('resolves approximate map coordinates and formats IST date/time for feed posts', () => {
    const coords = resolveApproxCoords('Karimangalam (Approx), Dharmapuri');
    expect(coords.label).toContain('Karimangalam');
    expect(coords.lat).toBeGreaterThan(12);
    const ts = formatPostDateTime('2026-12-12T18:00:00+05:30');
    expect(ts).toContain('IST');
  });
});
