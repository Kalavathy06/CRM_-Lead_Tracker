/*
# Create leads table for Lead Tracker CRM

1. New Tables
- `leads` - stores all lead/prospect information
  - `id` (uuid, primary key)
  - `lead_name` (text, name of the contact)
  - `business` (text, company/business name)
  - `service` (text, service interested in)
  - `city` (text, location/city)
  - `budget` (text, budget range)
  - `stage` (text, current pipeline stage: New, Contacted, Proposal, Negotiation, Won, Lost)
  - `owner` (text, sales owner/assigned to)
  - `notes` (text, additional notes)
  - `followup` (text, follow-up date or notes)
  - `updated` (text, last updated date)
  - `created_at` (timestamp)

2. Security
- Enable RLS on `leads`.
- Allow anon + authenticated CRUD (single-tenant app, no auth required).
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_name text NOT NULL,
  business text NOT NULL,
  service text NOT NULL,
  city text NOT NULL,
  budget text NOT NULL,
  stage text NOT NULL DEFAULT 'New',
  owner text NOT NULL,
  notes text DEFAULT '',
  followup text DEFAULT '',
  updated text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create index for faster stage filtering
CREATE INDEX IF NOT EXISTS leads_stage_idx ON leads(stage);
CREATE INDEX IF NOT EXISTS leads_owner_idx ON leads(owner);
CREATE INDEX IF NOT EXISTS leads_city_idx ON leads(city);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_leads" ON leads;
CREATE POLICY "anon_select_leads" ON leads FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads" ON leads FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_leads" ON leads;
CREATE POLICY "anon_update_leads" ON leads FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_leads" ON leads;
CREATE POLICY "anon_delete_leads" ON leads FOR DELETE
  TO anon, authenticated USING (true);