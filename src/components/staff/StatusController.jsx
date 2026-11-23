import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckCircle2, 
  ArrowRight, 
  Truck, 
  Sparkles, 
  PackageCheck, 
  ClipboardCheck, 
  Check, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export default function StatusController({ order, onProcessed }) {
  const { updateOrderStatus } = useApp();
  const [selectedStage, setSelectedStage] = useState(order.status);
  const [subStage, setSubStage] = useState(order.processingSubStage || '');
  const [staffNote, setStaffNote] = useState('');

  const stages = [
    { label: 'Booked', step: 1 },
    { label: 'Pickup Scheduled', step: 2 },
    { label: 'Collected', step: 3, subOptions: ['Picked up from resident door', 'Collected from apartment lobby desk'] },
    { label: 'Processing', step: 4, subOptions: ['Received at facility', 'Washing cycle underway', 'Drying in low-heat drum', 'Ironing and Folding'] },
    { label: 'Ready for Delivery', step: 5, subOptions: ['Quality check passed, bagged', 'Loaded onto EV route vehicle'] },
    { label: 'Delivered', step: 6, subOptions: ['Handover completed to resident', 'Delivered to resident security with OTP'] },
  ];

  const handleUpdate = () => {
    updateOrderStatus(order.id, selectedStage, subStage, staffNote);
    if (onProcessed) onProcessed();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <span className="text-xs uppercase font-bold text-slate-400">Order Stage Controller</span>
          <h4 className="text-base font-bold text-[#172B3A] mt-0.5">
            Order #{order.id} — {order.customerName}
          </h4>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Advance Order Status
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {stages.map((st) => {
            const isCurrent = selectedStage === st.label;
            return (
              <button
                key={st.label}
                type="button"
                onClick={() => {
                  setSelectedStage(st.label);
                  if (st.subOptions && st.subOptions.length > 0) {
                    setSubStage(st.subOptions[0]);
                  } else {
                    setSubStage('');
                  }
                }}
                className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition ${
                  isCurrent
                    ? 'border-[#172B3A] bg-[#172B3A] text-white shadow-xs'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{st.label}</span>
                  {isCurrent && <Check className="w-3.5 h-3.5 text-[#42B895]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Substage selection */}
      {selectedStage === 'Processing' && (
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Facility Operational Sub-stage
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {['Received at facility', 'Washing', 'Drying', 'Ironing and Folding'].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubStage(sub)}
                className={`p-2 rounded-lg border font-medium text-left ${
                  subStage === sub
                    ? 'border-[#42B895] bg-[#DDF5E9] text-[#172B3A] font-bold'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Staff note field */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
          Staff Operational Log Note
        </label>
        <input
          type="text"
          value={staffNote}
          onChange={(e) => setStaffNote(e.target.value)}
          placeholder="e.g. Scanned into Bay 3, verified by Ramesh..."
          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
        />
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={handleUpdate}
          className="px-5 py-2.5 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#172B3A] font-bold text-xs shadow-sm transition flex items-center gap-1.5"
        >
          <span>Save & Notify Resident</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

