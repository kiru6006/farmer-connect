import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { PostCategoryKey, PostMediaItem } from '../components/CreatePostModal/postComposerConfig';
import type { GeoSelectionValue } from '../data/tnGeoMaster';

export interface ExchangeFeedPost {
  id: string;
  postType: string;
  categoryKey?: PostCategoryKey;
  status?: 'DRAFT' | 'PUBLISHED';
  ownerName: string;
  isMine?: boolean;
  title: string;
  summary: string;
  cropOrItem?: string;
  quantity?: number;
  unit?: string;
  userPostedPriceInr?: number;
  district: string;
  talukOrBlock: string;
  villageApprox: string;
  geo?: GeoSelectionValue;
  scheduleDateTime?: string;
  media?: PostMediaItem[];
  specs?: Record<string, string>;
  voiceTranscript?: string;
  interestedCount: number;
  saved?: boolean;
  reported?: boolean;
  isDemo?: boolean;
  createdAt: string;
}

export interface ProduceExchangeLot {
  id: string;
  ownerName: string;
  cropName: string;
  variety: string;
  totalQty: number;
  availableQty: number;
  unit: string;
  grade: string;
  userPricePerUnitInr: number;
  negotiable: boolean;
  district: string;
  taluk: string;
  villageApprox: string;
  isDemo?: boolean;
}

export interface TransportVehicle {
  id: string;
  providerName: string;
  vehicleType: string;
  originDistrict: string;
  destinationMarket: string;
  totalCapacityKg: number;
  availableCapacityKg: number;
  estCostPerKgInr: number;
  departureDate: string;
  verified: boolean;
  sharedRiders: Array<{ farmerName: string; crop: string; weightKg: number; estCostInr: number }>;
  isDemo?: boolean;
}

export interface AgriExpert {
  id: string;
  fullName: string;
  district: string;
  specialisations: string[];
  serviceMode: 'FREE' | 'PAID' | 'HYBRID';
  communityVerified: boolean;
  professionalVerified: boolean;
  isDemo?: boolean;
}

export interface AgriQuery {
  id: string;
  farmerName: string;
  district: string;
  cropName: string;
  question: string;
  responses: Array<{ id: string; authorName: string; isFollowup: boolean; body: string; sourceRef?: string }>;
  isDemo?: boolean;
}

export interface SeedNurseryItem {
  id: string;
  providerName: string;
  itemType: 'SEED' | 'NURSERY' | 'PLANT_SERVICE';
  cropOrPlant: string;
  district: string;
  serviceMode: 'FREE' | 'PAID';
  licenceRef?: string;
  isDemo?: boolean;
}

interface ExchangeState {
  posts: ExchangeFeedPost[];
  produceLots: ProduceExchangeLot[];
  vehicles: TransportVehicle[];
  experts: AgriExpert[];
  queries: AgriQuery[];
  seedsNurseries: SeedNurseryItem[];
}

const STORAGE_KEY = 'uzhavar_uravu_exchange_doc26_v1';

