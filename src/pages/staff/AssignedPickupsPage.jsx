import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Truck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Check, 
  Clock, 
  Building2, 
  Scale, 
  ShieldCheck,
  Search
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';

export default function AssignedPickupsPage() {
  const { orders, updateOrderStatus, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [selectedPickup, setSelectedPickup] = useState(null);
  const [scaleWeight, setScaleWeight] = useState(4.5);
  const [bagCount, setBagCount] = useState(1);
  const [pickupNote, setPickupNote] = useState('Collected from resident door. Sealed with RFID tag.');

  // Pickups are orders that are Booked, Scheduled, or Collected
  const pickupList = orders.filter((o) => {
    const isPickupStage = o.status === 'Booked' || o.status === 'Pickup Scheduled' || o.status === 'Collected';
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      (o.fullAddress && o.fullAddress.toLowerCase().includes(search.toLowerCase()));
    return isPickupStage && matchesSearch;
  });

  const handleConfirmCollection = () => {
    if (!selectedPickup) return;
    updateOrderStatus(
      selectedPickup.id,
      'Collected',
      'Received by driver',
      `Doorstep weight verified at ${scaleWeight} kg (${bagCount} bags). ${pickupNote}`
    );
    setSelectedPickup(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Truck className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Assigned Collection Route</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Doorstep pickup tasks grouped by apartment tower and time slot.
          </p>
        </div>

        <div className="text-xs font-bold px-3 py-1.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 self-start sm:self-auto">
          Route KA-01-MJ-9921 • Bellandur Cluster
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Filter pickups by Order ID, Resident Name, or Flat #..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-xs sm:text-sm focus:outline-hidden"
        />
      </div>

      {/* Pickup Cards */}
      {pickupList.length === 0 ? (
        <EmptyState
          title="No pending pickups"
          description="All scheduled pickups on this route have been collected."
        />
      ) : (
        <div className="space-y-4">
          {pickupList.map((order) => {
            const isCollected = order.status === 'Collected';
            return (
              <div
                key={order.id}
                className={`p-6 rounded-3xl border transition-all bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                  isCollected
                    ? 'border-emerald-200 bg-emerald-50/10'
                    : 'border-slate-200 shadow-xs hover:border-blue-300'
                }`}
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-black text-sm text-[#172B3A]">#{order.id}</span>
                    <StatusBadge status={order.status} />
                    <span className="text-xs font-bold text-slate-700">{order.serviceName}</span>
                    {order.tower && (
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800">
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
                    <p className="flex items-center gap-1.5 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Scheduled Slot: <strong>{order.pickupSlot}</strong> ({order.pickupDate})</span>
                    </p>
                  </div>

                  {order.specialInstructions && (
                    <div className="p-2.5 rounded-xl bg-amber-50 text-amber-900 text-xs border border-amber-200">
                      <strong>Resident Note:</strong> {order.specialInstructions}
                    </div>
                  )}
                </div>

                <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-left lg:text-right">
                    <span className="text-xs text-slate-400 block font-medium">Garments Logged</span>
                    <span className="text-sm font-bold text-[#172B3A]">
                      {order.totalItemsCount || order.garments?.length || 0} pcs (~{order.totalEstimatedWeightKg || 4.5} kg)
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

                    {!isCollected ? (
                      <button
                        onClick={() => setSelectedPickup(order)}
                        className="px-4 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] shadow-sm transition flex items-center gap-1.5"
                      >
                        <Scale className="w-3.5 h-3.5 text-[#42B895]" />
                        <span>Weigh & Collect</span>
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-emerald-700 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#42B895]" />
                        Collected & Tagged
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Doorstep Weight & Collection Modal */}
      {selectedPickup && (
        <Modal
          isOpen={!!selectedPickup}
          onClose={() => setSelectedPickup(null)}
          title={`Doorstep Weigh & Seal — Order #${selectedPickup.id}`}
        >
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900">
              Confirm doorstep weight using your calibrated hanging digital scale before leaving the resident flat.
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Actual Hanging Scale Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                value={scaleWeight}
                onChange={(e) => setScaleWeight(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-bold rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Number of Bags Handed Over
              </label>
              <input
                type="number"
                min="1"
                value={bagCount}
                onChange={(e) => setBagCount(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-bold rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Field Courier Intake Notes
              </label>
              <textarea
                rows="2"
                value={pickupNote}
                onChange={(e) => setPickupNote(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedPickup(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmCollection}
                className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#172B3A] text-xs font-bold flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Confirm Doorstep Collection</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
}

