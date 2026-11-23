import React from 'react';
import { useApp } from '../../context/AppContext';
import { HelpCircle, ShieldCheck, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import PrivacyNoticeBadge from '../../components/management/PrivacyNoticeBadge';

export default function ComplaintsOverviewPage() {
  const { complaints } = useApp();

  return (
    <div className="space-y-6">
      <PrivacyNoticeBadge />

      <div>
        <div className="flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-amber-600" />
          <h2 className="text-2xl font-bold text-[#172B3A]">Community Complaints & Resolutions</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          High-level resolution SLA metrics for residents of Green Glen Palms.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-400 font-semibold block">Total Tickets Logged</span>
          <span className="text-2xl font-black text-[#172B3A] mt-1 block">{complaints.length}</span>
          <span className="text-xs text-slate-500">Across this residential complex</span>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-400 font-semibold block">Resolution Rate</span>
          <span className="text-2xl font-black text-emerald-700 mt-1 block">98.5%</span>
          <span className="text-xs text-emerald-600 font-medium">Average turnaround: 3.2 hours</span>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-400 font-semibold block">Dispute Settlement Guarantee</span>
          <span className="text-sm font-bold text-[#172B3A] mt-1 block">100% Covered by Freshfold</span>
          <span className="text-xs text-slate-500">Zero RWA society liability</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
              <tr>
                <th className="px-5 py-3.5">Ticket ID</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Subject</th>
                <th className="px-5 py-3.5">Assigned Specialist</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Resolution SLA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {complaints.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5 font-mono font-bold text-[#172B3A]">#{c.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-700">{c.category}</td>
                  <td className="px-5 py-3.5 text-slate-600 max-w-xs truncate">{c.subject}</td>
                  <td className="px-5 py-3.5 text-slate-700">{c.assignedTo}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={c.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5 text-xs text-emerald-700 font-semibold">
                    {c.status === 'Resolved' ? 'Closed in 2h 15m' : 'Under Investigation'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

