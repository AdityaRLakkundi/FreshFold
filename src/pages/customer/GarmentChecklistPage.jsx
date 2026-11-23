import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Search, 
  Shirt, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Tag, 
  Filter,
  Package
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import GarmentPassportCard from '../../components/customer/GarmentPassportCard';

export default function GarmentChecklistPage() {
  const { orders } = useApp();
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || '');

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#42B895]" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Digital Garment Passports™</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Individual item records, condition checks, and intake verification stamps for all your wardrobe bags.
          </p>
        </div>

        {/* Order Selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs text-slate-500 font-semibold">Select Order:</span>
          <select
            value={selectedOrderId}
            onChange={(e) => setSelectedOrderId(e.target.value)}
            className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-white text-[#172B3A] shadow-2xs"
          >
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                #{o.id} — {o.serviceName} ({o.status})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Selected Passport */}
      {selectedOrder ? (
        <div className="space-y-6">
          <GarmentPassportCard order={selectedOrder} />

          {/* Verification Protocol explanation */}
          <div className="p-5 rounded-2xl bg-[#DDF5E9]/50 border border-emerald-200/80 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#172B3A]">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#42B895] shrink-0 mt-0.5" />
              <div>
                <strong>Step 1: Doorstep Intake:</strong> Driver counts the garments with you and seals your tamper-evident Freshfold laundry bag.
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#42B895] shrink-0 mt-0.5" />
              <div>
                <strong>Step 2: Facility Camera Scan:</strong> Technicians inspect collars, cuffs, and hemlines for pre-existing stains under color-neutral lighting.
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#42B895] shrink-0 mt-0.5" />
              <div>
                <strong>Step 3: Passport Seal:</strong> Any discrepancies trigger an instant push alert, safeguarding against accidental losses.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 text-slate-400 text-sm">
          No orders available to display garment checklist.
        </div>
      )}

    </div>
  );
}

