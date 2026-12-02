import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Search, ShieldCheck, ShieldOff } from 'lucide-react';

export default function UserManagementPage() {
  const { customers, providers, staffList, buildings, toggleUserStatus } = useApp();
  const [roleFilter, setRoleFilter] = useState('all');
  const [search, setSearch] = useState('');

  // Combine live users across AppContext state so newly registered users appear immediately
  const usersList = useMemo(() => {
    const customerRows = customers.map((c) => ({
      id: c.id,
      accountType: 'customer',
      name: c.name,
      email: c.email,
      phone: c.phone,
      role: 'Customer',
      building: c.buildingName
        ? `${c.buildingName}${c.flatNumber ? ` (Flat ${c.flatNumber})` : ''}`
        : c.address || 'Independent',
      plan: c.plan || 'Standard Account',
      status: c.status || 'Active',
      canToggle: true
    }));

    const providerIds = new Set(providers.map((p) => p.id));
    const providerRows = providers.map((p) => ({
      id: p.id,
      accountType: 'provider',
      name: p.name || p.ownerName,
      email: p.email,
      phone: p.phone,
      role: 'Staff / Provider',
      building: p.assignedZone || p.serviceLocation || 'Central Hub',
      plan: p.businessName || p.title || 'Field Agent',
      status: p.status || 'On Duty',
      canToggle: true
    }));

    const extraStaffRows = staffList
      .filter((s) => !providerIds.has(s.id))
      .map((s) => ({
        id: s.id,
        accountType: 'staff',
        name: s.name,
        email: s.email || `${s.id}@freshfold.com`,
        phone: s.phone,
        role: `Staff (${s.role})`,
        building: s.assignedZone || 'Central Eco-Hub',
        plan: s.vehicleNo || 'Facility Staff',
        status: s.status || 'On Duty',
        canToggle: true
      }));

    const managerRows = buildings.map((b, idx) => ({
      id: `rwa-${b.id}`,
      accountType: 'management',
      name: b.contactPerson || `RWA Liaison ${idx + 1}`,
      email: idx === 0 ? 'rwa.president@greenglen.org' : `rwa.${b.id}@freshfold.com`,
      phone: b.phone || 'Verified Society Contact',
      role: 'Apartment Manager',
      building: b.name,
      plan: `${b.enrolledFlats}/${b.totalFlats} Flats`,
      status: 'Verified RWA',
      canToggle: false
    }));

    return [...customerRows, ...providerRows, ...extraStaffRows, ...managerRows];
  }, [customers, providers, staffList, buildings]);

  const filtered = usersList.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.role.toLowerCase().includes(roleFilter.toLowerCase());
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.building.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-2xl font-bold text-[#172B3A] dark:text-white">System User Directory</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Live directory of registered customers, apartment managers, and field staff accounts ({usersList.length} total).
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-850 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4 transition-colors">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by name, email or society..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#42B895]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          {['all', 'Customer', 'Staff', 'Manager'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                roleFilter === r
                  ? 'bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {r === 'all' ? 'All Roles' : r}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Building / Zone</th>
                <th className="px-5 py-3.5">Plan / Assignment</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Access Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((u) => {
                const isSuspended = u.status === 'Suspended';
                return (
                  <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                    <td className="px-5 py-3.5">
                      <span className="font-bold text-[#172B3A] dark:text-white block">{u.name}</span>
                      <span className="text-[11px] text-slate-400">{u.id}</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                      <span className="block">{u.email}</span>
                      <span className="text-slate-400 text-xs">{u.phone}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-semibold px-2.5 py-0.5 rounded-full text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">{u.building}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-600 dark:text-slate-400">{u.plan}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          isSuspended
                            ? 'text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60'
                            : 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {u.canToggle ? (
                        <button
                          onClick={() => toggleUserStatus(u.id, u.accountType)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                            isSuspended
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600'
                          }`}
                        >
                          {isSuspended ? (
                            <>
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>Activate</span>
                            </>
                          ) : (
                            <>
                              <ShieldOff className="w-3.5 h-3.5" />
                              <span>Suspend</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-400">Society Rep</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
