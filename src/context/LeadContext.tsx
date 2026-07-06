import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { Lead, LeadInput, LeadStage } from '../types/lead';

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

interface StageStats {
  [key in LeadStage]: number;
}

const LeadContext = createContext<LeadContextType | undefined>(undefined);

export function LeadProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setLeads(data || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const addLead = async (leadData: LeadInput) => {
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).replace(/ /g, ' ');

    const { error: insertError } = await supabase
      .from('leads')
      .insert([{ ...leadData, updated: today }]);

    if (insertError) throw insertError;
    await fetchLeads();
  };

  const updateLead = async (id: string, leadData: Partial<LeadInput>) => {
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).replace(/ /g, ' ');

    const { error: updateError } = await supabase
      .from('leads')
      .update({ ...leadData, updated: today })
      .eq('id', id);

    if (updateError) throw updateError;
    await fetchLeads();
  };

  const deleteLead = async (id: string) => {
    const { error: deleteError } = await supabase
      .from('leads')
      .delete()
      .eq('id', id);

    if (deleteError) throw deleteError;
    await fetchLeads();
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
