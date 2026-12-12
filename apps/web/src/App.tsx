import { lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { HomeModule } from './features/home/HomeModule';
import { AppProvider, useAppStore } from './store/useAppStore';
import { EmploymentProvider } from './store/useEmploymentStore';
import { LegalProvider } from './store/useLegalStore';
import { ExchangeProvider } from './store/useExchangeStore';
import { ServicesProvider } from './store/useServicesStore';

const FarmerServicesModule = lazy(() =>
  import('./features/services/FarmerServicesModule').then((m) => ({ default: m.FarmerServicesModule }))
);

const UzhavarExchangeModule = lazy(() =>
  import('./features/exchange/UzhavarExchangeModule').then((m) => ({ default: m.UzhavarExchangeModule }))
);

const EmploymentModule = lazy(() =>
  import('./features/employment/EmploymentModule').then((m) => ({ default: m.EmploymentModule }))
);
const LegalServicesModule = lazy(() =>
  import('./features/legal/LegalServicesModule').then((m) => ({ default: m.LegalServicesModule }))
);

const DirectoryModule = lazy(() =>
  import('./features/directory/DirectoryModule').then((m) => ({ default: m.DirectoryModule }))
);
const CommunitiesModule = lazy(() =>
  import('./features/communities/CommunitiesModule').then((m) => ({ default: m.CommunitiesModule }))
);
const ChatPrivacyModule = lazy(() =>
  import('./features/chat/ChatPrivacyModule').then((m) => ({ default: m.ChatPrivacyModule }))
);
const SchemesModule = lazy(() =>
  import('./features/schemes/SchemesModule').then((m) => ({ default: m.SchemesModule }))
);
const GrievancesModule = lazy(() =>
  import('./features/grievances/GrievancesModule').then((m) => ({ default: m.GrievancesModule }))
);
const MarketplaceWaterModule = lazy(() =>
  import('./features/marketplace/MarketplaceWaterModule').then((m) => ({ default: m.MarketplaceWaterModule }))
);
const AiLivestockModule = lazy(() =>
  import('./features/ai-livestock/AiLivestockModule').then((m) => ({ default: m.AiLivestockModule }))
);
const ArchitectureModule = lazy(() =>
  import('./features/architecture/ArchitectureModule').then((m) => ({ default: m.ArchitectureModule }))
);

function Shell() {
  const { tab, district, constituency, role } = useAppStore();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col overflow-x-hidden">
      <Navbar />
      <main
        key={`${district}-${constituency}-${role}`}
        className="mx-auto w-full max-w-7xl flex-1 px-3 sm:px-4 py-4 sm:py-6 pb-24 md:pb-8"
      >
        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Loading module...
            </div>
          }
        >
          {tab === 'home' && <HomeModule />}
          {tab === 'services' && <FarmerServicesModule />}
          {tab === 'exchange' && <UzhavarExchangeModule />}
          {tab === 'employment' && <EmploymentModule />}
          {tab === 'legal' && <LegalServicesModule />}
          {tab === 'directory' && <DirectoryModule />}
          {tab === 'communities' && <CommunitiesModule />}
          {tab === 'chat' && <ChatPrivacyModule />}
          {tab === 'schemes' && <SchemesModule />}
          {tab === 'grievances' && <GrievancesModule />}
          {tab === 'market' && <MarketplaceWaterModule />}
          {tab === 'ai' && <AiLivestockModule />}
          {tab === 'architecture' && <ArchitectureModule />}
        </Suspense>
      </main>
      <footer className="hidden md:block border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        உழவர் உறவு (Uzhavar Uravu) · Tamil Nadu Integrated Farmers Network · React 19 PWA + FastAPI Blueprint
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
