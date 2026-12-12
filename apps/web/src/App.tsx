import { lazy, Suspense } from 'react';
import { Bot, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { FarmerFeedModule } from './features/feed/FarmerFeedModule';
import { AppProvider, useAppStore } from './store/useAppStore';
import { EmploymentProvider } from './store/useEmploymentStore';
import { ExchangeProvider } from './store/useExchangeStore';
import { LegalProvider } from './store/useLegalStore';
import { ServicesProvider } from './store/useServicesStore';

const MarketHub = lazy(() =>
  import('./features/hubs/SectionHubs').then((m) => ({ default: m.MarketHub }))
);
const ServicesHub = lazy(() =>
  import('./features/hubs/SectionHubs').then((m) => ({ default: m.ServicesHub }))
);
const CommunityHub = lazy(() =>
  import('./features/hubs/SectionHubs').then((m) => ({ default: m.CommunityHub }))
);
const MyFarmHub = lazy(() =>
  import('./features/hubs/SectionHubs').then((m) => ({ default: m.MyFarmHub }))
);
const MoreHub = lazy(() =>
  import('./features/hubs/SectionHubs').then((m) => ({ default: m.MoreHub }))
);
const ChatPrivacyModule = lazy(() =>
  import('./features/chat/ChatPrivacyModule').then((m) => ({ default: m.ChatPrivacyModule }))
);
const AiLivestockModule = lazy(() =>
  import('./features/ai-livestock/AiLivestockModule').then((m) => ({ default: m.AiLivestockModule }))
);

function Shell() {
  const { section, district, constituency, role, lang, aiModalOpen, setAiModalOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col overflow-x-hidden">
      <Navbar />
      <main
        key={`${district}-${constituency}-${role}`}
        className="mx-auto w-full max-w-7xl flex-1 px-3 sm:px-4 py-4 sm:py-5 pb-24 lg:pb-8"
      >
        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Loading section...
            </div>
          }
        >
          {section === 'feed' && <FarmerFeedModule />}
          {section === 'market' && <MarketHub />}
          {section === 'services' && <ServicesHub />}
          {section === 'community' && <CommunityHub />}
          {section === 'my_farm' && <MyFarmHub />}
          {section === 'more' && <MoreHub />}
          {section === 'messages' && <ChatPrivacyModule />}
        </Suspense>
      </main>

      {/* Ubiquitous Ask Uzhavar AI Quick Button (Accessible from Feed, Market, Services, Community, My Farm) */}
      <button
        type="button"
        onClick={() => setAiModalOpen(true)}
        aria-label="Ask Uzhavar AI"
        className="fixed bottom-16 right-4 lg:bottom-6 lg:right-6 z-40 inline-flex items-center gap-1.5 rounded-full bg-rose-900 px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-rose-800 cursor-pointer"
      >
        <Bot className="h-4 w-4 text-amber-200" />
        <span>{lang === 'ta' ? 'உழவர் AI' : 'Ask Uzhavar AI'}</span>
      </button>

      {/* Grounded Uzhavar AI Modal Drawer */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 p-3">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-slate-50 p-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
              <span className="text-sm font-bold text-rose-950 flex items-center gap-1.5">
                <Bot className="h-4 w-4 text-rose-900" /> Uzhavar AI Assistant (Grounded & Safety-Gated)
              </span>
              <button
                type="button"
                onClick={() => setAiModalOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <Suspense fallback={<div className="p-6 text-center text-xs">Loading Uzhavar AI...</div>}>
              <AiLivestockModule />
            </Suspense>
          </div>
        </div>
      )}

      <footer className="hidden lg:block border-t border-slate-200 bg-white py-3 text-center text-xs text-slate-500">
        உழவர் உறவு (Uzhavar Uravu) · Tamil Nadu Integrated Farmers Network · React 19 PWA + FastAPI
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <EmploymentProvider>
        <LegalProvider>
          <ExchangeProvider>
            <ServicesProvider>
              <Shell />
            </ServicesProvider>
          </ExchangeProvider>
        </LegalProvider>
      </EmploymentProvider>
    </AppProvider>
  );
}
