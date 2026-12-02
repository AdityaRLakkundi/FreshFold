import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HelpCircle, Check } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';

export default function AdminComplaintsPage() {
  const { complaints, resolveComplaint } = useApp();
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [resolutionNote, setResolutionNote] = useState('');

  const handleOpenResolve = (t) => {
    setSelectedTicket(t);
    setResolutionNote(t.resolutionNote || 'Investigation completed. Resolution applied.');
  };

  const handleConfirmResolve = (e) => {
    e.preventDefault();
    if (selectedTicket) {
      resolveComplaint(selectedTicket.id, resolutionNote);
      setSelectedTicket(null);
    }
  };

  const filtered = complaints.filter((c) => {
    if (statusFilter === 'all') return true;
    return c.status === statusFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-2xl font-bold text-[#172B3A] dark:text-white">Customer Complaint & Dispute Management</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Review customer inquiries, approve replacement compensations, and sign off tickets.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {['all', 'Investigating', 'Resolved'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B]'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {st === 'all' ? `All (${complaints.length})` : st}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((ticket) => (
          <div
            key={ticket.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 gap-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="font-mono text-xs font-bold text-[#172B3A] dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                  #{ticket.id}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  {ticket.category}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Order #{ticket.orderId}</span>
              </div>
              <StatusBadge status={ticket.status} size="sm" />
            </div>

            <div>
              <h4 className="text-base font-bold text-[#172B3A] dark:text-white">{ticket.subject}</h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{ticket.description}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-transparent dark:border-slate-800">
              <div>
                <span className="text-slate-400">Assigned To:</span>{' '}
                <strong className="text-slate-800 dark:text-slate-100">{ticket.assignedTo}</strong>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">Note: {ticket.resolutionNote}</p>
              </div>

              {ticket.status !== 'Resolved' && (
                <button
                  onClick={() => handleOpenResolve(ticket)}
                  className="px-4 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] font-bold text-xs transition flex items-center gap-1.5 self-start sm:self-auto shrink-0 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Resolve & Close Ticket</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedTicket && (
        <Modal
          isOpen={!!selectedTicket}
          onClose={() => setSelectedTicket(null)}
          title={`Resolve Ticket #${selectedTicket.id}`}
        >
          <form onSubmit={handleConfirmResolve} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Resolution Closure Sign-off Note
              </label>
              <textarea
                rows="3"
                required
                value={resolutionNote}
                onChange={(e) => setResolutionNote(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] text-xs font-bold cursor-pointer"
              >
                Confirm Resolution
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
