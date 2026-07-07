import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Lead, LeadInput, LeadStage } from '../types/lead';
import { dummyLeads } from '../data/dummyLeads';

interface LeadContextType {
  leads: Lead[];
  loading: boolean;
  error: string | null;
  addLead: (lead: LeadInput) => Promise<void>;
  updateLead: (id: string, lead: Partial<LeadInput>) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  getLeadById: (id: string) => Lead | undefined;
  refreshLeads: () => Promise<void>;
  filterLeads: (filters: FilterOptions) => Lead[];
  getStageStats: () => StageStats;
}

interface FilterOptions {
  stage?: LeadStage;
  owner?: string;
  city?: string;
  search?: string;
}

type StageStats = Record<LeadStage, number>;

const STORAGE_KEY = 'lead-tracker-leads';

const getStoredLeads = (): Lead[] => {
  if (typeof window === 'undefined') return dummyLeads;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(dummyLeads));
      return dummyLeads;
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : dummyLeads;
  } catch {
    return dummyLeads;
  }
};

const persistLeads = (leads: Lead[]) => {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage write failures
  }
};

const createLeadId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const formatUpdatedDate = () => {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).replace(/ /g, ' ');
};

const LeadContext = createContext<LeadContextType | undefined>(undefined);

export function LeadProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(() => getStoredLeads());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);
      const storedLeads = getStoredLeads();
      setLeads(storedLeads);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  const addLead = async (leadData: LeadInput) => {
    const today = formatUpdatedDate();
    const newLead: Lead = {
      id: createLeadId(),
      created_at: new Date().toISOString(),
      updated: today,
      notes: leadData.notes || '',
      followup: leadData.followup || '',
      lead_source: leadData.lead_source || 'Website',
      deal_value: leadData.deal_value || '',
      priority: leadData.priority || 'Medium',
      ...leadData,
    };

    setLeads(prev => {
      const nextLeads = [newLead, ...prev];
      persistLeads(nextLeads);
      return nextLeads;
    });
    setError(null);
  };

  const updateLead = async (id: string, leadData: Partial<LeadInput>) => {
    const today = formatUpdatedDate();

    setLeads(prev => {
      const nextLeads = prev.map(lead => {
        if (lead.id !== id) return lead;

        return {
          ...lead,
          ...leadData,
          updated: today,
          notes: leadData.notes ?? lead.notes,
          followup: leadData.followup ?? lead.followup,
        };
      });

      persistLeads(nextLeads);
      return nextLeads;
    });
    setError(null);
  };

  const deleteLead = async (id: string) => {
    setLeads(prev => {
      const nextLeads = prev.filter(lead => lead.id !== id);
      persistLeads(nextLeads);
      return nextLeads;
    });
    setError(null);
  };

  const getLeadById = (id: string) => leads.find(lead => lead.id === id);

  const filterLeads = (filters: FilterOptions) => {
    return leads.filter(lead => {
      if (filters.stage && lead.stage !== filters.stage) return false;
      if (filters.owner && lead.owner !== filters.owner) return false;
      if (filters.city && lead.city !== filters.city) return false;
      if (filters.search) {
        const search = filters.search.toLowerCase();
        const matchesSearch =
          lead.lead_name.toLowerCase().includes(search) ||
          lead.business.toLowerCase().includes(search) ||
          lead.service.toLowerCase().includes(search);
        if (!matchesSearch) return false;
      }
      return true;
    });
  };

  const getStageStats = (): StageStats => {
    const stages: LeadStage[] = ['New', 'Contacted', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'];
    return stages.reduce((acc, stage) => {
      acc[stage] = leads.filter(lead => lead.stage === stage).length;
      return acc;
    }, {} as StageStats);
  };

  return (
    <LeadContext.Provider value={{
      leads,
      loading,
      error,
      addLead,
      updateLead,
      deleteLead,
      getLeadById,
      refreshLeads: fetchLeads,
      filterLeads,
      getStageStats,
    }}>
      {children}
    </LeadContext.Provider>
  );
}

export function useLeads() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
}
