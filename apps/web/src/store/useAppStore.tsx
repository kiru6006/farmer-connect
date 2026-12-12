import { createContext, useContext, useState, type ReactNode } from 'react';
import { createDefaultGeo, type GeoSelectionValue } from '../data/tnGeoMaster';
import { newId } from '../lib/id';
import { resolveLegacyTab } from '../lib/navigationMap';
import type {
  ConstituencyKey,
  DistrictKey,
  Lang,
  LocationScopeFilter,
  PortalTab,
  PrimarySection,
  RoleKey,
} from '../types/domain';

export interface AppNotification {
  id: string;
  titleTa: string;
  titleEn: string;
  time: string;
  read: boolean;
  targetSection: PrimarySection;
  targetSubView: string;
}

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'N-1',
    titleTa: 'தக்காளி பகிர்வு வாகனம் (தருமபுரி → ஓசூர்) 1,200 கிலோ இடம் உள்ளது',
    titleEn: 'Shared transport available: Dharmapuri → Hosur Market (1,200 kg spare)',
    time: '10m ago',
    read: false,
    targetSection: 'feed',
    targetSubView: 'transport',
  },
  {
    id: 'N-2',
    titleTa: 'PMKSY சொட்டு நீர் மானியம் — 12 நாட்களில் கடைசி தேதி',
    titleEn: 'PMKSY Micro-Irrigation Subsidy deadline in 12 days',
    time: '1h ago',
    read: false,
    targetSection: 'more',
    targetSubView: 'schemes',
  },
  {
    id: 'N-3',
    titleTa: 'வேளாண் நிபுணர் உங்கள் தக்காளி இலை சுருள் கேள்விக்கு பதிலளித்தார்',
    titleEn: 'Agri Expert answered your tomato leaf curling question',
    time: '3h ago',
    read: false,
    targetSection: 'market',
    targetSubView: 'exchange',
  },
];

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  section: PrimarySection;
  subView: string;
  tab: PortalTab;
  setTab: (t: PortalTab) => void;
  navigateTo: (section: PrimarySection, subView?: string) => void;
  district: DistrictKey;
  setDistrict: (d: DistrictKey) => void;
  userGeo: GeoSelectionValue;
  setUserGeo: (g: GeoSelectionValue) => void;
  constituency: ConstituencyKey;
  setConstituency: (c: ConstituencyKey) => void;
  locationScope: LocationScopeFilter;
  setLocationScope: (s: LocationScopeFilter) => void;
  role: RoleKey;
  setRole: (r: RoleKey) => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  pushNotification: (input: Omit<AppNotification, 'id' | 'read' | 'time'>) => void;
  aiModalOpen: boolean;
  setAiModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ta');
  const [section, setSection] = useState<PrimarySection>('feed');
  const [subView, setSubView] = useState<string>('all');
  const [district, setDistrictState] = useState<DistrictKey>('DHARMAPURI');
  const [userGeo, setUserGeoState] = useState<GeoSelectionValue>(() => createDefaultGeo('DHARMAPURI'));
  const [constituency, setConstituency] = useState<ConstituencyKey>('ALL');

  const setDistrict = (d: DistrictKey) => {
    setDistrictState(d);
    if (d !== 'ALL') {
      setUserGeoState(createDefaultGeo(d));
    }
  };

  const setUserGeo = (g: GeoSelectionValue) => {
    setUserGeoState(g);
    setDistrictState(g.districtNameEn.toUpperCase());
  };
  const [locationScope, setLocationScope] = useState<LocationScopeFilter>('DISTRICT');
  const [role, setRole] = useState<RoleKey>('FARMER');
  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [aiModalOpen, setAiModalOpen] = useState<boolean>(false);

  const navigateTo = (nextSection: PrimarySection, nextSubView = '') => {
    setSection(nextSection);
    setSubView(nextSubView);
  };

  const setTab = (legacyOrPrimary: PortalTab) => {
    const resolved = resolveLegacyTab(legacyOrPrimary);
    setSection(resolved.section);
    setSubView(resolved.subView);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const pushNotification: AppContextValue['pushNotification'] = (input) => {
    setNotifications((prev) => [
      { ...input, id: newId('N'), read: false, time: 'Just now' },
      ...prev.slice(0, 19),
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        section,
        subView,
        tab: section,
        setTab,
        navigateTo,
        district,
        setDistrict,
        userGeo,
        setUserGeo,
        constituency,
        setConstituency,
        locationScope,
        setLocationScope,
        role,
        setRole,
        globalSearch,
        setGlobalSearch,
        notifications,
        markNotificationRead,
        pushNotification,
        aiModalOpen,
        setAiModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppProvider');
  return ctx;
}
