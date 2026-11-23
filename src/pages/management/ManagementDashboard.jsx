import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  CalendarPlus, 
  Package, 
  Droplets, 
  BellRing, 
  Users, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import PrivacyNoticeBadge from '../../components/management/PrivacyNoticeBadge';

export default function ManagementDashboard() {
  const { buildings, orders, announcements, currentUser } = useApp();

  const selectedBuilding = buildings[0]; // Green Glen Palms
  const communityOrders = orders.filter((o) => o.buildingId === selectedBuilding.id || o.addressType === 'apartment');
  const activeOrders = communityOrders.filter((o) => o.status !== 'Delivered');

  return (
    <div className="space-y-8">
      
      {/* Privacy Guard Notice */}
      <PrivacyNoticeBadge />

      {/* Hero Welcome */}
      <div className="bg-gradient-to-r from-amber-950 via-[#172B3A] to-[#172B3A] text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Building2 className="w-3.5 h-3.5" />
            <span>Community Console • {selectedBuilding.name}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome, {currentUser?.name || 'Sunil Mehta'} (RWA) 🏢
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Managing community logistics for <strong>{selectedBuilding.enrolledFlats} of {selectedBuilding.totalFlats} enrolled flats</strong>. 
            Morning & evening collection vans are operating on schedule.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/management/scheduler"
            className="px-5 py-3 rounded-2xl bg-amber-500 text-[#172B3A] font-extrabold text-xs hover:bg-amber-400 shadow-md transition flex items-center gap-2"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Grouped Van Scheduler</span>
          </Link>
        </div>
      </div>

      {/* Community KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Community Orders"
          value={activeOrders.length}
          change="Green Glen Palms"
          icon={Package}
          color="amber"
          subtext="Flats currently in wash & fold"
        />
        <StatCard
          title="Enrolled Society Flats"
          value={`${selectedBuilding.enrolledFlats}/${selectedBuilding.totalFlats}`}
          change="57.5% Participation"
          icon={Users}
          color="emerald"
          subtext="Eligible for 10% group pass"
        />
        <StatCard
          title="Community Water Saved"
          value="4,250 Liters"
          change="This Month"
          icon={Droplets}
          color="blue"
          subtext="Via commercial micro-filtration"
        />
        <StatCard
          title="Group Van Runs"
          value="14 / Week"
          icon={Building2}
          color="navy"
          subtext="Zero security gate congestion"
        />
      </div>

      {/* Today's Active Building Pickups */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-[#172B3A]">Today's Scheduled Tower Collections</h3>
            <p className="text-xs text-slate-500">Live logistics monitor for resident flats (Privacy Protected)</p>
          </div>
          <Link to="/management/orders" className="text-xs font-bold text-[#42B895] hover:underline flex items-center gap-1">
            <span>View All ({communityOrders.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Order Ref</th>
                <th className="px-4 py-3">Flat & Tower</th>
                <th className="px-4 py-3">Scheduled Slot</th>
                <th className="px-4 py-3">Logistics Status</th>
                <th className="px-4 py-3">Est. Weight</th>
                <th className="px-4 py-3">Driver Assigned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {communityOrders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-bold text-[#172B3A]">#{o.id}</td>
                  <td className="px-4 py-3.5 font-bold text-slate-800">
                    {o.tower ? `${o.tower} - Flat ${o.flatNumber}` : 'Flat 402, Tower B'}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{o.pickupSlot}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-700">~{o.totalEstimatedWeightKg || 4.5} kg</td>
                  <td className="px-4 py-3.5 text-slate-500">{o.assignedStaff || 'Ramesh Kumar'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

