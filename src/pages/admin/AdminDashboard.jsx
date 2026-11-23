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
  TrendingUp, 
  ArrowRight,
  Settings,
  Building2
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminDashboard() {
  const { orders, buildings, staffList, complaints, currentUser } = useApp();

  const totalRevenue = orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0) + 42350;

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-[#172B3A] to-[#172B3A] text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider border border-purple-500/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Master Operations Console • Bangalore Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            System Command Center ⚡
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Managing <strong>{buildings.length} Partner Communities</strong>, {staffList.length} Route Executives, and {orders.length} Live Workflows.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/services"
            className="px-5 py-3 rounded-2xl bg-[#42B895] text-[#172B3A] font-extrabold text-xs hover:bg-[#379e7f] shadow-md transition flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            <span>Live Price Controller</span>
          </Link>
        </div>
      </div>

      {/* Global KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Gross Revenue"
          value={`₹${totalRevenue.toLocaleString()}`}
          change="+24% this month"
          icon={CreditCard}
          color="emerald"
          subtext="Orders & community passes"
        />
        <StatCard
          title="Active Partner Societies"
          value={buildings.length}
          change="1,050 Total Flats"
          icon={Building2}
          color="amber"
          subtext="Outer Ring Road & Whitefield"
        />
        <StatCard
          title="Field & Facility Staff"
          value={staffList.length}
          change="3 EV Vans on route"
          icon={Truck}
          color="blue"
          subtext="100% On-duty status"
        />
        <StatCard
          title="Open Support Inquiries"
          value={complaints.filter(c => c.status !== 'Resolved').length}
          change="SLA: < 4 hours"
          icon={HelpCircle}
          color="navy"
          subtext="All under investigation"
        />
      </div>

      {/* Global Orders Stream */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-[#172B3A]">System-Wide Active Orders Stream</h3>
            <p className="text-xs text-slate-500">Live order status across all residential zones and facility bays</p>
          </div>
          <Link to="/admin/orders" className="text-xs font-bold text-[#42B895] hover:underline flex items-center gap-1">
            <span>Open Master Table ({orders.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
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
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5 font-bold text-[#172B3A]">#{o.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{o.customerName}</td>
                  <td className="px-5 py-3.5 text-slate-600">{o.buildingName || 'Independent'}</td>
                  <td className="px-5 py-3.5 text-slate-700">{o.serviceName}</td>
                  <td className="px-5 py-3.5 text-slate-600">{o.assignedStaff}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5 font-bold text-[#172B3A]">₹{o.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