const INITIAL_EXCHANGE: ExchangeState = {
  posts: [
    {
      id: 'EX-DEMO-1',
      postType: 'Need Transport',
      ownerName: '[DEMO] Muruganandam K.',
      title: 'Tomato 1,000 kg — Karimangalam to Hosur Shared Transport',
      summary: 'என்னிடம் ஆயிரம் கிலோ தக்காளி உள்ளது. காரிமங்கலத்தில் இருந்து ஓசூர் சந்தைக்கு பகிர்வு வாகனம் தேவை.',
      cropOrItem: 'Tomato',
      quantity: 1000,
      unit: 'kg',
      district: 'Dharmapuri',
      talukOrBlock: 'Karimangalam',
      villageApprox: 'Karimangalam (Approx)',
      interestedCount: 4,
      isDemo: true,
      createdAt: '2026-12-12T09:15:00+05:30',
    },
    {
      id: 'EX-DEMO-2',
      postType: 'I Have Produce',
      ownerName: '[DEMO] Selvi M.',
      title: 'Organic Finger Millet (Ragi) — 800 kg Ready for Pickup',
      summary: 'Grade A harvested ragi available in Palacode. Price negotiable for direct FPO/buyers.',
      cropOrItem: 'Finger Millet',
      quantity: 800,
      unit: 'kg',
      userPostedPriceInr: 38,
      district: 'Dharmapuri',
      talukOrBlock: 'Palacode',
      villageApprox: 'Mallapuram (Approx)',
      interestedCount: 6,
      isDemo: true,
      createdAt: '2026-12-12T09:15:00+05:30',
    },
  ],
  produceLots: [
    {
      id: 'LOT-DEMO-1',
      ownerName: '[DEMO] Muruganandam K.',
      cropName: 'Tomato',
      variety: 'Sivam Hybrid',
      totalQty: 1000,
      availableQty: 1000,
      unit: 'kg',
      grade: 'Grade A',
      userPricePerUnitInr: 24,
      negotiable: true,
      district: 'Dharmapuri',
      taluk: 'Karimangalam',
      villageApprox: 'Karimangalam (Approx)',
      isDemo: true,
    },
  ],
  vehicles: [
    {
      id: 'VEH-DEMO-1',
      providerName: '[DEMO] Kavi Agri Logistics',
      vehicleType: 'Mini Tempo 3T',
      originDistrict: 'Dharmapuri',
      destinationMarket: 'Hosur Mandi',
      totalCapacityKg: 3000,
      availableCapacityKg: 2000,
      estCostPerKgInr: 2.0,
      departureDate: '2026-12-15',
      verified: true,
      sharedRiders: [{ farmerName: '[DEMO] Farmer A', crop: 'Tomato', weightKg: 1000, estCostInr: 2000 }],
      isDemo: true,
    },
  ],
  experts: [
    {
      id: 'EXP-DEMO-1',
      fullName: '[DEMO] Dr. Kannan (Horticulture)',
      district: 'Dharmapuri',
      specialisations: ['Horticulture', 'Soil Science', 'Drip Irrigation'],
      serviceMode: 'FREE',
      communityVerified: true,
      professionalVerified: true,
      isDemo: true,
    },
    {
      id: 'EXP-DEMO-2',
      fullName: '[DEMO] Meena R. (Plant Pathology)',
      district: 'Krishnagiri',
      specialisations: ['Plant Pathology', 'Mango IPM'],
      serviceMode: 'HYBRID',
      communityVerified: true,
      professionalVerified: false,
      isDemo: true,
    },
  ],
  queries: [
    {
      id: 'Q-DEMO-1',
      farmerName: '[DEMO] Selvi M.',
      district: 'Dharmapuri',
      cropName: 'Tomato',
      question: 'Leaf curling noticed after continuous rain in Karimangalam. What cultural step first?',
      responses: [
        {
          id: 'R-1',
          authorName: '[DEMO] Dr. Kannan',
          isFollowup: false,
          body: 'Ensure field drainage immediately and remove severely affected leaves. Refer to TNAU IPM portal before any spray.',
          sourceRef: 'https://agritech.tnau.ac.in/',
        },
      ],
      isDemo: true,
    },
  ],
  seedsNurseries: [
    {
      id: 'SN-DEMO-1',
      providerName: '[DEMO] Krishnagiri Certified Mango Nursery',
      itemType: 'NURSERY',
      cropOrPlant: 'Alphonso & Banganapalli Grafts',
      district: 'Krishnagiri',
      serviceMode: 'PAID',
      licenceRef: 'DEMO-LIC-001',
      isDemo: true,
    },
    {
      id: 'SN-DEMO-2',
      providerName: '[DEMO] Pennagaram Traditional Seed Bank',
      itemType: 'SEED',
      cropOrPlant: 'Traditional Finger Millet (Ragi)',
      district: 'Dharmapuri',
      serviceMode: 'FREE',
      isDemo: true,
    },
  ],
};

interface ExchangeContextValue extends ExchangeState {
  addPost: (input: Omit<ExchangeFeedPost, 'id' | 'interestedCount' | 'createdAt'>) => void;
  updatePost: (id: string, patch: Partial<ExchangeFeedPost>) => void;
  publishDraft: (id: string) => void;
  deletePost: (id: string) => void;
  interactPost: (id: string, kind: 'interested' | 'save' | 'report') => void;
  addProduceLot: (input: Omit<ProduceExchangeLot, 'id' | 'availableQty'>) => void;
  allocateProduce: (id: string, qty: number) => { ok: boolean; error?: string };
  addVehicle: (input: Omit<TransportVehicle, 'id' | 'availableCapacityKg' | 'sharedRiders'>) => void;
  joinTransport: (vehicleId: string, farmerName: string, crop: string, weightKg: number) => { ok: boolean; error?: string };
  registerExpert: (input: Omit<AgriExpert, 'id' | 'communityVerified' | 'professionalVerified'>) => void;
  verifyExpertProfessional: (id: string) => void;
  askQuestion: (farmerName: string, district: string, cropName: string, question: string) => void;
  replyQuery: (queryId: string, authorName: string, body: string, isFollowup: boolean) => void;
  addSeedNursery: (input: Omit<SeedNurseryItem, 'id'>) => void;
}

const ExchangeContext = createContext<ExchangeContextValue | null>(null);

function loadExchange(): ExchangeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_EXCHANGE;
    return { ...INITIAL_EXCHANGE, ...JSON.parse(raw) };
  } catch {
    return INITIAL_EXCHANGE;
  }
}

