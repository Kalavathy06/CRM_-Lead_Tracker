import { LeadStage } from '../types/lead';

interface StageBadgeProps {
  stage: LeadStage;
  size?: 'sm' | 'md' | 'lg';
}

const stageConfig: Record<LeadStage, { bg: string; text: string; border: string }> = {
  New: {
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    border: 'border-gray-300',
  },
  Contacted: {
    bg: 'bg-blue-100',
    text: 'text-blue-700',
    border: 'border-blue-300',
  },
  'Proposal Sent': {
    bg: 'bg-orange-100',
    text: 'text-orange-700',
    border: 'border-orange-300',
  },
  Negotiation: {
    bg: 'bg-purple-100',
    text: 'text-purple-700',
    border: 'border-purple-300',
  },
  'Closed Won': {
    bg: 'bg-green-100',
    text: 'text-green-700',
    border: 'border-green-300',
  },
  'Closed Lost': {
    bg: 'bg-red-100',
    text: 'text-red-700',
    border: 'border-red-300',
  },
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

export function StageBadge({ stage, size = 'md' }: StageBadgeProps) {
  const config = stageConfig[stage];

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}`}
    >
      {stage}
    </span>
  );
}
