import { Lead, LeadStage } from '../types/lead';
import { Building2, MapPin, User, Calendar, IndianRupee, Briefcase, Pencil, Trash2,  } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLeads } from '../context/LeadContext';
import { useState } from 'react';
import { ConfirmDialog } from './ConfirmDialog';

const stages: LeadStage[] = ['New', 'Contacted', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'];

interface LeadTableProps {
  leads: Lead[];
}

export function LeadTable({ leads }: LeadTableProps) {
  const { deleteLead, updateLead } = useLeads();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingStageId, setUpdatingStageId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeleteTargetId(id);
  };

  const confirmDelete = async () => {
    if (!deleteTargetId) return;
    setDeletingId(deleteTargetId);
    await deleteLead(deleteTargetId);
    setDeletingId(null);
    setDeleteTargetId(null);
  };

  const handleStageChange = async (id: string, stage: LeadStage) => {
    setUpdatingStageId(id);
    await updateLead(id, { stage });
    setUpdatingStageId(null);
  };

  if (leads.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Briefcase className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No leads found</h3>
        <p className="text-gray-500">Try adjusting your filters or add a new lead.</p>
      </div>
    );
  }

  return (
    <>
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Lead</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Service</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">City</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Budget</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stage</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Owner</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Updated</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Details</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map(lead => (
              <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4">
                  <div>
                    <div className="font-medium text-gray-900">{lead.lead_name}</div>
                    <div className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {lead.business}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Source: {lead.lead_source || 'Website'} • Priority: {lead.priority || 'Medium'}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    {lead.service}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    {lead.city}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1.5 text-gray-900 font-medium">
                    <IndianRupee className="w-4 h-4 text-gray-400" />
                    {lead.budget}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <select
                    value={lead.stage}
                    onChange={(e) => handleStageChange(lead.id, e.target.value as LeadStage)}
                    disabled={updatingStageId === lead.id}
                    className="cursor-pointer rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-sm text-gray-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                  >
                    {stages.map(stage => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <User className="w-4 h-4 text-gray-400" />
                    {lead.owner}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {lead.updated || 'N/A'}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="space-y-1 text-sm text-gray-600">
                    <div><span className="text-gray-500">Source:</span> {lead.lead_source || 'Website'}</div>
                    <div><span className="text-gray-500">Priority:</span> {lead.priority || 'Medium'}</div>
                    <div><span className="text-gray-500">Deal value:</span> {lead.deal_value || '—'}</div>
                    <div><span className="text-gray-500">Follow-up:</span> {lead.followup || '—'}</div>
                    <div className="pt-1 text-gray-500"><span className="text-gray-700">Notes:</span> {lead.notes || 'No notes yet.'}</div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      to={`/edit/${lead.id}`}
                      className="cursor-pointer p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(lead.id)}
                      disabled={deletingId === lead.id}
                      className="cursor-pointer p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    <ConfirmDialog
      open={Boolean(deleteTargetId)}
      title="Delete lead"
      message="This lead will be removed from your list."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      confirmTone="danger"
      onConfirm={confirmDelete}
      onCancel={() => setDeleteTargetId(null)}
    />
    </>
  );
}
