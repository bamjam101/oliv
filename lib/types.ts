// MEDDIC Framework Types
export interface MEDDICScore {
  metrics: {
    score: number; // 0-100
    confidence: number;
    evidence: string[];
    gaps: string[];
  };
  economicBuyer: {
    score: number;
    confidence: number;
    identified: boolean;
    name?: string;
    title?: string;
    evidence: string[];
    gaps: string[];
  };
  decisionCriteria: {
    score: number;
    confidence: number;
    criteria: string[];
    evidence: string[];
    gaps: string[];
  };
  decisionProcess: {
    score: number;
    confidence: number;
    stages: string[];
    currentStage?: string;
    evidence: string[];
    gaps: string[];
  };
  identifyPain: {
    score: number;
    confidence: number;
    pains: string[];
    evidence: string[];
    gaps: string[];
  };
  champion: {
    score: number;
    confidence: number;
    identified: boolean;
    name?: string;
    title?: string;
    evidence: string[];
    gaps: string[];
  };
}

export type ForecastCategory = 'pipeline' | 'best_case' | 'commit' | 'won' | 'lost';

export interface Deal {
  id: string;
  name: string;
  company: string;
  stage: DealStage;
  amount: number;
  probability: number;
  aiProbability?: number; // AI-calculated probability
  forecastCategory: ForecastCategory;
  closeDate: string;
  nextStep?: string;
  nextStepDate?: string;
  owner: string;
  contacts: Contact[];
  meddic?: MEDDICScore;
  overallScore?: number;
  riskLevel: 'low' | 'medium' | 'high';
  riskFactors: string[];
  createdAt: string;
  updatedAt: string;
}

export type DealStage =
  | 'prospecting'
  | 'qualification'
  | 'discovery'
  | 'demo'
  | 'proposal'
  | 'negotiation'
  | 'closed_won'
  | 'closed_lost';

export interface Contact {
  id: string;
  name: string;
  email: string;
  title: string;
  role: 'champion' | 'economic_buyer' | 'influencer' | 'blocker' | 'user';
  engagement: 'high' | 'medium' | 'low';
}

export interface Meeting {
  id: string;
  dealId?: string;
  title: string;
  date: string;
  duration: number; // in minutes
  attendees: string[];
  type: 'discovery' | 'demo' | 'negotiation' | 'follow_up' | 'other';
  transcript?: string;
  summary?: string;
  nextSteps?: string[];
  aiInsights?: AIInsight[];
  meddic_updates?: Partial<MEDDICScore>;
}

export interface AIInsight {
  type: 'positive' | 'negative' | 'neutral' | 'action';
  category: 'meddic' | 'risk' | 'opportunity' | 'next_step';
  content: string;
  confidence: number;
  source?: string;
}

export interface AnalystMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  reasoning?: ReasoningStep[];
  timestamp: string;
}

export interface ReasoningStep {
  step: number;
  title: string;
  content: string;
  status: 'pending' | 'processing' | 'complete';
}

// View configuration for tables
export interface ViewConfig {
  id: string;
  name: string;
  type: 'deals' | 'meetings' | 'companies';
  filters: Record<string, unknown>;
  columns: string[];
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  pinned: boolean;
  order: number;
}

// Quick question for Analyst
export interface QuickQuestion {
  id: string;
  text: string;
  category: 'deals' | 'pipeline' | 'forecast' | 'coaching';
}
