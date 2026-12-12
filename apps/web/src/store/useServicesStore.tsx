import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type ServiceReqStatus =
  | 'SUBMITTED'
  | 'MATCHING'
  | 'QUOTATION_RECEIVED'
  | 'SCHEDULED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'DISPUTED';

export interface ServiceProviderRecord {
  id: string;
  name: string;
  providerType: string;
  categoryCode: string;
  subcategories: string[];
  district: string;
  taluk: string;
  village: string;
  farmVisit: boolean;
  emergencyAvailable: boolean;
  isFreeService: boolean;
  pricingSummary: string;
  verificationLevel: string;
  isDemoData?: boolean;
}

export interface ServiceQuoteRecord {
  id: string;
  providerId: string;
  providerName: string;
  amountInr: number;
  pricingBasis: string;
  availableDate: string;
  status: 'PENDING' | 'ACCEPTED';
}

export interface ServiceRequestRecord {
  id: string;
  requestCode: string;
  farmerName: string;
  categoryCode: string;
  subcategory: string;
  description: string;
  district: string;
  taluk: string;
  village: string;
  details: Record<string, string | number | boolean>;
  isEmergency: boolean;
  voiceTranscript?: string;
  quotes: ServiceQuoteRecord[];
  acceptedQuoteId?: string;
  status: ServiceReqStatus;
  history: Array<{ toStatus: ServiceReqStatus; actorRole: string; note: string; at: string }>;
  createdAt: string;
}

export interface ServiceDisputeRecord {
  id: string;
  requestId?: string;
  providerId?: string;
  reportedBy: string;
  reason: string;
  status: 'OPEN' | 'RESOLVED';
}

interface ServicesState {
  providers: ServiceProviderRecord[];
  requests: ServiceRequestRecord[];
  disputes: ServiceDisputeRecord[];
}

const STORAGE_KEY = 'uzhavar_uravu_farmer_services_v1';

const INITIAL_SERVICES_STATE: ServicesState = {
  providers: [
    {
      id: 'SRV-DEMO-1',
      name: '[DEMO DATA] Dr. Aravindhan Veterinary Clinic',
      providerType: 'VETERINARY_PROFESSIONAL',
      categoryCode: 'VETERINARY',
      subcategories: ['Goat & Sheep Treatment', 'Cow & Buffalo Treatment', 'Emergency Vet Visit', 'Vaccination'],
      district: 'Dharmapuri',
      taluk: 'Nallampalli',
      village: 'Nallampalli',
      farmVisit: true,
      emergencyAvailable: true,
      isFreeService: false,
      pricingSummary: '₹300 clinic / ₹500 farm visit (DEMO DATA)',
      verificationLevel: 'PROFESSIONAL_VERIFIED',
      isDemoData: true,
    },
    {
      id: 'SRV-DEMO-2',
      name: '[DEMO DATA] Cauvery Paddy Harvester Rental',
      providerType: 'MACHINERY_OWNER',
      categoryCode: 'MACHINERY',
      subcategories: ['Paddy Harvester', 'Combine Harvester', 'Tractor & Rotavator'],
      district: 'Dharmapuri',
      taluk: 'Nallampalli',
      village: 'Nallampalli',
      farmVisit: true,
      emergencyAvailable: false,
      isFreeService: false,
      pricingSummary: '₹2,200/acre incl. operator (DEMO DATA)',
      verificationLevel: 'BUSINESS_VERIFIED',
      isDemoData: true,
    },
    {
      id: 'SRV-DEMO-3',
      name: '[DEMO DATA] Sri Murugan JCB & Borewell Rigs',
      providerType: 'EQUIPMENT_RENTAL',
      categoryCode: 'BOREWELL_WATER',
      subcategories: ['Borewell Drilling', 'JCB / Earthmoving', 'Excavator', 'Motor Pump Repair'],
      district: 'Dharmapuri',
      taluk: 'Pennagaram',
      village: 'Perumbalai',
      farmVisit: true,
      emergencyAvailable: false,
      isFreeService: false,
      pricingSummary: 'Quotation after site check (DEMO DATA)',
      verificationLevel: 'IDENTITY_VERIFIED',
      isDemoData: true,
    },
    {
      id: 'SRV-DEMO-4',
      name: '[DEMO DATA] Krishnagiri Certified Sapling Nursery',
      providerType: 'NURSERY_SUPPLIER',
      categoryCode: 'SEEDS_NURSERY',
      subcategories: ['Coconut Saplings', 'Mango Grafts', 'Vegetable Seedlings'],
      district: 'Krishnagiri',
      taluk: 'Kaveripattinam',
      village: 'Barur',
      farmVisit: true,
      emergencyAvailable: false,
      isFreeService: false,
      pricingSummary: 'Commercial — Licence Verified (DEMO DATA)',
      verificationLevel: 'BUSINESS_VERIFIED',
      isDemoData: true,
    },
    {
      id: 'SRV-DEMO-5',
      name: '[DEMO DATA] KVK Dharmapuri Free Extension Desk',
      providerType: 'GOVT_INSTITUTION',
      categoryCode: 'TRAINING_SUPPORT',
      subcategories: ['Free Soil Testing Guidance', 'Organic Training', 'Government Schemes'],
      district: 'Dharmapuri',
      taluk: 'Dharmapuri',
      village: 'Papparapatti',
      farmVisit: false,
      emergencyAvailable: false,
      isFreeService: true,
      pricingSummary: 'FREE Government Institutional Service (DEMO DATA)',
      verificationLevel: 'INSTITUTION_VERIFIED',
      isDemoData: true,
    },
  ],
  requests: [],
  disputes: [],
};

