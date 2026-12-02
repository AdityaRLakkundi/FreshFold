import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Package, Search, Edit, UserPlus } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import StatusController from '../../components/staff/StatusController';
import Modal from '../../components/common/Modal';

export default function MasterOrdersPage() {
  const { orders, staffList, assignOrderStaff } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [assigningOrder, setAssigningOrder] = useState(null);
  const [selectedStaffId, setSelectedStaffId] = useState('');

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      (o.buildingName && o.buildingName.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenAssign = (order) => {
    setAssigningOrder(order);
    const current = staffList.find((s) => s.name === order.assignedStaff) || staffList[0];
    setSelectedStaffId(current ? current.id : '');
  };

  const handleConfirmAssign = (e) => {
    e.preventDefault();
    if (assigningOrder && selectedStaffId) {
      assignOrderStaff(assigningOrder.id, selectedStaffId);
      setAssigningOrder(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-2xl font-bold text-[#172B3A] dark:text-white">Global Master Orders Table</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Admin oversight, courier assignments, manual status overrides, and system-wide order logs.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-850 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4 transition-colors">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by ID, customer name or complex..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#42B895]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          {['all', 'Booked', 'Pickup Scheduled', 'Collected', 'Processing', 'Ready for Delivery', 'Delivered'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {st === 'all' ? 'All' : st}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Building Location</th>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-5 py-3.5">Assigned Staff</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5 text-right">Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                  <td className="px-5 py-3.5 font-bold text-[#172B3A] dark:text-white">#{o.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800 dark:text-slate-200">{o.customerName}</td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{o.buildingName || 'Independent Villa'}</td>
                  <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">{o.serviceName}</td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{o.assignedStaff}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5 font-bold text-[#172B3A] dark:text-white">₹{o.totalAmount}</td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => handleOpenAssign(o)}
                        className="px-3 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900/60 text-xs font-semibold text-purple-700 dark:text-purple-300 transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Assign</span>
                      </button>
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-[#172B3A] dark:text-slate-200 transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Override</span>
                      </button>
                    </div>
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

      {assigningOrder && (
        <Modal
          isOpen={!!assigningOrder}
          onClose={() => setAssigningOrder(null)}
          title={`Assign Staff: Order #${assigningOrder.id}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleConfirmAssign} className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Assign a route executive or facility lead to handle pickup and delivery for <strong>{assigningOrder.customerName}</strong>.
            </p>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Select Staff / Fleet Executive
              </label>
              <select
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              >
                {staffList.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} — {st.assignedZone} ({st.status})
                  </option>
                ))}
              </select>
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAssigningOrder(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] text-xs font-bold cursor-pointer"
              >
                Confirm Assignment
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
