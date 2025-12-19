import { create } from 'zustand';
import type { AnalystMessage, ReasoningStep, QuickQuestion } from '@/lib/types';

interface AnalystState {
  messages: AnalystMessage[];
  isProcessing: boolean;
  currentReasoning: ReasoningStep[];

  // Actions
  addMessage: (message: Omit<AnalystMessage, 'id' | 'timestamp'>) => void;
  setProcessing: (isProcessing: boolean) => void;
  setReasoning: (steps: ReasoningStep[]) => void;
  updateReasoningStep: (index: number, status: ReasoningStep['status']) => void;
  clearMessages: () => void;
}

export const quickQuestions: QuickQuestion[] = [
  {
    id: 'q1',
    text: 'Which deals are at risk of slipping this quarter?',
    category: 'deals',
  },
  {
    id: 'q2',
    text: 'What are the common gaps in our MEDDIC qualification?',
    category: 'deals',
  },
  {
    id: 'q3',
    text: 'Which deals have the largest forecast gap vs AI prediction?',
    category: 'forecast',
  },
  {
    id: 'q4',
    text: 'What coaching opportunities exist based on recent meetings?',
    category: 'coaching',
  },
  {
    id: 'q5',
    text: 'Summarize pipeline health by stage',
    category: 'pipeline',
  },
  {
    id: 'q6',
    text: 'Which deals are missing an identified economic buyer?',
    category: 'deals',
  },
];

export const useAnalystStore = create<AnalystState>((set) => ({
  messages: [],
  isProcessing: false,
  currentReasoning: [],

  addMessage: (messageData) => {
    const message: AnalystMessage = {
      ...messageData,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      messages: [...state.messages, message],
    }));
  },

  setProcessing: (isProcessing) => {
    set({ isProcessing });
  },

  setReasoning: (steps) => {
    set({ currentReasoning: steps });
  },

  updateReasoningStep: (index, status) => {
    set((state) => ({
      currentReasoning: state.currentReasoning.map((step, i) =>
        i === index ? { ...step, status } : step
      ),
    }));
  },

  clearMessages: () => {
    set({ messages: [], currentReasoning: [] });
  },
}));