export function ExchangeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ExchangeState>(loadExchange);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const addPost: ExchangeContextValue['addPost'] = (input) => {
    const rec: ExchangeFeedPost = {
      ...input,
      status: input.status || 'PUBLISHED',
      id: `EX-${Date.now().toString(36).toUpperCase()}`,
      isMine: true,
      interestedCount: 0,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, posts: [rec, ...prev.posts] }));
  };

  const updatePost: ExchangeContextValue['updatePost'] = (id, patch) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const publishDraft: ExchangeContextValue['publishDraft'] = (id) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === id ? { ...p, status: 'PUBLISHED', createdAt: new Date().toISOString() } : p
      ),
    }));
  };

  const deletePost: ExchangeContextValue['deletePost'] = (id) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== id),
    }));
  };

  const interactPost: ExchangeContextValue['interactPost'] = (id, kind) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => {
        if (p.id !== id) return p;
        if (kind === 'interested') return { ...p, interestedCount: p.interestedCount + 1 };
        if (kind === 'save') return { ...p, saved: !p.saved };
        return { ...p, reported: true };
      }),
    }));
  };

  const addProduceLot: ExchangeContextValue['addProduceLot'] = (input) => {
    const rec: ProduceExchangeLot = {
      ...input,
      id: `LOT-${Date.now().toString(36).toUpperCase()}`,
      availableQty: input.totalQty,
    };
    setState((prev) => ({ ...prev, produceLots: [rec, ...prev.produceLots] }));
  };

  const allocateProduce = (id: string, qty: number) => {
    const lot = state.produceLots.find((l) => l.id === id);
    if (!lot) return { ok: false, error: 'Listing not found' };
    if (qty <= 0 || qty > lot.availableQty) {
      return { ok: false, error: `Only ${lot.availableQty} ${lot.unit} remaining.` };
    }
    setState((prev) => ({
      ...prev,
      produceLots: prev.produceLots.map((l) => (l.id === id ? { ...l, availableQty: l.availableQty - qty } : l)),
    }));
    return { ok: true };
  };

  const addVehicle: ExchangeContextValue['addVehicle'] = (input) => {
    const rec: TransportVehicle = {
      ...input,
      id: `VEH-${Date.now().toString(36).toUpperCase()}`,
      availableCapacityKg: input.totalCapacityKg,
      sharedRiders: [],
    };
    setState((prev) => ({ ...prev, vehicles: [rec, ...prev.vehicles] }));
  };

  const joinTransport = (vehicleId: string, farmerName: string, crop: string, weightKg: number) => {
    const veh = state.vehicles.find((v) => v.id === vehicleId);
    if (!veh) return { ok: false, error: 'Vehicle not found' };
    if (weightKg <= 0 || weightKg > veh.availableCapacityKg) {
      return { ok: false, error: `Vehicle overbooking prevented: only ${veh.availableCapacityKg} kg spare capacity.` };
    }
    const estCostInr = Math.round(weightKg * veh.estCostPerKgInr);
    setState((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map((v) =>
        v.id === vehicleId
          ? {
              ...v,
              availableCapacityKg: v.availableCapacityKg - weightKg,
              sharedRiders: [...v.sharedRiders, { farmerName, crop, weightKg, estCostInr }],
            }
          : v
      ),
    }));
    return { ok: true };
  };

  const registerExpert: ExchangeContextValue['registerExpert'] = (input) => {
    const rec: AgriExpert = {
      ...input,
      id: `EXP-${Date.now().toString(36).toUpperCase()}`,
      communityVerified: true,
      professionalVerified: false,
    };
    setState((prev) => ({ ...prev, experts: [rec, ...prev.experts] }));
  };

  const verifyExpertProfessional = (id: string) => {
    setState((prev) => ({
      ...prev,
      experts: prev.experts.map((e) => (e.id === id ? { ...e, professionalVerified: true } : e)),
    }));
  };

  const askQuestion = (farmerName: string, district: string, cropName: string, question: string) => {
    const q: AgriQuery = {
      id: `Q-${Date.now().toString(36).toUpperCase()}`,
      farmerName,
      district,
      cropName,
      question,
      responses: [],
    };
    setState((prev) => ({ ...prev, queries: [q, ...prev.queries] }));
  };

  const replyQuery = (queryId: string, authorName: string, body: string, isFollowup: boolean) => {
    setState((prev) => ({
      ...prev,
      queries: prev.queries.map((q) =>
        q.id === queryId
          ? { ...q, responses: [...q.responses, { id: `R-${Date.now()}`, authorName, isFollowup, body }] }
          : q
      ),
    }));
  };

  const addSeedNursery: ExchangeContextValue['addSeedNursery'] = (input) => {
    setState((prev) => ({
      ...prev,
      seedsNurseries: [{ ...input, id: `SN-${Date.now().toString(36).toUpperCase()}` }, ...prev.seedsNurseries],
    }));
  };

  return (
    <ExchangeContext.Provider
      value={{
        ...state,
        addPost,
        updatePost,
        publishDraft,
        deletePost,
        interactPost,
        addProduceLot,
        allocateProduce,
        addVehicle,
        joinTransport,
        registerExpert,
        verifyExpertProfessional,
        askQuestion,
        replyQuery,
        addSeedNursery,
      }}
    >
      {children}
    </ExchangeContext.Provider>
  );
}

export function useExchangeStore() {
  const ctx = useContext(ExchangeContext);
  if (!ctx) throw new Error('useExchangeStore must be used inside ExchangeProvider');
  return ctx;
}
