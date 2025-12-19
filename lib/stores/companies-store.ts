import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CompanyStatus = 'prospect' | 'customer' | 'churned' | 'partner';
export type ICPFit = 'strong' | 'moderate' | 'weak';
export type HypothesisStrength = 'validated' | 'testing' | 'unvalidated';
export type EngagementLevel = 'high' | 'medium' | 'low' | 'none';

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: string;
  status: CompanyStatus;
  icpFit: ICPFit;
  hypothesisStrength: HypothesisStrength;
  engagement: EngagementLevel;
  website?: string;
  lastContact?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface CompaniesState {
  companies: Company[];
  selectedCompanyId: string | null;
  addCompany: (company: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCompany: (id: string, updates: Partial<Company>) => void;
  deleteCompany: (id: string) => void;
  setSelectedCompany: (id: string | null) => void;
  getCompanyById: (id: string) => Company | undefined;
  getCompaniesByStatus: (status: CompanyStatus) => Company[];
}

const sampleCompanies: Company[] = [
  {
    id: 'comp1',
    name: 'Dunder Mifflin Inc',
    industry: 'Paper & Office Supplies',
    size: '500-1000',
    status: 'prospect',
    icpFit: 'strong',
    hypothesisStrength: 'validated',
    engagement: 'high',
    website: 'dundermifflin.com',
    lastContact: '2025-12-15',
    createdAt: '2024-10-01',
    updatedAt: '2025-12-15',
  },
  {
    id: 'comp2',
    name: 'Skybridge Solutions Inc',
    industry: 'Technology',
    size: '1000-5000',
    status: 'prospect',
    icpFit: 'strong',
    hypothesisStrength: 'validated',
    engagement: 'high',
    website: 'skybridge.com',
    lastContact: '2025-12-18',
    createdAt: '2024-09-01',
    updatedAt: '2025-12-18',
  },
  {
    id: 'comp3',
    name: 'HydroFlow Systems',
    industry: 'Manufacturing',
    size: '200-500',
    status: 'prospect',
    icpFit: 'strong',
    hypothesisStrength: 'testing',
    engagement: 'high',
    website: 'hydroflow.com',
    lastContact: '2025-12-17',
    createdAt: '2024-08-20',
    updatedAt: '2025-12-17',
  },
  {
    id: 'comp4',
    name: 'Edge Networks Corp',
    industry: 'Telecommunications',
    size: '5000+',
    status: 'customer',
    icpFit: 'strong',
    hypothesisStrength: 'validated',
    engagement: 'high',
    website: 'edgenetworks.com',
    lastContact: '2025-12-15',
    createdAt: '2024-06-15',
    updatedAt: '2025-12-15',
  },
  {
    id: 'comp5',
    name: 'DataVista Analytics',
    industry: 'Data & Analytics',
    size: '100-200',
    status: 'prospect',
    icpFit: 'moderate',
    hypothesisStrength: 'testing',
    engagement: 'medium',
    website: 'datavista.com',
    lastContact: '2025-12-16',
    createdAt: '2024-11-10',
    updatedAt: '2025-12-16',
  },
  {
    id: 'comp6',
    name: 'BGH Consulting Group',
    industry: 'Consulting',
    size: '50-100',
    status: 'prospect',
    icpFit: 'moderate',
    hypothesisStrength: 'validated',
    engagement: 'high',
    website: 'bgh.com',
    lastContact: '2025-12-18',
    createdAt: '2024-10-01',
    updatedAt: '2025-12-18',
  },
  {
    id: 'comp7',
    name: 'CityCare Health Services',
    industry: 'Healthcare',
    size: '1000-5000',
    status: 'prospect',
    icpFit: 'weak',
    hypothesisStrength: 'unvalidated',
    engagement: 'low',
    website: 'citycare.com',
    lastContact: '2025-12-10',
    createdAt: '2025-11-20',
    updatedAt: '2025-12-10',
  },
  {
    id: 'comp8',
    name: 'Lumon Industries',
    industry: 'Technology',
    size: '5000+',
    status: 'prospect',
    icpFit: 'moderate',
    hypothesisStrength: 'unvalidated',
    engagement: 'medium',
    website: 'lumon.com',
    lastContact: '2025-12-18',
    createdAt: '2025-12-01',
    updatedAt: '2025-12-18',
  },
  {
    id: 'comp9',
    name: 'Stark Industries',
    industry: 'Defense & Technology',
    size: '5000+',
    status: 'prospect',
    icpFit: 'strong',
    hypothesisStrength: 'testing',
    engagement: 'low',
    website: 'stark.com',
    lastContact: '2025-12-12',
    createdAt: '2025-11-15',
    updatedAt: '2025-12-12',
  },
  {
    id: 'comp10',
    name: 'Acme Corporation',
    industry: 'Manufacturing',
    size: '500-1000',
    status: 'customer',
    icpFit: 'strong',
    hypothesisStrength: 'validated',
    engagement: 'high',
    website: 'acme.com',
    lastContact: '2025-12-14',
    createdAt: '2024-03-10',
    updatedAt: '2025-12-14',
  },
];

export const useCompaniesStore = create<CompaniesState>()(
  persist(
    (set, get) => ({
      companies: sampleCompanies,
      selectedCompanyId: null,

      addCompany: (companyData) => {
        const newCompany: Company = {
          ...companyData,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ companies: [...state.companies, newCompany] }));
      },

      updateCompany: (id, updates) => {
        set((state) => ({
          companies: state.companies.map((company) =>
            company.id === id
              ? { ...company, ...updates, updatedAt: new Date().toISOString() }
              : company
          ),
        }));
      },

      deleteCompany: (id) => {
        set((state) => ({
          companies: state.companies.filter((company) => company.id !== id),
        }));
      },

      setSelectedCompany: (id) => {
        set({ selectedCompanyId: id });
      },

      getCompanyById: (id) => {
        return get().companies.find((company) => company.id === id);
      },

      getCompaniesByStatus: (status) => {
        return get().companies.filter((company) => company.status === status);
      },
    }),
    {
      name: 'oliv-companies-storage',
    }
  )
);
