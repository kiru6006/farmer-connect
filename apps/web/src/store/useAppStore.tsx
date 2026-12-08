import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ConstituencyKey, DistrictKey, Lang, PortalTab, RoleKey } from '../types/domain';

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  tab: PortalTab;
  setTab: (t: PortalTab) => void;
  district: DistrictKey;
  setDistrict: (d: DistrictKey) => void;
  constituency: ConstituencyKey;
  setConstituency: (c: ConstituencyKey) => void;
  role: RoleKey;
  setRole: (r: RoleKey) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ta');
  const [tab, setTab] = useState<PortalTab>('home');
  const [district, setDistrict] = useState<DistrictKey>('ALL');
  const [constituency, setConstituency] = useState<ConstituencyKey>('ALL');
  const [role, setRole] = useState<RoleKey>('FARMER');

  return (
    <AppContext.Provider
      value={{ lang, setLang, tab, setTab, district, setDistrict, constituency, setConstituency, role, setRole }}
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
