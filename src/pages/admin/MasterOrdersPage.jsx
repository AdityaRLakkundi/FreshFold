import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Package, Search, Filter, ShieldCheck, ChevronRight, Edit } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import StatusController from '../../components/staff/StatusController';
import Modal from '../../components/common/Modal';

export default function MasterOrdersPage() {
  const { orders } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      (o.buildingName && o.buildingName.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Global Master Orders Table</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Admin oversight, manual status overrides, and system-wide order logs.
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by ID, customer name or complex..."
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
              {st === 'all' ? 'All' : st}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Building Location</th>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5 text-right">Admin Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5 font-bold text-[#172B3A]">#{o.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{o.customerName}</td>
                  <td className="px-5 py-3.5 text-slate-600">{o.buildingName || 'Independent Villa'}</td>
                  <td className="px-5 py-3.5 text-slate-700">{o.serviceName}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5 font-bold text-[#172B3A]">₹{o.totalAmount}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#172B3A] transition inline-flex items-center gap-1.5"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Override</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <Modal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          title={`Override Status: Order #${selectedOrder.id}`}
        >
          <StatusController
            order={selectedOrder}
            onProcessed={() => setSelectedOrder(null)}
          />
        </Modal>
      )}
    </div>
  );
}

