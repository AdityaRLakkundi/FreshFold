import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Users, CheckCircle2, Search, ArrowRight, ShieldCheck } from 'lucide-react';
import PrivacyNoticeBadge from '../../components/management/PrivacyNoticeBadge';

export default function BuildingsFlatsPage() {
  const { buildings } = useApp();
  const [selectedBldgId, setSelectedBldgId] = useState('bldg-1');
  const [search, setSearch] = useState('');

  const selectedBuilding = buildings.find((b) => b.id === selectedBldgId) || buildings[0];

  const towersData = [
    { tower: 'Tower A', totalUnits: 80, enrolled: 48, activePickups: 4, schedule: 'Mon, Wed, Fri (07:30 - 09:00 AM)' },
    { tower: 'Tower B', totalUnits: 80, enrolled: 52, activePickups: 6, schedule: 'Tue, Thu, Sat (07:30 - 09:00 AM)' },
    { tower: 'Tower C', totalUnits: 80, enrolled: 44, activePickups: 5, schedule: 'Daily Evening (06:30 - 08:00 PM)' },
    { tower: 'Tower D', totalUnits: 80, enrolled: 40, activePickups: 3, schedule: 'Daily Evening (06:30 - 08:00 PM)' },
  ];

  return (
    <div className="space-y-6">
      
      <PrivacyNoticeBadge />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-amber-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Building Towers & Flat Enrollment</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Registered towers, resident subscription quotas, and grouped collection schedules.
          </p>
        </div>

        <select
          value={selectedBldgId}
          onChange={(e) => setSelectedBldgId(e.target.value)}
          className="px-4 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-white shadow-2xs text-[#172B3A]"
        >
          {buildings.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-400 font-semibold block">Total Resident Flats</span>
          <span className="text-2xl font-black text-[#172B3A] mt-1 block">{selectedBuilding.totalFlats}</span>
          <span className="text-xs text-slate-500">Across 4 residential towers</span>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-400 font-semibold block">Enrolled in Group Pass</span>
          <span className="text-2xl font-black text-emerald-700 mt-1 block">{selectedBuilding.enrolledFlats}</span>
          <span className="text-xs text-emerald-600 font-medium">10% Community Rebate Unlocked</span>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-400 font-semibold block">Society Liaison</span>
          <span className="text-sm font-bold text-[#172B3A] mt-1 block">{selectedBuilding.contactPerson}</span>
          <span className="text-xs text-slate-500">{selectedBuilding.phone}</span>
        </div>
      </div>

      {/* Towers Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {towersData.map((t) => (
          <div key={t.tower} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold text-sm">
                  {t.tower.replace('Tower ', '')}
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#172B3A]">{t.tower}</h4>
                  <span className="text-xs text-slate-400">{t.totalUnits} Units</span>
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {Math.round((t.enrolled / t.totalUnits) * 100)}% Enrolled
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Enrolled Flats:</span>
                <strong className="text-slate-800">{t.enrolled} flats</strong>
              </div>
              <div className="flex justify-between">
                <span>Active Pickups Today:</span>
                <strong className="text-blue-700">{t.activePickups} pickups in transit</strong>
              </div>
              <div className="flex justify-between">
                <span>Assigned Van Slot:</span>
                <strong className="text-slate-700">{t.schedule}</strong>
              </div>
            </div>

            <div className="pt-2">
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#42B895] rounded-full"
                  style={{ width: `${(t.enrolled / t.totalUnits) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

