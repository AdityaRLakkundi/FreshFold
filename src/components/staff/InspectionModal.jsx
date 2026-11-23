import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Check, AlertTriangle, Shirt, Camera } from 'lucide-react';
import Modal from '../common/Modal';

export default function InspectionModal({ isOpen, onClose, order }) {
  const { updateGarmentInspection } = useApp();
  const [inspectionNotes, setInspectionNotes] = useState(
    order?.inspectionNotes || 'All garments counted and physical condition matched with digital passport.'
  );
  const [garments, setGarments] = useState(order?.garments || []);

  if (!order) return null;

  const handleUpdateItemCondition = (index, newCondition) => {
    const updated = [...garments];
    updated[index] = { ...updated[index], condition: newCondition };
    setGarments(updated);
  };

  const handleApprove = () => {
    updateGarmentInspection(order.id, inspectionNotes, garments);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Intake Inspection Desk — Order #${order.id}`} maxWidth="max-w-2xl">
      <div className="space-y-5">
        <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex items-center gap-3 text-xs text-blue-900">
          <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
          <div>
            <strong>Garment Intake Protocol:</strong> Verify item counts, record any loose buttons or pre-existing stains, and sign off to prevent liability disputes.
          </div>
        </div>

        {/* Garment list review */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Garment Items Checklist ({garments.length} records)
          </h4>

          {garments.map((g, idx) => (
            <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Shirt className="w-4 h-4 text-slate-500" />
                  <span className="font-bold text-sm text-[#172B3A]">{g.type}</span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold">
                    {g.count} pcs
                  </span>
                </div>
                <p className="text-slate-500 mt-0.5">Reported: {g.color || 'No color note'}</p>
              </div>

              <div className="w-full sm:w-60">
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                  Intake Condition Check
                </label>
                <input
                  type="text"
                  value={g.condition || ''}
                  onChange={(e) => handleUpdateItemCondition(idx, e.target.value)}
                  placeholder="e.g. Good / Pre-existing stain noted"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Inspection Staff notes */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Intake Officer Verification Sign-Off
          </label>
          <textarea
            rows="3"
            value={inspectionNotes}
            onChange={(e) => setInspectionNotes(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 text-xs font-semibold hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApprove}
            className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#172B3A] font-bold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Verify & Seal Passport</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}

