import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Package, 
  Search, 
  CalendarPlus, 
  ChevronRight, 
  Clock, 
  Truck, 
  ShieldCheck, 
  AlertCircle 
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';

export default function MyOrdersPage() {
  const { orders } = useApp();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && order.status !== 'Delivered') ||
      (filter === 'delivered' && order.status === 'Delivered');

    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.serviceName.toLowerCase().includes(search.toLowerCase()) ||
      (order.buildingName && order.buildingName.toLowerCase().includes(search.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#172B3A]">My Laundry Orders</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            View live status, Digital Garment Passports, and invoices for all your bookings.
          </p>
        </div>

        <Link
          to="/customer/book"
          className="px-5 py-2.5 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] shadow-sm transition flex items-center gap-2 self-start sm:self-auto"
        >
          <CalendarPlus className="w-4 h-4 text-[#42B895]" />
          <span>Book New Pickup</span>
        </Link>
      </div>

      {/* Controls Bar: Search & Filter Tabs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by Order ID or Service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'all', label: 'All Orders', count: orders.length },
            { id: 'active', label: 'Active In-Progress', count: orders.filter((o) => o.status !== 'Delivered').length },
            { id: 'delivered', label: 'Delivered', count: orders.filter((o) => o.status === 'Delivered').length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                filter === tab.id
                  ? 'bg-[#172B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                filter === tab.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Order Cards List */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          title="No orders found"
          description="We couldn't find any orders matching your criteria."
          actionLabel="Book a Pickup"
          onAction={() => {}}
        />
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Order Info */}
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-base font-black text-[#172B3A]">#{order.id}</span>
                  <StatusBadge status={order.status} />
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                    {order.serviceName}
                  </span>
                  {order.isGroupedSlot && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Apartment Group Slot (10% Off)
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600 pt-1">
                  <div>
                    <span className="text-slate-400 block font-medium">Pickup Date & Slot</span>
                    <strong className="text-slate-800">{order.pickupDate} ({order.pickupSlot})</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Garment Passport</span>
                    <strong className="text-slate-800 flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#42B895]" />
                      {order.totalItemsCount || order.garments?.length || 0} garments logged
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Estimated Delivery</span>
                    <strong className="text-emerald-700">{order.estimatedDelivery}</strong>
                  </div>
                </div>

                {order.processingSubStage && (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs flex items-center gap-2 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Operational Sub-stage: <strong className="text-[#172B3A]">{order.processingSubStage}</strong></span>
                  </div>
                )}
              </div>

              {/* Price & Actions */}
              <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100 gap-3 shrink-0">
                <div className="text-left lg:text-right">
                  <span className="text-xs text-slate-400 block font-medium">Total Bill</span>
                  <span className="text-2xl font-black text-[#172B3A]">₹{order.totalAmount}</span>
                  <span className="block text-[11px] font-semibold text-slate-500">{order.paymentStatus}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/customer/orders/${order.id}`}
                    className="px-4 py-2.5 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] transition flex items-center gap-1.5 shadow-xs"
                  >
                    <span>Track Live</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#42B895]" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

