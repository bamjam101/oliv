import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Deal, DealStage, MEDDICScore, ForecastCategory } from '@/lib/types';

interface DealsState {
  deals: Deal[];
  selectedDealId: string | null;

  // Actions
  addDeal: (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateDeal: (id: string, updates: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;
  setSelectedDeal: (id: string | null) => void;
  updateMEDDIC: (dealId: string, meddic: MEDDICScore) => void;
  getDealById: (id: string) => Deal | undefined;
  getDealsByStage: (stage: DealStage) => Deal[];
  getHighRiskDeals: () => Deal[];
}

// Generate sample deals with realistic MEDDIC data - matching Oliv's UI
const generateSampleDeals = (): Deal[] => [
  {
    id: '1',
    name: 'Dunder Mifflin',
    company: 'Dunder Mifflin Inc',
    stage: 'proposal',
    amount: 200000,
    probability: 70,
    aiProbability: 65,
    forecastCategory: 'best_case',
    closeDate: '2025-12-18',
    nextStep: 'Send revised proposal with requested adjustments',
    nextStepDate: '2025-12-03',
    owner: 'Sarah Chen',
    contacts: [
      { id: 'c1', name: 'Michael Scott', email: 'mscott@dundermifflin.com', title: 'Regional Manager', role: 'champion', engagement: 'high' },
      { id: 'c2', name: 'Jan Levinson', email: 'jlevinson@dundermifflin.com', title: 'VP Sales', role: 'economic_buyer', engagement: 'medium' },
    ],
    meddic: {
      metrics: { score: 75, confidence: 80, evidence: ['ROI calculated at 280% over 2 years', 'Paper cost reduction documented'], gaps: ['Final approval metrics pending'] },
      economicBuyer: { score: 60, confidence: 70, identified: true, name: 'Jan Levinson', title: 'VP Sales', evidence: ['Met in discovery call'], gaps: ['Budget authority confirmation needed'] },
      decisionCriteria: { score: 70, confidence: 75, criteria: ['Cost savings', 'Integration with existing systems', 'User adoption'], evidence: ['Requirements documented'], gaps: ['Security review pending'] },
      decisionProcess: { score: 55, confidence: 65, stages: ['Discovery', 'Demo', 'Proposal', 'Legal', 'Signature'], currentStage: 'Proposal', evidence: ['Timeline shared'], gaps: ['Final approver unknown'] },
      identifyPain: { score: 85, confidence: 90, pains: ['High paper costs', 'Inefficient ordering process', 'No visibility into usage'], evidence: ['Pain confirmed in multiple calls'], gaps: [] },
      champion: { score: 70, confidence: 75, identified: true, name: 'Michael Scott', title: 'Regional Manager', evidence: ['Actively advocating internally'], gaps: ['Limited C-suite access'] },
    },
    overallScore: 65,
    riskLevel: 'medium',
    riskFactors: ['Decision process not fully mapped', 'Economic buyer engagement moderate'],
    createdAt: '2024-10-15',
    updatedAt: '2025-12-01',
  },
  {
    id: '2',
    name: 'Skybridge Solutions',
    company: 'Skybridge Solutions Inc',
    stage: 'negotiation',
    amount: 350000,
    probability: 80,
    aiProbability: 85,
    forecastCategory: 'pipeline',
    closeDate: '2026-02-10',
    nextStep: 'Next meeting: Technical Q&A session booked',
    nextStepDate: '2025-12-27',
    owner: 'James Wilson',
    contacts: [
      { id: 'c3', name: 'Amanda Foster', email: 'afoster@skybridge.com', title: 'CTO', role: 'economic_buyer', engagement: 'high' },
      { id: 'c4', name: 'Brian Chen', email: 'bchen@skybridge.com', title: 'Director of Engineering', role: 'champion', engagement: 'high' },
    ],
    meddic: {
      metrics: { score: 90, confidence: 92, evidence: ['Detailed TCO analysis complete', '3-year ROI of 420%'], gaps: [] },
      economicBuyer: { score: 95, confidence: 95, identified: true, name: 'Amanda Foster', title: 'CTO', evidence: ['Direct budget approval confirmed'], gaps: [] },
      decisionCriteria: { score: 88, confidence: 90, criteria: ['API performance', 'Security compliance', 'Scalability'], evidence: ['All criteria validated in POC'], gaps: ['Minor integration concern'] },
      decisionProcess: { score: 85, confidence: 88, stages: ['POC', 'Security review', 'Negotiation', 'Legal'], currentStage: 'Negotiation', evidence: ['Process fully mapped'], gaps: [] },
      identifyPain: { score: 92, confidence: 95, pains: ['Legacy system limitations', 'Scaling issues', 'High maintenance costs'], evidence: ['Comprehensive pain documentation'], gaps: [] },
      champion: { score: 88, confidence: 90, identified: true, name: 'Brian Chen', title: 'Director of Engineering', evidence: ['Strong advocate', 'Regular communication'], gaps: [] },
    },
    overallScore: 85,
    riskLevel: 'low',
    riskFactors: ['Contract terms negotiation ongoing'],
    createdAt: '2024-09-01',
    updatedAt: '2025-12-15',
  },
  {
    id: '3',
    name: 'HydroFlow',
    company: 'HydroFlow Systems',
    stage: 'negotiation',
    amount: 250000,
    probability: 85,
    aiProbability: 87,
    forecastCategory: 'best_case',
    closeDate: '2026-02-25',
    nextStep: 'Next meeting: Legal alignment call set',
    nextStepDate: '2025-12-28',
    owner: 'Sarah Chen',
    contacts: [
      { id: 'c5', name: 'Robert Kim', email: 'rkim@hydroflow.com', title: 'CEO', role: 'economic_buyer', engagement: 'high' },
      { id: 'c6', name: 'Lisa Park', email: 'lpark@hydroflow.com', title: 'VP Operations', role: 'champion', engagement: 'high' },
    ],
    meddic: {
      metrics: { score: 92, confidence: 95, evidence: ['ROI model validated', 'Expected 35% efficiency gain'], gaps: [] },
      economicBuyer: { score: 95, confidence: 98, identified: true, name: 'Robert Kim', title: 'CEO', evidence: ['Direct engagement', 'Budget confirmed'], gaps: [] },
      decisionCriteria: { score: 88, confidence: 90, criteria: ['Operational efficiency', 'Real-time monitoring', 'Mobile access'], evidence: ['All criteria met'], gaps: [] },
      decisionProcess: { score: 82, confidence: 85, stages: ['Demo', 'POC', 'Negotiation', 'Legal', 'Close'], currentStage: 'Legal', evidence: ['Timeline confirmed'], gaps: ['Legal review duration uncertain'] },
      identifyPain: { score: 95, confidence: 98, pains: ['Manual monitoring processes', 'Delayed incident response', 'Data silos'], evidence: ['Pain well documented'], gaps: [] },
      champion: { score: 90, confidence: 92, identified: true, name: 'Lisa Park', title: 'VP Operations', evidence: ['Driving deal internally'], gaps: [] },
    },
    overallScore: 87,
    riskLevel: 'low',
    riskFactors: ['Legal review could extend timeline'],
    createdAt: '2024-08-20',
    updatedAt: '2025-12-18',
  },
  {
    id: '4',
    name: 'DataVista',
    company: 'DataVista Analytics',
    stage: 'demo',
    amount: 200000,
    probability: 60,
    aiProbability: 68,
    forecastCategory: 'best_case',
    closeDate: '2026-03-10',
    nextStep: 'Provide sandbox credentials & success criteria',
    nextStepDate: '2025-12-21',
    owner: 'James Wilson',
    contacts: [
      { id: 'c7', name: 'Emily Chen', email: 'echen@datavista.com', title: 'Head of Data', role: 'champion', engagement: 'high' },
      { id: 'c8', name: 'Mark Thompson', email: 'mthompson@datavista.com', title: 'CFO', role: 'economic_buyer', engagement: 'medium' },
    ],
    meddic: {
      metrics: { score: 72, confidence: 75, evidence: ['Target metrics identified', 'Baseline data collected'], gaps: ['ROI model pending validation'] },
      economicBuyer: { score: 55, confidence: 60, identified: true, name: 'Mark Thompson', title: 'CFO', evidence: ['Identified but limited engagement'], gaps: ['Direct meeting needed'] },
      decisionCriteria: { score: 78, confidence: 80, criteria: ['Analytics capabilities', 'Data integration', 'Self-service reporting'], evidence: ['Requirements documented'], gaps: ['Prioritization pending'] },
      decisionProcess: { score: 62, confidence: 68, stages: ['Discovery', 'Demo', 'POC', 'Business Case', 'Approval'], currentStage: 'Demo', evidence: ['High-level process known'], gaps: ['Detailed timeline needed'] },
      identifyPain: { score: 82, confidence: 85, pains: ['Slow reporting cycles', 'Data quality issues', 'Limited self-service'], evidence: ['Pain well articulated'], gaps: [] },
      champion: { score: 75, confidence: 78, identified: true, name: 'Emily Chen', title: 'Head of Data', evidence: ['Strong advocate'], gaps: ['Needs executive support'] },
    },
    overallScore: 68,
    riskLevel: 'medium',
    riskFactors: ['Economic buyer engagement low', 'POC timeline at risk'],
    createdAt: '2024-11-10',
    updatedAt: '2025-12-17',
  },
  {
    id: '5',
    name: 'Edge Networks',
    company: 'Edge Networks Corp',
    stage: 'closed_won',
    amount: 450000,
    probability: 100,
    aiProbability: 95,
    forecastCategory: 'won',
    closeDate: '2025-12-15',
    nextStep: 'Blocked: Awaiting countersigned MSA from legal',
    nextStepDate: '2025-12-29',
    owner: 'Sarah Chen',
    contacts: [
      { id: 'c9', name: 'David Martinez', email: 'dmartinez@edgenetworks.com', title: 'CRO', role: 'economic_buyer', engagement: 'high' },
      { id: 'c10', name: 'Rachel Wong', email: 'rwong@edgenetworks.com', title: 'VP Sales', role: 'champion', engagement: 'high' },
    ],
    meddic: {
      metrics: { score: 98, confidence: 99, evidence: ['All metrics validated', 'Business case approved'], gaps: [] },
      economicBuyer: { score: 100, confidence: 100, identified: true, name: 'David Martinez', title: 'CRO', evidence: ['Signed off on deal'], gaps: [] },
      decisionCriteria: { score: 98, confidence: 99, criteria: ['All criteria met'], evidence: ['POC successful'], gaps: [] },
      decisionProcess: { score: 95, confidence: 98, stages: ['Complete'], currentStage: 'Closed', evidence: ['Deal closed'], gaps: [] },
      identifyPain: { score: 98, confidence: 99, pains: ['All pains addressed'], evidence: ['Solution validated'], gaps: [] },
      champion: { score: 98, confidence: 99, identified: true, name: 'Rachel Wong', title: 'VP Sales', evidence: ['Deal champion'], gaps: [] },
    },
    overallScore: 95,
    riskLevel: 'low',
    riskFactors: [],
    createdAt: '2024-06-15',
    updatedAt: '2025-12-15',
  },
  {
    id: '6',
    name: 'BGH Consulting',
    company: 'BGH Consulting Group',
    stage: 'proposal',
    amount: 320000,
    probability: 65,
    aiProbability: 62,
    forecastCategory: 'pipeline',
    closeDate: '2026-01-26',
    nextStep: 'Send final pricing sheet after redline review',
    nextStepDate: '2025-12-21',
    owner: 'James Wilson',
    contacts: [
      { id: 'c11', name: 'Susan Miller', email: 'smiller@bgh.com', title: 'Managing Partner', role: 'economic_buyer', engagement: 'medium' },
      { id: 'c12', name: 'Tom Anderson', email: 'tanderson@bgh.com', title: 'Director', role: 'champion', engagement: 'high' },
    ],
    meddic: {
      metrics: { score: 78, confidence: 82, evidence: ['ROI model presented', 'Cost savings identified'], gaps: ['Final validation pending'] },
      economicBuyer: { score: 72, confidence: 75, identified: true, name: 'Susan Miller', title: 'Managing Partner', evidence: ['Engaged in discussions'], gaps: ['Final budget approval needed'] },
      decisionCriteria: { score: 80, confidence: 85, criteria: ['Consulting efficiency', 'Client management', 'Reporting'], evidence: ['Requirements aligned'], gaps: [] },
      decisionProcess: { score: 70, confidence: 75, stages: ['Discovery', 'Demo', 'Proposal', 'Partner Review', 'Close'], currentStage: 'Proposal', evidence: ['Process mapped'], gaps: ['Partner review timeline uncertain'] },
      identifyPain: { score: 85, confidence: 88, pains: ['Manual project tracking', 'Resource utilization visibility', 'Client reporting delays'], evidence: ['Pain documented'], gaps: [] },
      champion: { score: 82, confidence: 85, identified: true, name: 'Tom Anderson', title: 'Director', evidence: ['Active advocate'], gaps: [] },
    },
    overallScore: 84,
    riskLevel: 'low',
    riskFactors: ['Partner review could delay decision'],
    createdAt: '2024-10-01',
    updatedAt: '2025-12-18',
  },
  {
    id: '7',
    name: 'CityCare',
    company: 'CityCare Health Services',
    stage: 'qualification',
    amount: 280000,
    probability: 35,
    aiProbability: 32,
    forecastCategory: 'pipeline',
    closeDate: '2026-05-03',
    nextStep: 'Blocked: Prospect awaiting budget committee approval',
    nextStepDate: '2025-12-31',
    owner: 'Sarah Chen',
    contacts: [
      { id: 'c13', name: 'Karen White', email: 'kwhite@citycare.com', title: 'COO', role: 'influencer', engagement: 'medium' },
    ],
    meddic: {
      metrics: { score: 45, confidence: 50, evidence: ['Initial metrics discussed'], gaps: ['ROI not quantified', 'Baseline data missing'] },
      economicBuyer: { score: 30, confidence: 35, identified: false, evidence: [], gaps: ['Economic buyer not identified', 'Budget holder unknown'] },
      decisionCriteria: { score: 55, confidence: 60, criteria: ['Patient management', 'Compliance'], evidence: ['Basic requirements known'], gaps: ['Full criteria not established'] },
      decisionProcess: { score: 35, confidence: 40, stages: [], evidence: [], gaps: ['Process completely unknown', 'Committee approval required'] },
      identifyPain: { score: 60, confidence: 65, pains: ['Manual patient scheduling', 'Compliance tracking issues'], evidence: ['Pain expressed'], gaps: ['Impact not quantified'] },
      champion: { score: 40, confidence: 45, identified: false, evidence: ['Initial contact engaged'], gaps: ['No clear champion'] },
    },
    overallScore: 52,
    riskLevel: 'high',
    riskFactors: ['No economic buyer', 'Budget committee approval required', 'Early stage'],
    createdAt: '2025-11-20',
    updatedAt: '2025-12-16',
  },
  {
    id: '8',
    name: 'Lumon',
    company: 'Lumon Industries',
    stage: 'discovery',
    amount: 260000,
    probability: 40,
    aiProbability: 38,
    forecastCategory: 'pipeline',
    closeDate: '2026-05-23',
    nextStep: 'Next meeting: Intro discovery call booked',
    nextStepDate: '2025-12-23',
    owner: 'James Wilson',
    contacts: [
      { id: 'c14', name: 'Mark Scout', email: 'mscout@lumon.com', title: 'Department Head', role: 'champion', engagement: 'medium' },
    ],
    meddic: {
      metrics: { score: 40, confidence: 45, evidence: ['General goals mentioned'], gaps: ['No specific metrics', 'ROI not discussed'] },
      economicBuyer: { score: 25, confidence: 30, identified: false, evidence: [], gaps: ['Economic buyer unknown', 'Organizational structure unclear'] },
      decisionCriteria: { score: 45, confidence: 50, criteria: ['Workflow automation'], evidence: ['High-level needs discussed'], gaps: ['Detailed criteria pending'] },
      decisionProcess: { score: 30, confidence: 35, stages: [], evidence: [], gaps: ['Process unknown', 'Timeline not established'] },
      identifyPain: { score: 55, confidence: 60, pains: ['Manual data processing', 'Departmental silos'], evidence: ['Pain mentioned in intro call'], gaps: ['Depth of pain unclear'] },
      champion: { score: 50, confidence: 55, identified: true, name: 'Mark Scout', title: 'Department Head', evidence: ['Initial engagement positive'], gaps: ['Influence level unknown'] },
    },
    overallScore: 58,
    riskLevel: 'medium',
    riskFactors: ['Early discovery stage', 'Economic buyer not identified'],
    createdAt: '2025-12-01',
    updatedAt: '2025-12-18',
  },
  {
    id: '9',
    name: 'Stark Industries',
    company: 'Stark Industries',
    stage: 'qualification',
    amount: 300000,
    probability: 45,
    aiProbability: 42,
    forecastCategory: 'pipeline',
    closeDate: '2026-04-28',
    nextStep: 'Blocked: Awaiting intro to economic buyer',
    nextStepDate: '2025-12-29',
    owner: 'Sarah Chen',
    contacts: [
      { id: 'c15', name: 'Pepper Potts', email: 'ppotts@stark.com', title: 'CEO', role: 'economic_buyer', engagement: 'low' },
      { id: 'c16', name: 'Happy Hogan', email: 'hhogan@stark.com', title: 'Head of Security', role: 'influencer', engagement: 'medium' },
    ],
    meddic: {
      metrics: { score: 50, confidence: 55, evidence: ['Security metrics discussed'], gaps: ['ROI not established', 'Baseline missing'] },
      economicBuyer: { score: 35, confidence: 40, identified: true, name: 'Pepper Potts', title: 'CEO', evidence: ['Identified via org chart'], gaps: ['No direct engagement yet'] },
      decisionCriteria: { score: 60, confidence: 65, criteria: ['Security automation', 'Threat detection', 'Compliance'], evidence: ['Requirements discussed'], gaps: ['Prioritization unclear'] },
      decisionProcess: { score: 40, confidence: 45, stages: ['Qualification', 'Demo', 'Security Review', 'Approval'], currentStage: 'Qualification', evidence: ['High-level process known'], gaps: ['Detailed timeline missing'] },
      identifyPain: { score: 70, confidence: 75, pains: ['Manual security monitoring', 'Slow threat response', 'Compliance gaps'], evidence: ['Pain well articulated'], gaps: [] },
      champion: { score: 45, confidence: 50, identified: false, evidence: ['No clear champion yet'], gaps: ['Need internal advocate'] },
    },
    overallScore: 54,
    riskLevel: 'high',
    riskFactors: ['No champion identified', 'Economic buyer not engaged', 'Early qualification stage'],
    createdAt: '2025-11-15',
    updatedAt: '2025-12-17',
  },
];

export const useDealsStore = create<DealsState>()(
  persist(
    (set, get) => ({
      deals: generateSampleDeals(),
      selectedDealId: null,

      addDeal: (dealData) => {
        const newDeal: Deal = {
          ...dealData,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ deals: [...state.deals, newDeal] }));
      },

      updateDeal: (id, updates) => {
        set((state) => ({
          deals: state.deals.map((deal) =>
            deal.id === id
              ? { ...deal, ...updates, updatedAt: new Date().toISOString() }
              : deal
          ),
        }));
      },

      deleteDeal: (id) => {
        set((state) => ({
          deals: state.deals.filter((deal) => deal.id !== id),
        }));
      },

      setSelectedDeal: (id) => {
        set({ selectedDealId: id });
      },

      updateMEDDIC: (dealId, meddic) => {
        const overallScore = Math.round(
          (meddic.metrics.score +
            meddic.economicBuyer.score +
            meddic.decisionCriteria.score +
            meddic.decisionProcess.score +
            meddic.identifyPain.score +
            meddic.champion.score) /
            6
        );

        const riskLevel = overallScore >= 75 ? 'low' : overallScore >= 50 ? 'medium' : 'high';

        set((state) => ({
          deals: state.deals.map((deal) =>
            deal.id === dealId
              ? { ...deal, meddic, overallScore, riskLevel, updatedAt: new Date().toISOString() }
              : deal
          ),
        }));
      },

      getDealById: (id) => {
        return get().deals.find((deal) => deal.id === id);
      },

      getDealsByStage: (stage) => {
        return get().deals.filter((deal) => deal.stage === stage);
      },

      getHighRiskDeals: () => {
        return get().deals.filter((deal) => deal.riskLevel === 'high');
      },
    }),
    {
      name: 'oliv-deals-storage',
    }
  )
);
