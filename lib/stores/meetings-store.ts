import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Meeting, AIInsight } from '@/lib/types';

interface MeetingsState {
  meetings: Meeting[];
  selectedMeetingId: string | null;

  // Actions
  addMeeting: (meeting: Omit<Meeting, 'id'>) => string;
  updateMeeting: (id: string, updates: Partial<Meeting>) => void;
  deleteMeeting: (id: string) => void;
  setSelectedMeeting: (id: string | null) => void;
  getMeetingById: (id: string) => Meeting | undefined;
  getMeetingsByDeal: (dealId: string) => Meeting[];
  addTranscript: (meetingId: string, transcript: string) => void;
  addAIInsights: (meetingId: string, insights: AIInsight[]) => void;
}

const generateSampleMeetings = (): Meeting[] => [
  {
    id: 'm1',
    dealId: '1',
    title: 'TechCorp Discovery Call',
    date: '2025-01-08',
    duration: 45,
    attendees: ['Sarah Chen', 'Jennifer Lee', 'Michael Torres'],
    type: 'discovery',
    transcript: `Sarah: Thanks for joining today. I'd love to understand more about your current challenges with your CRM.

Jennifer: Absolutely. Our reps are spending about 2-3 hours daily just on data entry. It's killing productivity.

Michael: The bigger issue for me is forecasting. I have no visibility into what's actually happening with deals until it's too late.

Sarah: That's a significant pain point. What does your current process look like?

Jennifer: It's mostly manual. Reps update Salesforce when they remember to, which isn't often. Then I have to chase them down every week.

Michael: And when they do update, the data is often stale or inaccurate. I'm making decisions based on gut feel more than data.

Sarah: What would success look like if you could solve this?

Michael: I want real-time visibility. I want to know deal health without having to ask. If we could save even half that data entry time and get accurate forecasts, the ROI would be massive.

Jennifer: We calculated it actually - we're losing about $180k per year in productivity costs alone.`,
    summary: 'Discovery call revealed significant pain around manual data entry (2-3 hrs/day per rep) and inaccurate forecasting. VP of Sales (Michael) expressed strong need for real-time visibility. Champion (Jennifer) has quantified ROI at $180k/year in productivity costs.',
    nextSteps: ['Send ROI calculator', 'Schedule technical demo', 'Request org chart'],
    aiInsights: [
      { type: 'positive', category: 'meddic', content: 'Strong pain identification - quantified at 2-3 hrs/day and $180k/year', confidence: 95, source: 'transcript' },
      { type: 'positive', category: 'meddic', content: 'Economic buyer (VP of Sales) actively engaged in discussion', confidence: 85, source: 'transcript' },
      { type: 'action', category: 'next_step', content: 'Confirm budget authority with Michael Torres directly', confidence: 80, source: 'analysis' },
    ],
  },
  {
    id: 'm2',
    dealId: '1',
    title: 'TechCorp Technical Demo',
    date: '2025-01-10',
    duration: 60,
    attendees: ['Sarah Chen', 'Jennifer Lee', 'Technical Team'],
    type: 'demo',
    summary: 'Technical demo went well. Team impressed with Salesforce integration and mobile capabilities. Security review required before moving forward.',
    nextSteps: ['Complete security questionnaire', 'Schedule follow-up with security team'],
    aiInsights: [
      { type: 'positive', category: 'opportunity', content: 'Technical validation successful - strong interest in mobile features', confidence: 90, source: 'transcript' },
      { type: 'neutral', category: 'meddic', content: 'Security review added as new decision stage', confidence: 85, source: 'analysis' },
    ],
  },
  {
    id: 'm3',
    dealId: '3',
    title: 'GrowthForce Contract Review',
    date: '2025-01-12',
    duration: 30,
    attendees: ['Sarah Chen', 'Robert Kim', 'Lisa Park', 'Legal'],
    type: 'negotiation',
    summary: 'Final contract review with CRO and legal. Minor redlines on liability clauses. Expected signature within 2 weeks pending legal approval.',
    nextSteps: ['Address liability clause concerns', 'Prepare implementation timeline'],
    aiInsights: [
      { type: 'positive', category: 'opportunity', content: 'Deal very close to closing - only minor legal items remaining', confidence: 95, source: 'transcript' },
      { type: 'action', category: 'risk', content: 'Track legal review timeline closely', confidence: 80, source: 'analysis' },
    ],
  },
  {
    id: 'm4',
    dealId: '5',
    title: 'ServiceFirst Product Demo',
    date: '2025-01-09',
    duration: 75,
    attendees: ['Sarah Chen', 'David Martinez', 'CS Team'],
    type: 'demo',
    transcript: `Sarah: Let me show you how our health scoring works in practice.

David: This is exactly what we need. Our team is constantly firefighting because we don't know which accounts are at risk until they're already churning.

Sarah: What's your current churn rate?

David: About 12% annually. We've been trying to get it down but without early warning signals, we're always reactive.

Sarah: With our predictive health scores, customers typically see a 40-50% reduction in churn within the first year.

David: That would be huge for us. I need to get Rachel involved - she's our CFO and will need to approve the budget.

Sarah: Have you had any conversations with her about this initiative?

David: Not yet specifically about your solution, but she knows we need to address churn. I'll set up an introduction.`,
    summary: 'Demo showcased health scoring capabilities. Champion (David) very engaged. Key concern: CFO (Rachel) not yet involved in evaluation. Current churn at 12%, target reduction of 40-50% discussed.',
    nextSteps: ['Request CFO introduction', 'Send case studies on churn reduction', 'Prepare business case template'],
    aiInsights: [
      { type: 'positive', category: 'meddic', content: 'Champion actively engaged and willing to introduce economic buyer', confidence: 85, source: 'transcript' },
      { type: 'negative', category: 'risk', content: 'CFO has not been involved in evaluation yet - risk to deal progression', confidence: 90, source: 'analysis' },
      { type: 'action', category: 'next_step', content: 'Prioritize CFO introduction before investing more time', confidence: 85, source: 'analysis' },
    ],
  },
  {
    id: 'm5',
    dealId: '2',
    title: 'DataDriven Initial Call',
    date: '2025-01-06',
    duration: 30,
    attendees: ['James Wilson', 'Amanda Foster'],
    type: 'discovery',
    summary: 'Initial discovery with Head of Analytics. Current BI tool too slow for their needs. Early stage - need to understand decision process and identify economic buyer.',
    nextSteps: ['Schedule technical deep-dive', 'Identify decision maker'],
    aiInsights: [
      { type: 'neutral', category: 'meddic', content: 'Very early stage - minimal MEDDIC information gathered', confidence: 70, source: 'analysis' },
      { type: 'action', category: 'next_step', content: 'Focus next call on understanding decision process and budget holder', confidence: 85, source: 'analysis' },
    ],
  },
];

