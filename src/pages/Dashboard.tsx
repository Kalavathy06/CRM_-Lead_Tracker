import { useState, useMemo, useEffect } from 'react';
import { useLeads } from '../context/LeadContext';
import { LeadCard } from '../components/LeadCard';
import { LeadTable } from '../components/LeadTable';
import { FilterBar } from '../components/FilterBar';
import { LayoutGrid, List, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LeadStage } from '../types/lead';

const VIEW_MODE_KEY = 'lead-tracker-view-mode';

export function Dashboard() {
  const { leads, loading, error, refreshLeads } = useLeads();
  const [viewMode, setViewMode] = useState<'grid' | 'table'>(() => {
    if (typeof window === 'undefined') return 'table';
    const stored = window.localStorage.getItem(VIEW_MODE_KEY);
    return stored === 'grid' || stored === 'table' ? stored : 'table';
  });
  const [stageFilter, setStageFilter] = useState<LeadStage | 'All'>('All');

  const filteredLeads = useMemo(() => {
    if (stageFilter === 'All') return leads;
    return leads.filter(lead => lead.stage === stageFilter);
  }, [leads, stageFilter]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(VIEW_MODE_KEY, viewMode);
    }
  }, [viewMode]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500">Loading leads...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={refreshLeads}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`cursor-pointer p-2 rounded-md transition-colors ${
              viewMode === 'grid'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`cursor-pointer p-2 rounded-md transition-colors ${
              viewMode === 'table'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/add"
            className="flex cursor-pointer items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Add Lead
          </Link>
        </div>
      </div>

      {/* Filter Tabs */}
      <FilterBar onFilterChange={setStageFilter} currentFilter={stageFilter} />

      {/* Results Count */}
      <div className="py-3 flex items-center justify-between gap-2">
        <p className="text-sm text-gray-500">
          Showing {filteredLeads.length} lead{filteredLeads.length !== 1 ? 's' : ''}
          {stageFilter !== 'All' && ` in ${stageFilter} stage`}
        </p>
        <button
          onClick={() => setStageFilter('Proposal Sent')}
          className="cursor-pointer text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Jump to Proposal Sent
        </button>
      </div>

      {/* Leads Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLeads.map(lead => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      ) : (
        <LeadTable leads={filteredLeads} />
      )}

      {filteredLeads.length === 0 && leads.length > 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No leads match the selected filter.</p>
        </div>
      )}

      {leads.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No leads yet. Add your first lead!</p>
          <Link
            to="/add"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-5 h-5" />
            Add Lead
          </Link>
        </div>
      )}
    </div>
  );
}
