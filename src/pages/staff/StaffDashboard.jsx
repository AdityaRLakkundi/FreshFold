import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Truck, 
  Layers, 
  ClipboardCheck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  ArrowRight,
  ShieldCheck,
  Building2,
  Sparkles
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';

export default function StaffDashboard() {
  const { currentUser, orders } = useApp();

  const assignedPickups = orders.filter((o) => o.status === 'Booked' || o.status === 'Pickup Scheduled');
  const inProcessing = orders.filter((o) => o.status === 'Collected' || o.status === 'Processing');
  const readyDeliveries = orders.filter((o) => o.status === 'Ready for Delivery');
  const completed = orders.filter((o) => o.status === 'Delivered');

  return (
    <div className="space-y-8">
      
      {/* Driver/Executive Status Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-[#172B3A] text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-500/30">
            <Truck className="w-3.5 h-3.5" />
            <span>Assigned Vehicle: KA-01-MJ-9921 (Electric Van)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Hello, {currentUser?.name || 'Ramesh'}! 🚚
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            You are managing the <strong>Bellandur & Outer Ring Road Cluster</strong>. 
            Green Glen Palms morning collection route is currently in progress.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/staff/inspection"
            className="px-5 py-3 rounded-2xl bg-[#42B895] text-[#172B3A] font-extrabold text-xs hover:bg-[#379e7f] shadow-md transition flex items-center gap-2"
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>Intake Desk Inspection</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Assigned Pickups"
          value={assignedPickups.length}
          change="Due this morning"
          icon={Truck}
          color="blue"
          subtext="Green Glen Palms & Sobha"
        />
        <StatCard
          title="In Facility Processing"
          value={inProcessing.length}
          change="Washing / Pressing"
          icon={Layers}
          color="amber"
          subtext="Central Eco-Hub Bay 2"
        />
        <StatCard
          title="Deliveries Due"
          value={readyDeliveries.length}
          change="Ready to dispatch"
          icon={CheckCircle2}
          color="emerald"
          subtext="Evening drop-off slots"
        />
        <StatCard
          title="Completed Today"
          value={completed.length}
          icon={ShieldCheck}
          color="navy"
          subtext="100% on-time rating"
        />
      </div>

      {/* Immediate Route Queue */}
      <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-5 transition-colors">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">Current Route Action Items</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Pickups and deliveries requiring immediate courier action</p>
          </div>
          <Link to="/staff/pickups" className="text-xs font-bold text-[#42B895] hover:underline flex items-center gap-1">
            <span>Manage Pickups ({assignedPickups.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {assignedPickups.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">All route pickups collected for this round!</p>
          ) : (
            assignedPickups.map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-[#172B3A] dark:text-white">#{order.id}</span>
                    <StatusBadge status={order.status} size="sm" />
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{order.customerName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{order.fullAddress}</span>
                  </div>
                  <p className="text-slate-400 dark:text-slate-400">
                    Slot: <strong className="text-slate-600 dark:text-slate-300">{order.pickupSlot}</strong> • {order.serviceName}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <a
                    href={`tel:${order.customerPhone}`}
                    className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Call</span>
                  </a>
                  <Link
                    to="/staff/processing"
                    className="px-4 py-2 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] font-bold hover:bg-[#223c50] dark:hover:bg-[#38a081] transition flex items-center gap-1"
                  >
                    <span>Update Status</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#42B895] dark:text-[#0B131B]" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}

