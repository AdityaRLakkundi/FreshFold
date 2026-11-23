import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Package, Search, Filter, ShieldCheck, EyeOff, Building2 } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import PrivacyNoticeBadge from '../../components/management/PrivacyNoticeBadge';

export default function CommunityOrdersPage() {
  const { orders } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const communityOrders = orders.filter((o) => {
    const isCommunity = o.addressType === 'apartment' || o.buildingName;
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      (o.flatNumber && o.flatNumber.toLowerCase().includes(search.toLowerCase())) ||
      (o.tower && o.tower.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return isCommunity && matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      <PrivacyNoticeBadge />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-amber-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Community Resident Orders</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Logistics oversight for building pickups without exposing private resident garment items.
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by Flat # or Order Ref..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-hidden"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          {['all', 'Booked', 'Collected', 'Processing', 'Ready for Delivery', 'Delivered'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-[#172B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st === 'all' ? 'All Statuses' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
              <tr>
                <th className="px-5 py-3.5">Order Ref</th>
                <th className="px-5 py-3.5">Tower & Unit</th>
                <th className="px-5 py-3.5">Service Category</th>
                <th className="px-5 py-3.5">Batch Slot</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Privacy Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {communityOrders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5 font-bold text-[#172B3A]">#{o.id}</td>
                  <td className="px-5 py-3.5 font-bold text-slate-800">
                    {o.tower ? `${o.tower} — Flat ${o.flatNumber}` : 'Flat 402, Tower B'}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{o.serviceName}</td>
                  <td className="px-5 py-3.5 text-slate-500">{o.pickupSlot}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 px-2 py-0.5 rounded bg-slate-100">
                      <EyeOff className="w-3 h-3" />
                      Garments Redacted
                    </span>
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

