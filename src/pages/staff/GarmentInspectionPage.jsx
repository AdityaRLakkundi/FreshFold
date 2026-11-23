import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ClipboardCheck, 
  ShieldCheck, 
  Shirt, 
  Search, 
  AlertTriangle, 
  Check, 
  Tag,
  CheckCircle2
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import InspectionModal from '../../components/staff/InspectionModal';

export default function GarmentInspectionPage() {
  const { orders } = useApp();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Garment Intake & Inspection Desk</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Physical garment barcode scanning, piece verification, and stain pre-treatment logging.
          </p>
        </div>

        <div className="text-xs font-bold px-3 py-1.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 self-start sm:self-auto">
          Intake Station 03 • Central Eco-Hub
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrders.map((order) => {
          const isVerified = order.inspectionStatus === 'Verified by Staff';
          return (
            <div
              key={order.id}
              className={`p-6 rounded-3xl border bg-white shadow-xs transition-all flex flex-col justify-between ${
                isVerified ? 'border-emerald-200' : 'border-amber-200 ring-2 ring-amber-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="font-mono text-sm font-black text-[#172B3A]">#{order.id}</span>
                  <StatusBadge status={order.inspectionStatus} size="sm" />
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <p className="font-bold text-sm text-[#172B3A]">{order.customerName}</p>
                  <p className="text-slate-500">{order.serviceName}</p>
                  <p className="font-semibold text-slate-700">
                    Logged Items: {order.totalItemsCount || order.garments?.length || 0} pieces
                  </p>
                  <p className="text-slate-500 italic line-clamp-2 pt-1">
                    "{order.inspectionNotes}"
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400">
                  {order.pickupSlot}
                </span>

                <button
                  onClick={() => setSelectedOrder(order)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    isVerified
                      ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      : 'bg-[#172B3A] text-white hover:bg-[#223c50] shadow-xs'
                  }`}
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-[#42B895]" />
                  <span>{isVerified ? 'Review Passport' : 'Inspect & Verify'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inspection Modal */}
      {selectedOrder && (
        <InspectionModal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          order={selectedOrder}
        />
      )}

    </div>
  );
}