export const useMeetingsStore = create<MeetingsState>()(
  persist(
    (set, get) => ({
      meetings: generateSampleMeetings(),
      selectedMeetingId: null,

      addMeeting: (meetingData) => {
        const id = crypto.randomUUID();
        const newMeeting: Meeting = {
          ...meetingData,
          id,
        };
        set((state) => ({ meetings: [...state.meetings, newMeeting] }));
        return id;
      },

      updateMeeting: (id, updates) => {
        set((state) => ({
          meetings: state.meetings.map((meeting) =>
            meeting.id === id ? { ...meeting, ...updates } : meeting
          ),
        }));
      },

      deleteMeeting: (id) => {
        set((state) => ({
          meetings: state.meetings.filter((meeting) => meeting.id !== id),
        }));
      },

      setSelectedMeeting: (id) => {
        set({ selectedMeetingId: id });
      },

      getMeetingById: (id) => {
        return get().meetings.find((meeting) => meeting.id === id);
      },

      getMeetingsByDeal: (dealId) => {
        return get().meetings.filter((meeting) => meeting.dealId === dealId);
      },

      addTranscript: (meetingId, transcript) => {
        set((state) => ({
          meetings: state.meetings.map((meeting) =>
            meeting.id === meetingId ? { ...meeting, transcript } : meeting
          ),
        }));
      },

      addAIInsights: (meetingId, insights) => {
        set((state) => ({
          meetings: state.meetings.map((meeting) =>
            meeting.id === meetingId
              ? { ...meeting, aiInsights: [...(meeting.aiInsights || []), ...insights] }
              : meeting
          ),
        }));
      },
    }),
    {
      name: 'oliv-meetings-storage',
    }
  )
);
