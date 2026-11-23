import React from 'react';
import { useApp } from '../../context/AppContext';
import { History, CheckCircle2, Clock, MapPin, Truck, ShieldCheck } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export default function TaskHistoryPage() {
  const { orders } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <History className="w-6 h-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-[#172B3A]">Staff Operational Task Log</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Historical record of completed pickups, wash-cycles, and doorstep return handovers.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer & Building</th>
                <th className="px-5 py-3.5">Service Task</th>
                <th className="px-5 py-3.5">Status Checkpoint</th>
                <th className="px-5 py-3.5">Intake Verification</th>
                <th className="px-5 py-3.5">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5 font-bold text-[#172B3A]">#{o.id}</td>
                  <td className="px-5 py-3.5">
                    <span className="font-semibold text-slate-800 block">{o.customerName}</span>
                    <span className="text-xs text-slate-400">{o.buildingName || 'Independent'}</span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{o.serviceName}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.inspectionStatus} size="sm" />
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 text-xs">{o.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

