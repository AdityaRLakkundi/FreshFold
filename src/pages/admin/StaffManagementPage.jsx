import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Truck, Phone, Star, MapPin, Plus, ToggleLeft, ToggleRight } from 'lucide-react';
import Modal from '../../components/common/Modal';

export default function StaffManagementPage() {
  const { staffList, orders, addStaffMember, updateStaffStatus } = useApp();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    role: 'Pickup & Delivery Executive',
    phone: '',
    vehicleNo: 'KA-01-EV-4022 (Electric Van)',
    assignedZone: 'Bellandur & Outer Ring Road Cluster'
  });

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addStaffMember(form);
    setIsAddOpen(false);
    setForm({
      name: '',
      role: 'Pickup & Delivery Executive',
      phone: '',
      vehicleNo: 'KA-01-EV-4022 (Electric Van)',
      assignedZone: 'Bellandur & Outer Ring Road Cluster'
    });
  };

  const handleToggleDuty = (st) => {
    const nextStatus = st.status === 'Off Duty' || st.status === 'Suspended' ? 'On Duty' : 'Off Duty';
    updateStaffStatus(st.id, { status: nextStatus });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Truck className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-2xl font-bold text-[#172B3A] dark:text-white">Staff & Fleet Logistics Management</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Driver routes, electric collection vans, duty toggles, and quality assurance personnel.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] text-xs font-extrabold shadow-xs transition flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff / Fleet Van</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {staffList.map((st) => {
          const activeOrderCount = orders.filter(
            (o) => o.assignedStaff === st.name && o.status !== 'Delivered'
          ).length;
          const isOffline = st.status === 'Off Duty' || st.status === 'Suspended';

          return (
            <div
              key={st.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-400 font-mono">#{st.id}</span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      isOffline
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                        : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                    }`}
                  >
                    {st.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">{st.name}</h3>
                  <p className="text-xs text-[#42B895] font-semibold">{st.role}</p>
                </div>

                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      Vehicle: <strong className="text-slate-800 dark:text-slate-100">{st.vehicleNo}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      Zone: <strong className="text-slate-800 dark:text-slate-100">{st.assignedZone}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>Contact: {st.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                    <span>
                      Customer Rating: <strong className="text-slate-800 dark:text-slate-100">{st.rating} / 5.0</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">
                  Active Orders: <strong className="text-[#172B3A] dark:text-white">{activeOrderCount}</strong>
                </span>
                <button
                  onClick={() => handleToggleDuty(st)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition cursor-pointer"
                >
                  {isOffline ? (
                    <>
                      <ToggleLeft className="w-4 h-4 text-slate-400" />
                      <span>Set On Duty</span>
                    </>
                  ) : (
                    <>
                      <ToggleRight className="w-4 h-4 text-[#42B895]" />
                      <span>Set Off Duty</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {isAddOpen && (
        <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add Field / Facility Staff Member">
          <form onSubmit={handleAddStaff} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Suresh Babu"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Role / Assignment
                </label>
                <input
                  type="text"
                  required
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Mobile Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="+91 98450 XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Assigned Vehicle / Facility Bay
              </label>
              <input
                type="text"
                value={form.vehicleNo}
                onChange={(e) => setForm({ ...form, vehicleNo: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Service Cluster / Zone
              </label>
              <input
                type="text"
                value={form.assignedZone}
                onChange={(e) => setForm({ ...form, assignedZone: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] text-xs font-bold cursor-pointer"
              >
                Add to Roster
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
