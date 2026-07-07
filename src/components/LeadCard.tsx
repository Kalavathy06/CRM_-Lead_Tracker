import { Building2, MapPin, User, Calendar,Briefcase, Pencil, Trash2, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Lead } from '../types/lead';
import { StageBadge } from './StageBadge';
import { useLeads } from '../context/LeadContext';
import { useState } from 'react';
import { ConfirmDialog } from './ConfirmDialog';

interface LeadCardProps {
  lead: Lead;
}

export function LeadCard({ lead }: LeadCardProps) {
  const { deleteLead } = useLeads();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = async () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    await deleteLead(lead.id);
    setIsDeleting(false);
    setShowDeleteConfirm(false);
  };

  return (
    <>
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
          <IndianRupee className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-900">{lead.budget}</span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-blue-50 px-2 py-1 text-blue-700">Source: {lead.lead_source || 'Website'}</span>
          <span className="rounded-full bg-amber-50 px-2 py-1 text-amber-700">Priority: {lead.priority || 'Medium'}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm">Updated: {lead.updated || 'N/A'}</span>
        </div>
      </div>

      <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm text-gray-600 mb-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-gray-500">Deal value</span>
          <span className="font-medium text-gray-700">{lead.deal_value || '—'}</span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-gray-500">Follow-up</span>
          <span className="font-medium text-gray-700">{lead.followup || '—'}</span>
        </div>
        <div className="mt-2 border-t border-gray-200 pt-2">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Notes</p>
          <p className="mt-1 text-sm text-gray-600">{lead.notes || 'No notes yet.'}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
        <Link
          to={`/edit/${lead.id}`}
          className="flex-1 flex cursor-pointer items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
        >
          <Pencil className="w-4 h-4" />
          Edit
        </Link>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="flex cursor-pointer items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
    <ConfirmDialog
      open={showDeleteConfirm}
      title="Delete lead"
      message="This lead will be removed from your list."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      confirmTone="danger"
      onConfirm={confirmDelete}
      onCancel={() => setShowDeleteConfirm(false)}
    />
    </>
  );
}
