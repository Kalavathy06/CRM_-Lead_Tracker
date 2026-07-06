import { Building2, MapPin, User, Calendar, DollarSign, Briefcase, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Lead } from '../types/lead';
import { StageBadge } from './StageBadge';
import { useLeads } from '../context/LeadContext';
import { useState } from 'react';

interface LeadCardProps {
  lead: Lead;
}

export function LeadCard({ lead }: LeadCardProps) {
  const { deleteLead } = useLeads();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this lead?')) {
      setIsDeleting(true);
      await deleteLead(lead.id);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-gray-300 transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">{lead.lead_name}</h3>
          <div className="flex items-center gap-1.5 text-gray-500 mt-1">
            <Building2 className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm truncate">{lead.business}</span>
          </div>
        </div>
        <StageBadge stage={lead.stage} />
      </div>

      <div className="space-y-2.5 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <Briefcase className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{lead.service}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{lead.city}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <User className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{lead.owner}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-900">{lead.budget}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm">Updated: {lead.updated || 'N/A'}</span>
        </div>
      </div>

      {lead.notes && (
        <div className="pt-3 border-t border-gray-100 mb-4">
          <p className="text-sm text-gray-600 line-clamp-2">{lead.notes}</p>
        </div>
      )}

      <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
        <Link
          to={`/edit/${lead.id}`}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
        >
          <Pencil className="w-4 h-4" />
          Edit
        </Link>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
