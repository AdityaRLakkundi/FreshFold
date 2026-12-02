import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  Package,
  Users,
  Truck,
  CreditCard,
  HelpCircle,
  ArrowRight,
  Settings,
  AlertTriangle
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import AdminAnalyticsCharts from '../../components/admin/AdminAnalyticsCharts';

export default function AdminDashboard() {
  const { orders, buildings, staffList, complaints, customers, services, currentUser } = useApp();

  const liveOrderRevenue = orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0);
  const openComplaints = complaints.filter((c) => c.status !== 'Resolved');
  const pendingPickups = orders.filter((o) => o.status === 'Booked' || o.status === 'Pickup Scheduled');
  const onDutyStaff = staffList.filter((s) => s.status !== 'Suspended' && s.status !== 'Off Duty');
  const totalFlats = buildings.reduce((acc, b) => acc + (b.totalFlats || 0), 0);

  return (
    <div className="space-y-8">
      {/* Top Command Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-[#172B3A] to-[#172B3A] text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-bold uppercase tracking-wider border border-purple-500/30">
            <ShieldCheck className="w-3.5 h-3.5 text-[#42B895]" />
            <span>Master Operations Console • {currentUser?.name || 'Admin'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            System Command Center
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Managing <strong>{buildings.length} Partner Communities</strong>, {onDutyStaff.length} Active Executives, {services.length} Service Tiers, and {orders.length} Tracked Orders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/orders"
            className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition flex items-center gap-2"
          >
            <Package className="w-4 h-4 text-[#42B895]" />
            <span>Master Orders</span>
          </Link>
          <Link
            to="/admin/services"
            className="px-5 py-3 rounded-2xl bg-[#42B895] text-[#0B131B] font-extrabold text-xs hover:bg-[#379e7f] shadow-md transition flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            <span>Live Price Controller</span>
          </Link>
        </div>
      </div>

      {/* Global KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Live Order Revenue"
          value={`₹${liveOrderRevenue.toLocaleString()}`}
          change={`${orders.length} active records`}
          icon={CreditCard}
          color="emerald"
          subtext="Calculated from live orders"
        />
        <StatCard
          title="Registered Customers"
          value={customers.length}
          change={`${buildings.length} Partner Societies`}
          icon={Users}
          color="amber"
          subtext={`${totalFlats.toLocaleString()} total community flats`}
        />
        <StatCard
          title="Field & Facility Staff"
          value={`${onDutyStaff.length}/${staffList.length}`}
          change={`${pendingPickups.length} pickups queued`}
          icon={Truck}
          color="blue"
          subtext="Active roster on duty"
        />
        <StatCard
          title="Open Support Tickets"
          value={openComplaints.length}
          change={`${complaints.length} total logged`}
          icon={HelpCircle}
          color="navy"
          subtext="Requires admin SLA closure"
        />
      </div>

      {/* Interactive Recharts Analytics */}
      <AdminAnalyticsCharts />

      {/* Operational Quick Actions & Attention Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/admin/users"
          className="p-5 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-[#42B895] shadow-xs transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172B3A] dark:text-white">User Directory</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Customers, Providers & Managers</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#42B895] group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/admin/staff"
          className="p-5 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-[#42B895] shadow-xs transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172B3A] dark:text-white">Fleet & Staff Roster</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{onDutyStaff.length} executives currently active</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#42B895] group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/admin/complaints"
          className="p-5 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-[#42B895] shadow-xs transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172B3A] dark:text-white">Disputes & Tickets</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{openComplaints.length} pending resolution</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#42B895] group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

      {/* Global Orders Stream */}
      <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-4 transition-colors">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">System-Wide Active Orders Stream</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Live order status across all residential zones and facility bays</p>
          </div>
          <Link to="/admin/orders" className="text-xs font-bold text-[#42B895] hover:underline flex items-center gap-1">
            <span>Open Master Table ({orders.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Resident</th>
                <th className="px-5 py-3.5">Building Location</th>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-5 py-3.5">Courier Lead</th>
                <th className="px-5 py-3.5">Stage</th>
                <th className="px-5 py-3.5">Total Bill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                  <td className="px-5 py-3.5 font-bold text-[#172B3A] dark:text-white">#{o.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800 dark:text-slate-200">{o.customerName}</td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{o.buildingName || 'Independent'}</td>
                  <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">{o.serviceName}</td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{o.assignedStaff}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5 font-bold text-[#172B3A] dark:text-white">₹{o.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
