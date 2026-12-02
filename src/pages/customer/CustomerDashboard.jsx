import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  CalendarPlus, 
  Package, 
  Droplets, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Truck, 
  Building2, 
  Leaf, 
  Sparkles,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import EcoImpactCard from '../../components/customer/EcoImpactCard';

export default function CustomerDashboard() {
  const { currentUser, orders } = useApp();
  const navigate = useNavigate();

  // Find customer's active orders (status !== 'Delivered')
  const activeOrders = orders.filter((o) => o.status !== 'Delivered');
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered');
  const nextOrder = activeOrders[0];

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#172B3A] via-slate-900 to-[#172B3A] rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#42B895]/20 border border-[#42B895]/40 text-[#42B895] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>{currentUser?.buildingName || 'Green Glen Palms'} • Flat {currentUser?.flatNumber || '402'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, {currentUser?.name || 'Priya'}! 👋
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Your community van slot is active. Schedule a pickup or track your garments through the Digital Garment Passport.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              to="/customer/book"
              className="px-6 py-3.5 rounded-2xl bg-[#42B895] text-[#172B3A] font-extrabold text-sm hover:bg-[#379e7f] shadow-lg transition flex items-center justify-center gap-2 group"
            >
              <CalendarPlus className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Book a Pickup</span>
            </Link>
          </div>
        </div>

        {/* Subtle decorative circles */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-[#42B895]/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active In-Care Orders"
          value={activeOrders.length}
          change={activeOrders.length > 0 ? 'Live in facility' : 'All clear'}
          icon={Package}
          color="emerald"
          subtext="Track step-by-step progress"
        />
        <StatCard
          title="Water Conserved"
          value={`${currentUser?.ecoSavings?.waterSaved || 380} L`}
          change="+42L this week"
          icon={Droplets}
          color="blue"
          subtext="Via Freshfold micro-filtration"
        />
        <StatCard
          title="Community Pass"
          value="Active 10% Off"
          icon={Building2}
          color="amber"
          subtext="Green Glen Palms resident rebate"
        />
        <StatCard
          title="Garment Passport"
          value="100% Verified"
          icon={ShieldCheck}
          color="navy"
          subtext="Zero disputed garment losses"
        />
      </div>

      {/* Next Pickup or Active Order Highlight */}
      {nextOrder ? (
        <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
            <div>
              <span className="text-xs uppercase font-bold text-[#42B895] tracking-wider">
                Current Priority Order
              </span>
              <h3 className="text-xl font-bold text-[#172B3A] dark:text-white mt-0.5">
                Order #{nextOrder.id} — {nextOrder.serviceName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Pickup Slot: <strong className="text-slate-700 dark:text-slate-200">{nextOrder.pickupSlot}</strong> • Expected Return:{' '}
                <strong className="text-emerald-700 dark:text-emerald-400">{nextOrder.estimatedDelivery}</strong>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <StatusBadge status={nextOrder.status} size="lg" />
              <Link
                to={`/customer/orders/${nextOrder.id}`}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-[#172B3A] dark:text-white transition flex items-center gap-1.5"
              >
                <span>Live Tracker</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Quick status progress meter */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-semibold block">Stage Sub-task</span>
              <p className="text-sm font-bold text-[#172B3A] dark:text-white mt-1">
                {nextOrder.processingSubStage || 'Intake Verified'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {nextOrder.assignedStaff} (Driver)
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-semibold block">Digital Passport Intake</span>
              <p className="text-sm font-bold text-emerald-800 dark:text-emerald-400 mt-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#42B895]" />
                {nextOrder.inspectionStatus}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {nextOrder.totalItemsCount || 12} garments verified
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-semibold block">Payable Balance</span>
              <p className="text-sm font-bold text-[#172B3A] dark:text-white mt-1">
                ₹{nextOrder.totalAmount}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {nextOrder.paymentStatus}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <EcoImpactCard metrics={nextOrder.ecoMetrics} totalWeightKg={nextOrder.totalEstimatedWeightKg} />
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4 transition-colors">
          <div className="w-14 h-14 rounded-2xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] flex items-center justify-center mx-auto">
            <Package className="w-7 h-7 text-[#42B895]" />
          </div>
          <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">No Active Orders in Progress</h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Have a pile of laundry ready? Book before 09:00 AM to catch today's morning collection van at Green Glen Palms.
          </p>
          <Link
            to="/customer/book"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] text-xs font-bold hover:bg-[#223c50] shadow-sm transition"
          >
            <CalendarPlus className="w-4 h-4 text-[#42B895] dark:text-[#0B131B]" />
            <span>Book a New Pickup</span>
          </Link>
        </div>
      )}

      {/* Recent Completed Orders Table */}
      <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-4 transition-colors">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">Recent Order History</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Access previous invoices, garment passports, and re-order</p>
          </div>
          <Link
            to="/customer/orders"
            className="text-xs font-bold text-[#42B895] hover:underline flex items-center gap-1"
          >
            <span>View All Orders ({orders.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Pickup Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.slice(0, 4).map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-bold text-[#172B3A]">#{o.id}</td>
                  <td className="px-4 py-3.5 text-slate-700">{o.serviceName}</td>
                  <td className="px-4 py-3.5 text-slate-500">{o.pickupDate}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={o.status} size="sm" />
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#172B3A]">₹{o.totalAmount}</td>
                  <td className="px-4 py-3.5 text-right">
                    <Link
                      to={`/customer/orders/${o.id}`}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#172B3A] transition"
                    >
                      View Details
                    </Link>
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

