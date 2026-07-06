export type LeadStage = 'New' | 'Contacted' | 'Proposal Sent' | 'Negotiation' | 'Closed Won' | 'Closed Lost';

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
}