interface ServicesContextValue extends ServicesState {
  registerProvider: (input: Omit<ServiceProviderRecord, 'id' | 'verificationLevel'>) => ServiceProviderRecord;
  verifyProvider: (id: string, level: string) => void;
  createRequest: (input: Omit<ServiceRequestRecord, 'id' | 'requestCode' | 'quotes' | 'status' | 'history' | 'createdAt'>) => ServiceRequestRecord;
  submitQuote: (reqId: string, quote: Omit<ServiceQuoteRecord, 'id' | 'status'>) => void;
  acceptQuote: (reqId: string, quoteId: string) => void;
  updateStatus: (reqId: string, status: ServiceReqStatus, actorRole: string, note: string) => void;
  reportDispute: (reportedBy: string, reason: string, requestId?: string, providerId?: string) => void;
  resolveDispute: (id: string) => void;
}

const ServicesContext = createContext<ServicesContextValue | null>(null);

function loadServices(): ServicesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SERVICES_STATE;
    return { ...INITIAL_SERVICES_STATE, ...JSON.parse(raw) };
  } catch {
    return INITIAL_SERVICES_STATE;
  }
}

export function ServicesProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ServicesState>(loadServices);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const registerProvider: ServicesContextValue['registerProvider'] = (input) => {
    const rec: ServiceProviderRecord = {
      ...input,
      id: `SRV-${Date.now().toString(36).toUpperCase()}`,
      verificationLevel: 'BASIC_PROFILE',
    };
    setState((prev) => ({ ...prev, providers: [rec, ...prev.providers] }));
    return rec;
  };

  const verifyProvider = (id: string, level: string) => {
    setState((prev) => ({
      ...prev,
      providers: prev.providers.map((p) => (p.id === id ? { ...p, verificationLevel: level } : p)),
    }));
  };

  const createRequest: ServicesContextValue['createRequest'] = (input) => {
    const rec: ServiceRequestRecord = {
      ...input,
      id: `REQ-${Date.now().toString(36).toUpperCase()}`,
      requestCode: `UU-SRV-2026-${(state.requests.length + 1).toString().padStart(4, '0')}`,
      quotes: [],
      status: 'SUBMITTED',
      history: [{ toStatus: 'SUBMITTED', actorRole: 'FARMER', note: 'Request submitted', at: new Date().toISOString() }],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, requests: [rec, ...prev.requests] }));
    return rec;
  };

  const submitQuote: ServicesContextValue['submitQuote'] = (reqId, quote) => {
    const q: ServiceQuoteRecord = { ...quote, id: `QT-${Date.now().toString(36).toUpperCase()}`, status: 'PENDING' };
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === reqId
          ? {
              ...r,
              quotes: [...r.quotes, q],
              status: 'QUOTATION_RECEIVED',
              history: [...r.history, { toStatus: 'QUOTATION_RECEIVED', actorRole: 'PROVIDER', note: `${q.providerName}: ₹${q.amountInr}`, at: new Date().toISOString() }],
            }
          : r
      ),
    }));
  };

  const acceptQuote = (reqId: string, quoteId: string) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === reqId
          ? {
              ...r,
              acceptedQuoteId: quoteId,
              status: 'SCHEDULED',
              quotes: r.quotes.map((q) => (q.id === quoteId ? { ...q, status: 'ACCEPTED' } : q)),
              history: [...r.history, { toStatus: 'SCHEDULED', actorRole: 'FARMER', note: 'Quotation accepted — booking confirmed', at: new Date().toISOString() }],
            }
          : r
      ),
    }));
  };

  const updateStatus = (reqId: string, status: ServiceReqStatus, actorRole: string, note: string) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === reqId
          ? { ...r, status, history: [...r.history, { toStatus: status, actorRole, note, at: new Date().toISOString() }] }
          : r
      ),
    }));
  };

  const reportDispute = (reportedBy: string, reason: string, requestId?: string, providerId?: string) => {
    setState((prev) => ({
      ...prev,
      disputes: [{ id: `DSP-${Date.now().toString(36).toUpperCase()}`, requestId, providerId, reportedBy, reason, status: 'OPEN' }, ...prev.disputes],
    }));
  };

  const resolveDispute = (id: string) => {
    setState((prev) => ({
      ...prev,
      disputes: prev.disputes.map((d) => (d.id === id ? { ...d, status: 'RESOLVED' } : d)),
    }));
  };

  return (
    <ServicesContext.Provider
      value={{ ...state, registerProvider, verifyProvider, createRequest, submitQuote, acceptQuote, updateStatus, reportDispute, resolveDispute }}
    >
      {children}
    </ServicesContext.Provider>
  );
}

export function useServicesStore() {
  const ctx = useContext(ServicesContext);
  if (!ctx) throw new Error('useServicesStore must be used inside ServicesProvider');
  return ctx;
}
