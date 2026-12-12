import type { PortalTab, PrimarySection, RoleKey } from '../types/domain';

export interface ResolvedRoute {
  section: PrimarySection;
  subView: string;
}

// Preserves 100% compatibility for legacy navigation IDs & deep links
export function resolveLegacyTab(target: PortalTab): ResolvedRoute {
  switch (target) {
    case 'feed':
      return { section: 'feed', subView: 'all' };
    case 'home':
      return { section: 'more', subView: 'home_brief' };
    case 'market':
      return { section: 'market', subView: 'produce' };
    case 'exchange':
      return { section: 'market', subView: 'exchange' };
    case 'services':
      return { section: 'services', subView: 'all_services' };
    case 'employment':
      return { section: 'services', subView: 'employment' };
    case 'legal':
      return { section: 'services', subView: 'legal' };
    case 'community':
    case 'communities':
      return { section: 'community', subView: 'groups' };
    case 'my_farm':
      return { section: 'my_farm', subView: 'activity' };
    case 'messages':
    case 'chat':
      return { section: 'messages', subView: 'inbox' };
    case 'schemes':
      return { section: 'more', subView: 'schemes' };
    case 'grievances':
      return { section: 'more', subView: 'grievances' };
    case 'directory':
      return { section: 'more', subView: 'directory' };
    case 'ai':
      return { section: 'more', subView: 'ai' };
    case 'architecture':
      return { section: 'more', subView: 'architecture' };
    case 'more':
    default:
      return { section: 'more', subView: 'menu' };
  }
}

export function canAccessTechnicalDocs(role: RoleKey): boolean {
  return role === 'BLOCK_MOD' || role === 'MLA' || role === 'SCHEME_VERIFIER';
}
