import { useEffect, useState } from 'react';
import {
  Bell,
  Bot,
  Grid,
  Home,
  MapPin,
  MessageCircle,
  Search,
  Settings,
  ShoppingBag,
  Sprout,
  User,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { DHARMAPURI_CONSTITUENCIES } from '../data/employmentMaster';
import { formatGeoSummary, getDistrictById, TN_38_DISTRICTS } from '../data/tnGeoMaster';
import {
  filterCategorizedLocalities,
  loadTnDistrictLocalities,
  type LgdDistrictDetail,
  type LocalityCategory,
} from '../lib/tnGeoLoader';
import { useAppStore } from '../store/useAppStore';
import type { ConstituencyKey, DistrictKey, PrimarySection, RoleKey } from '../types/domain';

const PRIMARY_NAV: Array<{ id: PrimarySection; labelTa: string; labelEn: string; icon: typeof Home }> = [
  { id: 'feed', labelTa: 'முகப்பு', labelEn: 'Feed', icon: Home },
  { id: 'market', labelTa: 'சந்தை', labelEn: 'Market', icon: ShoppingBag },
  { id: 'services', labelTa: 'சேவைகள்', labelEn: 'Services', icon: Wrench },
  { id: 'community', labelTa: 'குழுக்கள்', labelEn: 'Community', icon: Users },
  { id: 'my_farm', labelTa: 'என் பண்ணை', labelEn: 'My Farm', icon: Sprout },
  { id: 'more', labelTa: 'மேலும்', labelEn: 'More', icon: Grid },
];

export function Navbar() {
  const {
    lang,
    setLang,
    section,
    navigateTo,
    district,
    setDistrict,
    userGeo,
    setUserGeo,
    constituency,
    setConstituency,
    role,
    setRole,
    globalSearch,
    setGlobalSearch,
    notifications,
    markNotificationRead,
    setAiModalOpen,
  } = useAppStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [showAdminRoleSwitch, setShowAdminRoleSwitch] = useState(false);
  const [profileLgd, setProfileLgd] = useState<LgdDistrictDetail | null>(null);
  const [profileTalukCode, setProfileTalukCode] = useState('');
  const [profileCat, setProfileCat] = useState<LocalityCategory>('village_panchayat');

  useEffect(() => {
    let active = true;
    setProfileTalukCode('');
    const dObj = getDistrictById(userGeo.districtId);
    if (!dObj?.lgdCode) {
      setProfileLgd(null);
      return;
    }
    loadTnDistrictLocalities(dObj.lgdCode).then((data) => {
      if (active) setProfileLgd(data);
    });
    return () => {
      active = false;
    };
  }, [userGeo.districtId]);

  const profileLocalities = profileLgd
    ? filterCategorizedLocalities(profileLgd, {
        category: profileCat,
        talukCode: profileTalukCode,
        limit: 120,
      })
    : [];

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rose-900/15 bg-white/95 backdrop-blur">
        {/* Subtle Pilot Disclaimer Strip */}
        <div className="bg-rose-950 px-3 py-0.5 text-center text-[10px] font-medium text-amber-200">
          {lang === 'ta'
            ? 'உழவர் உறவு முன்னோடித் தளம் · தருமபுரி & தமிழ்நாடு · மாதிரித் தரவு (அரசு தளம் அல்ல)'
            : 'Uzhavar Uravu Pilot · Dharmapuri & Tamil Nadu · Demo Data (Not a Govt Portal)'}
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-4">
          {/* Left: Logo & Brand */}
          <button
            type="button"
            onClick={() => navigateTo('feed', 'all')}
            className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
          >
            <img src="./icon.svg" alt="Uzhavar Uravu" className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-xl shadow-xs" />
            <div className="min-w-0">
              <span className="block truncate text-sm sm:text-base font-bold text-slate-900">
                {lang === 'ta' ? 'உழவர் உறவு' : 'Uzhavar Uravu'}
              </span>
              <span className="hidden sm:block truncate text-[10px] text-slate-500">
                {lang === 'ta' ? 'விவசாயிகள் வலையமைப்பு' : 'Farmer Community'}
              </span>
            </div>
          </button>

          {/* Centre: Clean 6-Item Desktop Navigation (No horizontal scroll) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id, item.id === 'more' ? 'menu' : '')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'bg-rose-900 text-white shadow-xs' : 'text-slate-700 hover:bg-rose-50 hover:text-rose-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {lang === 'ta' ? item.labelTa : item.labelEn}
                </button>
              );
            })}
          </nav>

          {/* Right: Search, Messages, Notifications, Language, Profile */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen((v) => !v)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-rose-50 hover:text-rose-900 cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Messages"
              onClick={() => navigateTo('messages', 'inbox')}
              className={`hidden sm:inline-flex rounded-xl border p-2 cursor-pointer ${
                section === 'messages'
                  ? 'border-rose-900 bg-rose-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-rose-50 hover:text-rose-900'
              }`}
            >
              <MessageCircle className="h-4 w-4" />
            </button>

            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                className="relative rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-rose-50 hover:text-rose-900 cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-900 text-[9px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg z-50 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="font-bold text-slate-900">{lang === 'ta' ? 'அறிவிப்புகள்' : 'Notifications'}</span>
                    <button type="button" onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 space-y-1.5 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          navigateTo(n.targetSection, n.targetSubView);
                          setNotifOpen(false);
                        }}
                        className={`w-full text-left rounded-xl p-2.5 border cursor-pointer ${
                          n.read ? 'border-slate-100 bg-slate-50 text-slate-600' : 'border-rose-200 bg-rose-50/50 text-slate-900 font-semibold'
                        }`}
                      >
                        <p>{lang === 'ta' ? n.titleTa : n.titleEn}</p>
                        <span className="text-[10px] text-slate-400">{n.time}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}
              className="hidden sm:inline-flex rounded-xl bg-rose-900 px-2.5 py-2 text-[11px] font-bold text-white hover:bg-rose-800 cursor-pointer"
            >
              {lang === 'ta' ? 'EN' : 'தமிழ்'}
            </button>

            {/* Profile, Location & Settings Menu */}
            <div className="relative">
              <button
                type="button"
                aria-label="Profile and Settings"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-900 hover:bg-rose-100 cursor-pointer"
              >
                <User className="h-4 w-4" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-lg z-50 text-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-900">{lang === 'ta' ? 'சுயவிவரம் & அமைப்புகள்' : 'Profile & Location Settings'}</span>
                    <button type="button" onClick={() => setProfileOpen(false)} className="text-slate-400 cursor-pointer"><X className="h-4 w-4" /></button>
                  </div>

                  {/* Mobile Language & Messages shortcuts */}
                  <div className="grid grid-cols-2 gap-1.5 sm:hidden">
                    <button
                      type="button"
                      onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}
                      className="rounded-xl bg-rose-900 py-1.5 font-bold text-white cursor-pointer"
                    >
                      {lang === 'ta' ? 'Switch to EN' : 'தமிழ் மொழி'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigateTo('messages', 'inbox');
                        setProfileOpen(false);
                      }}
                      className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 font-bold text-slate-800 cursor-pointer"
                    >
                      Messages
                    </button>
                  </div>

                  {/* Location Controls (All 38 Districts · 317 Taluks · 18,710 Villages/Town Panchayats) */}
                  <div className="space-y-2">
                    <label className="block">
                      <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {lang === 'ta' ? 'மாவட்டம் (38 மாவட்டங்கள்)' : 'District (All 38 TN Districts)'}
                      </span>
                      <select
                        value={district === 'ALL' ? 'ALL' : userGeo.districtId}
                        onChange={(e) => {
                          if (e.target.value === 'ALL') {
                            setDistrict('ALL' as DistrictKey);
                          } else {
                            const d = getDistrictById(e.target.value);
                            if (d) {
                              setUserGeo({
                                areaType: 'RURAL',
                                districtId: d.id,
                                districtNameEn: d.nameEn,
                                districtNameTa: d.nameTa,
                                approxLat: d.approxLat,
                                approxLng: d.approxLng,
                              });
                            }
                          }
                        }}
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold"
                      >
                        <option value="ALL">{lang === 'ta' ? 'தமிழ்நாடு முழுவதும்' : 'All Tamil Nadu'}</option>
                        {TN_38_DISTRICTS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.nameTa} · {d.nameEn}
                          </option>
                        ))}
                      </select>
                    </label>

                    {district !== 'ALL' && profileLgd && (
                      <>
                        <label className="block">
                          <span className="text-[10px] font-bold text-slate-500">
                            {lang === 'ta' ? `தாலுகா (${profileLgd.taluks.length})` : `Taluk (${profileLgd.taluks.length})`}
                          </span>
                          <select
                            value={profileTalukCode}
                            onChange={(e) => {
                              setProfileTalukCode(e.target.value);
                              const t = profileLgd.taluks.find((x) => x.code === e.target.value);
                              setUserGeo({
                                ...userGeo,
                                talukId: t ? `LGD-T-${t.code}` : undefined,
                                talukNameEn: t?.nameEn,
                                wardOrLocality: '',
                              });
                            }}
                            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold"
                          >
                            <option value="">{lang === 'ta' ? 'அனைத்து தாலுகாக்கள்' : 'All Taluks'}</option>
                            {profileLgd.taluks.map((t) => (
                              <option key={t.code} value={t.code}>
                                {t.nameTa} · {t.nameEn}
                              </option>
                            ))}
                          </select>
                        </label>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-slate-500">
                              {lang === 'ta' ? 'கிராம ஊராட்சி / பேரூராட்சி' : 'Village / Town Panchayat'}
                            </span>
                            <div className="flex gap-1">
                              {(
                                [
                                  ['village_panchayat', lang === 'ta' ? 'கிராமம்' : 'Village'],
                                  ['town_panchayat_urban', lang === 'ta' ? 'பேரூராட்சி' : 'Town'],
                                ] as const
                              ).map(([ck, lbl]) => (
                                <button
                                  key={ck}
                                  type="button"
                                  onClick={() => setProfileCat(ck)}
                                  className={`rounded-full px-2 py-0.5 text-[9px] font-bold cursor-pointer ${
                                    profileCat === ck ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {lbl}
                                </button>
                              ))}
                            </div>
                          </div>
                          <select
                            value={userGeo.wardOrLocality || ''}
                            onChange={(e) => {
                              const picked = profileLocalities.find(
                                (loc) => `${loc.nameEn}${loc.pincode ? ` (${loc.pincode})` : ''}` === e.target.value
                              );
                              setUserGeo({
                                ...userGeo,
                                areaType: profileCat === 'town_panchayat_urban' ? 'URBAN' : 'RURAL',
                                wardOrLocality: e.target.value,
                                approxLat: picked?.approxLat ?? userGeo.approxLat,
                                approxLng: picked?.approxLng ?? userGeo.approxLng,
                              });
                            }}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold"
                          >
                            <option value="">
                              {lang === 'ta'
                                ? `தேர்ந்தெடு (${profileLocalities.length})`
                                : `Select locality (${profileLocalities.length})`}
                            </option>
                            {profileLocalities.map((loc) => {
                              const val = `${loc.nameEn}${loc.pincode ? ` (${loc.pincode})` : ''}`;
                              return (
                                <option key={loc.code} value={val}>
                                  {lang === 'ta' ? `${loc.nameTa} · ${loc.nameEn}` : val}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                        <p className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[10px] font-semibold text-emerald-900">
                          {formatGeoSummary(userGeo, lang)}
                        </p>
                      </>
                    )}

                    {(district === 'DHARMAPURI' || district === 'ALL') && (
                      <label className="block">
                        <span className="text-[10px] font-bold text-slate-500">{lang === 'ta' ? 'தொகுதி (Dharmapuri ACs)' : 'Assembly Constituency'}</span>
                        <select
                          value={constituency}
                          onChange={(e) => setConstituency(e.target.value as ConstituencyKey)}
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold"
                        >
                          <option value="ALL">{lang === 'ta' ? 'அனைத்து 5 தொகுதிகள்' : 'All 5 Constituencies'}</option>
                          {DHARMAPURI_CONSTITUENCIES.map((c) => (
                            <option key={c.code} value={c.code}>{lang === 'ta' ? c.nameTa : c.nameEn}</option>
                          ))}
                        </select>
                      </label>
                    )}
                  </div>

                  {/* Quick Links including Mobile "More" & Ask AI */}
                  <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        navigateTo('more', 'menu');
                        setProfileOpen(false);
                      }}
                      className="rounded-xl border border-rose-200 bg-rose-50 py-1.5 font-bold text-rose-900 cursor-pointer"
                    >
                      {lang === 'ta' ? 'மேலும் (அரசு/சட்டம்)' : 'More Menu'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAiModalOpen(true);
                        setProfileOpen(false);
                      }}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-700 py-1.5 font-bold text-white cursor-pointer"
                    >
                      <Bot className="h-3.5 w-3.5" /> Uzhavar AI
                    </button>
                  </div>

                  {/* Collapsible Role / Admin Settings (Hidden from ordinary farmers by default) */}
                  <div className="pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setShowAdminRoleSwitch((v) => !v)}
                      className="flex w-full items-center justify-between text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1"><Settings className="h-3.5 w-3.5" /> Admin / Role Settings</span>
                      <span>{showAdminRoleSwitch ? '−' : '+'}</span>
                    </button>
                    {showAdminRoleSwitch && (
                      <select
                        aria-label="Active Persona Role"
                        value={role}
                        onChange={(e) => setRole(e.target.value as RoleKey)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold"
                      >
                        <option value="FARMER">Farmer (Default)</option>
                        <option value="EMPLOYER_VERIFIED">Verified Employer</option>
                        <option value="ADVOCATE_VERIFIED">Verified Advocate</option>
                        <option value="FPO_SECRETARY">FPO Secretary</option>
                        <option value="BLOCK_MOD">Block Moderator / Admin</option>
                        <option value="MLA">MLA Office / Analytics</option>
                        <option value="SCHEME_VERIFIER">Scheme Verifier</option>
                      </select>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Global Search Bar */}
        {searchOpen && (
          <div className="border-t border-slate-100 bg-slate-50 px-3 py-2">
            <div className="mx-auto flex max-w-2xl items-center gap-2">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  if (section !== 'feed') navigateTo('feed', 'all');
                }}
                placeholder={lang === 'ta' ? 'தேடுக: தக்காளி, ஹார்வெஸ்டர், ஜேசிபி, கால்நடை மருத்துவர், திட்டங்கள்...' : 'Search feed: Tomato, Harvester, JCB, Vet, Transport, Schemes...'}
                className="flex-1 bg-transparent text-xs text-slate-900 focus:outline-none"
              />
              {globalSearch && (
                <button type="button" onClick={() => setGlobalSearch('')} className="text-xs font-bold text-slate-500 cursor-pointer">
                  Clear
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Fixed 5-Item Mobile Bottom Navigation (360px safe — no 12-item overflow!) */}
      <nav aria-label="Mobile Navigation" className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white lg:hidden">
        <div className="grid grid-cols-5 px-1 py-1.5">
          {PRIMARY_NAV.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id, '')}
                className={`flex flex-col items-center justify-center rounded-xl py-1 text-[10px] font-bold ${
                  active ? 'bg-rose-50 text-rose-900' : 'text-slate-600'
                }`}
              >
                <Icon className="h-4 w-4 mb-0.5" />
                <span className="truncate max-w-full px-0.5">{lang === 'ta' ? item.labelTa : item.labelEn}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
