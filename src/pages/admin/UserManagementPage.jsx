import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Search, ShieldCheck, Mail, Phone, Building2, UserCheck } from 'lucide-react';

export default function UserManagementPage() {
  const [roleFilter, setRoleFilter] = useState('all');
  const [search, setSearch] = useState('');

  const usersList = [
    { id: 'usr-1', name: 'Priya Sharma', email: 'priya.sharma@example.com', phone: '+91 98451 98765', role: 'Customer', building: 'Green Glen Palms (Flat 402)', status: 'Active', plan: 'Apartment Pass' },
    { id: 'usr-2', name: 'Rahul Verma', email: 'rahul.verma@example.com', phone: '+91 97400 11223', role: 'Customer', building: 'Green Glen Palms (Flat 704)', status: 'Active', plan: 'Pay per use' },
    { id: 'usr-3', name: 'Meera Nambiar', email: 'meera.nambiar@example.com', phone: '+91 99001 22334', role: 'Customer', building: 'Palm Meadows (Villa 14)', status: 'Active', plan: 'Family Complete' },
    { id: 'usr-4', name: 'Ramesh Kumar', email: 'ramesh.logistics@freshfold.com', phone: '+91 98200 44556', role: 'Staff (Logistics)', building: 'Central Eco-Hub (Route A)', status: 'On Duty', plan: 'Field Agent' },
    { id: 'usr-5', name: 'Kavita Nair', email: 'kavita.qa@freshfold.com', phone: '+91 98450 77889', role: 'Staff (Inspector)', building: 'Facility QA Bay', status: 'In Facility', plan: 'Inspection Lead' },
    { id: 'usr-6', name: 'Sunil Mehta', email: 'rwa.president@greenglen.org', phone: '+91 98450 12345', role: 'Apartment Manager', building: 'Green Glen Palms RWA', status: 'Verified RWA', plan: 'Society Rep' },
    { id: 'usr-7', name: 'Ananya Deshmukh', email: 'secretary@prestigelakeside.in', phone: '+91 98230 67890', role: 'Apartment Manager', building: 'Prestige Lakeside RWA', status: 'Verified RWA', plan: 'Society Rep' },
  ];

  const filtered = usersList.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.role.toLowerCase().includes(roleFilter.toLowerCase());
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.building.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">System User Directory</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Registered customers, apartment managers, and field staff accounts.
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by name, email or society..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-hidden"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          {['all', 'Customer', 'Staff', 'Manager'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                roleFilter === r
                  ? 'bg-[#172B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r === 'all' ? 'All Roles' : r}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Building Association</th>
                <th className="px-5 py-3.5">Plan / Assignment</th>
                <th className="px-5 py-3.5">Account Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5">
                    <span className="font-bold text-[#172B3A] block">{u.name}</span>
                    <span className="text-[11px] text-slate-400">{u.id}</span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    <span className="block">{u.email}</span>
                    <span className="text-slate-400 text-xs">{u.phone}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-semibold px-2.5 py-0.5 rounded-full text-xs bg-slate-100 text-slate-800">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{u.building}</td>
                  <td className="px-5 py-3.5 font-medium text-slate-600">{u.plan}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      {u.status}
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

