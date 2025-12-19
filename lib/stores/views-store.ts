import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ViewConfig } from '@/lib/types';

interface ViewsState {
  views: ViewConfig[];
  activeViewId: string | null;

  // Actions
  addView: (view: Omit<ViewConfig, 'id'>) => void;
  updateView: (id: string, updates: Partial<ViewConfig>) => void;
  deleteView: (id: string) => void;
  setActiveView: (id: string | null) => void;
  reorderViews: (viewIds: string[]) => void;
  togglePinned: (id: string) => void;
  getViewsByType: (type: ViewConfig['type']) => ViewConfig[];
}

const defaultViews: ViewConfig[] = [
  // Deals views - matching Oliv's interface
  {
    id: 'v1',
    name: 'Team deals',
    type: 'deals',
    filters: {},
    columns: ['name', 'stage', 'amount', 'forecastCategory', 'closeDate', 'nextStep', 'qualification'],
    sortBy: 'closeDate',
    sortOrder: 'asc',
    pinned: true,
    order: 0,
  },
  {
    id: 'v2',
    name: 'Deals by Stage',
    type: 'deals',
    filters: {},
    columns: ['name', 'stage', 'amount', 'forecastCategory', 'closeDate', 'nextStep', 'qualification'],
    sortBy: 'stage',
    sortOrder: 'asc',
    pinned: true,
    order: 1,
  },
  {
    id: 'v3',
    name: 'Deals by Rep',
    type: 'deals',
    filters: {},
    columns: ['name', 'owner', 'stage', 'amount', 'closeDate', 'nextStep', 'qualification'],
    sortBy: 'owner',
    sortOrder: 'asc',
    pinned: true,
    order: 2,
  },
  {
    id: 'v4',
    name: 'High Risk',
    type: 'deals',
    filters: { riskLevel: 'high' },
    columns: ['name', 'stage', 'amount', 'forecastCategory', 'closeDate', 'qualification'],
    sortBy: 'overallScore',
    sortOrder: 'asc',
    pinned: false,
    order: 3,
  },
  {
    id: 'v5',
    name: 'Closing This Month',
    type: 'deals',
    filters: { closeDate: 'this_month' },
    columns: ['name', 'stage', 'amount', 'forecastCategory', 'closeDate', 'nextStep'],
    sortBy: 'closeDate',
    sortOrder: 'asc',
    pinned: false,
    order: 4,
  },
  // Meetings views
  {
    id: 'v6',
    name: 'My meetings',
    type: 'meetings',
    filters: { owner: 'current_user' },
    columns: ['title', 'duration', 'attendees', 'nextStep', 'summary'],
    sortBy: 'date',
    sortOrder: 'desc',
    pinned: true,
    order: 0,
  },
  {
    id: 'v7',
    name: 'Team meetings',
    type: 'meetings',
    filters: {},
    columns: ['title', 'duration', 'attendees', 'nextStep', 'summary'],
    sortBy: 'date',
    sortOrder: 'desc',
    pinned: true,
    order: 1,
  },
  // Companies views
  {
    id: 'v8',
    name: 'Prospects',
    type: 'companies',
    filters: { status: 'prospect' },
    columns: ['name', 'icpFit', 'hypothesisStrength', 'engagement'],
    sortBy: 'name',
    sortOrder: 'asc',
    pinned: true,
    order: 0,
  },
  {
    id: 'v9',
    name: 'Customers',
    type: 'companies',
    filters: { status: 'customer' },
    columns: ['name', 'icpFit', 'hypothesisStrength', 'engagement'],
    sortBy: 'name',
    sortOrder: 'asc',
    pinned: true,
    order: 1,
  },
];

export const useViewsStore = create<ViewsState>()(
  persist(
    (set, get) => ({
      views: defaultViews,
      activeViewId: 'v1',

      addView: (viewData) => {
        const newView: ViewConfig = {
          ...viewData,
          id: crypto.randomUUID(),
        };
        set((state) => ({ views: [...state.views, newView] }));
      },

      updateView: (id, updates) => {
        set((state) => ({
          views: state.views.map((view) =>
            view.id === id ? { ...view, ...updates } : view
          ),
        }));
      },

      deleteView: (id) => {
        set((state) => ({
          views: state.views.filter((view) => view.id !== id),
        }));
      },

      setActiveView: (id) => {
        set({ activeViewId: id });
      },

      reorderViews: (viewIds) => {
        set((state) => ({
          views: state.views.map((view) => ({
            ...view,
            order: viewIds.indexOf(view.id),
          })),
        }));
      },

      togglePinned: (id) => {
        set((state) => ({
          views: state.views.map((view) =>
            view.id === id ? { ...view, pinned: !view.pinned } : view
          ),
        }));
      },

      getViewsByType: (type) => {
        return get()
          .views.filter((view) => view.type === type)
          .sort((a, b) => a.order - b.order);
      },
    }),
    {
      name: 'oliv-views-storage',
    }
  )
);
