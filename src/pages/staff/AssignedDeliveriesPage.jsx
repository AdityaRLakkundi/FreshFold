import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  PackageCheck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Check, 
  ShieldCheck,
  Search
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';

export default function AssignedDeliveriesPage() {
  const { orders, updateOrderStatus, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [otpCode, setOtpCode] = useState('4821');
  const [handoverNote, setHandoverNote] = useState('Handed over in pristine Freshfold breathable garment bags on hangers.');

  const deliveryList = orders.filter((o) => {
    const isDeliveryStage = o.status === 'Ready for Delivery' || o.status === 'Delivered';
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      (o.fullAddress && o.fullAddress.toLowerCase().includes(search.toLowerCase()));
    return isDeliveryStage && matchesSearch;
  });

  const handleConfirmHandover = () => {
    if (!selectedDelivery) return;
    updateOrderStatus(
      selectedDelivery.id,
      'Delivered',
      'Completed',
      `Delivered to resident at door. Handover OTP verified. ${handoverNote}`
    );
    setSelectedDelivery(null);
    showToast(`Order #${selectedDelivery.id} marked as Delivered!`, 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <PackageCheck className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Assigned Deliveries Queue</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Processed garments ready for return handover to apartment flats and households.
          </p>
        </div>

        <div className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto">
          Evening Drop-off Route Active
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Filter deliveries by Order ID, Resident Name, Flat #..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-xs sm:text-sm focus:outline-hidden"
        />
      </div>

      {/* Deliveries List */}
      {deliveryList.length === 0 ? (
        <EmptyState
          title="No active deliveries in queue"
          description="Orders currently being processed will appear here once quality check is complete."
        />
      ) : (
        <div className="space-y-4">
          {deliveryList.map((order) => {
            const isDelivered = order.status === 'Delivered';
            return (
              <div
                key={order.id}
                className={`p-6 rounded-3xl border transition-all bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                  isDelivered ? 'border-slate-200 bg-slate-50/50 opacity-90' : 'border-emerald-300 shadow-sm'
                }`}
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-black text-sm text-[#172B3A]">#{order.id}</span>
                    <StatusBadge status={order.status} />
                    <span className="text-xs font-bold text-slate-700">{order.serviceName}</span>
                    {order.tower && (
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800">
                        {order.buildingName} • {order.tower} - Flat {order.flatNumber}
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p className="font-semibold text-slate-800">
                      Resident: {order.customerName} ({order.customerPhone})
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{order.fullAddress}</span>
                    </p>
                    <p className="text-slate-400">
                      Total Collectible Balance: <strong className="text-slate-900">₹{order.totalAmount}</strong> ({order.paymentStatus})
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-left lg:text-right">
                    <span className="text-xs text-slate-400 block font-medium">Garments Packaged</span>
                    <span className="text-sm font-bold text-[#172B3A]">
                      {order.totalItemsCount || 12} pcs on hangers / folded
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${order.customerPhone}`}
                      className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Call</span>
                    </a>

                    {!isDelivered ? (
                      <button
                        onClick={() => setSelectedDelivery(order)}
                        className="px-4 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#172B3A] text-xs font-bold shadow-sm transition flex items-center gap-1.5"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Confirm Handover</span>
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-slate-500 px-3 py-1.5 rounded-xl bg-slate-100 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#42B895]" />
                        Completed & Handed Over
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Handover Modal */}
      {selectedDelivery && (
        <Modal
          isOpen={!!selectedDelivery}
          onClose={() => setSelectedDelivery(null)}
          title={`Delivery Handover — Order #${selectedDelivery.id}`}
        >
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900">
              Confirm handover with the resident. Verify payment collection of ₹{selectedDelivery.totalAmount} if marked pending.
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Resident Handover OTP Verification
              </label>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="4-digit OTP"
                className="w-full px-3 py-2 text-sm font-bold rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Handover Notes / Recipient Name
              </label>
              <textarea
                rows="2"
                value={handoverNote}
                onChange={(e) => setHandoverNote(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedDelivery(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmHandover}
                className="px-5 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 text-[#42B895] stroke-[3]" />
                <span>Sign Off Handover</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
}

