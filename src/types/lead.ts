export type LeadStage = 'New' | 'Contacted' | 'Proposal Sent' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
export type LeadPriority = 'High' | 'Medium' | 'Low';

export interface Lead {
  id: string;
  lead_name: string;
  business: string;
  service: string;
  city: string;
  budget: string;
  stage: LeadStage;
  owner: string;
  notes: string;
  followup: string;
  updated: string;
  created_at: string;
  lead_source: string;
  deal_value: string;
  priority: LeadPriority;
}

export interface LeadInput {
  lead_name: string;
  business: string;
  service: string;
  city: string;
  budget: string;
  stage: LeadStage;
  owner: string;
  notes?: string;
  followup?: string;
  updated?: string;
  lead_source?: string;
  deal_value?: string;
  priority?: LeadPriority;
}
