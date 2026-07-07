import { LeadStage } from '../types/lead';

interface FilterBarProps {
  onFilterChange: (stage: LeadStage | 'All') => void;
  currentFilter: LeadStage | 'All';
}

const stages: (LeadStage | 'All')[] = [
  'All',
  'New',
  'Contacted',
  'Proposal Sent',
  'Negotiation',
  'Closed Won',
  'Closed Lost',
];

export function FilterBar({ onFilterChange, currentFilter }: FilterBarProps) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="flex overflow-x-auto">
        {stages.map(stage => (
          <button
            key={stage}
            onClick={() => onFilterChange(stage)}
            className={`cursor-pointer px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
              currentFilter === stage
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {stage}
          </button>
        ))}
      </div>
    </div>
  );
}
