import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  ArrowLeft, 
  Package, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Phone, 
  AlertCircle, 
  Receipt, 
  CheckCircle2,
  HelpCircle,
  Truck
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import OrderTimeline from '../../components/customer/OrderTimeline';
import GarmentPassportCard from '../../components/customer/GarmentPassportCard';
import EcoImpactCard from '../../components/customer/EcoImpactCard';

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const { orders } = useApp();

  // Find order or default to first order
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="text-center py-20 space-y-4">
        <h3 className="text-xl font-bold">Order not found</h3>
        <Link to="/customer/orders" className="text-sm font-bold text-[#42B895] hover:underline">
          Return to My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/customer/orders"
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
            aria-label="Back to orders"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-[#172B3A]">Order #{order.id}</h2>
              <StatusBadge status={order.status} size="md" />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Booked on {order.createdAt} • {order.serviceName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/customer/complaints"
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>Report Garment Issue</span>
          </Link>
          <Link
            to="/customer/invoices"
            className="px-4 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] transition flex items-center gap-1.5 shadow-xs"
          >
            <Receipt className="w-3.5 h-3.5 text-[#42B895]" />
            <span>View Receipt</span>
          </Link>
        </div>
      </div>

      {/* Visual Live Progression Timeline */}
      <OrderTimeline order={order} />

      {/* Grid: Garment Passport & Order Specifics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Garment Passport (Feature 2) */}
        <div className="lg:col-span-8 space-y-6">
          <GarmentPassportCard order={order} />

          {/* Eco Impact Summary */}
          <EcoImpactCard metrics={order.ecoMetrics} totalWeightKg={order.totalEstimatedWeightKg} />
        </div>

        {/* Right: Courier & Address specifics */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Driver Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Assigned Field Courier
            </span>

            <div className="flex items-center gap-3 pt-1">
              <div className="w-12 h-12 rounded-2xl bg-[#172B3A] text-[#42B895] flex items-center justify-center font-bold text-base shadow-xs">
                RK
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-[#172B3A] truncate">{order.assignedStaff}</h4>
                <p className="text-xs text-slate-500">Route Executive • Electric Van</p>
              </div>
            </div>

            <a
              href={`tel:${order.staffPhone}`}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Call Courier ({order.staffPhone})</span>
            </a>
          </div>

          {/* Pickup Address & Details */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 text-xs">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Collection Details
            </span>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block font-medium">Pickup & Delivery Address:</span>
                  <p className="font-bold text-[#172B3A] mt-0.5">{order.fullAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block font-medium">Pickup Slot:</span>
                  <p className="font-bold text-[#172B3A] mt-0.5">{order.pickupDate} ({order.pickupSlot})</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Receipt className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block font-medium">Billing Total:</span>
                  <p className="font-bold text-[#172B3A] mt-0.5">
                    ₹{order.totalAmount} ({order.paymentStatus})
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

