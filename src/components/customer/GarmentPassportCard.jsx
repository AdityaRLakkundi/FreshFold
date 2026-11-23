import React from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  AlertCircle, 
  Tag, 
  Shirt, 
  Scissors, 
  Info,
  CheckCircle2
} from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export default function GarmentPassportCard({ order }) {
  if (!order || !order.garments) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Passport Header */}
      <div className="p-5 bg-gradient-to-r from-[#172B3A] to-slate-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#42B895]/20 border border-[#42B895]/40 flex items-center justify-center text-[#42B895]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white tracking-wide">Digital Garment Passport™</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#42B895] text-[#172B3A]">
                Protected Intake
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Unique Garment DNA & Intake Integrity Log • Order #{order.id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge status={order.inspectionStatus || 'Awaiting Staff Inspection'} />
        </div>
      </div>

      {/* Verification Notice */}
      <div className="px-5 py-3 bg-[#DDF5E9]/50 border-b border-emerald-100 flex items-center justify-between text-xs text-[#172B3A]">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#42B895] shrink-0" />
          <span>
            <strong>Facility Intake Status:</strong> {order.inspectionNotes || 'Inspected and logged at Bellandur Central Eco-Hub.'}
          </span>
        </div>
        <span className="font-semibold text-slate-600 hidden md:inline">
          Total Items: {order.totalItemsCount || order.garments.reduce((acc, g) => acc + (g.count || 1), 0)} pcs
        </span>
      </div>

      {/* Garments Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-semibold border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Garment Category</th>
              <th className="px-4 py-3.5 text-center">Qty</th>
              <th className="px-4 py-3.5">Color / Attributes</th>
              <th className="px-5 py-3.5">Pre-existing Condition Notes</th>
              <th className="px-5 py-3.5">Special Care Handling</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {order.garments.map((g, idx) => (
              <tr key={g.id || idx} className="hover:bg-slate-50/70 transition">
                <td className="px-5 py-3.5 font-semibold text-[#172B3A]">
                  <div className="flex items-center gap-2">
                    <Shirt className="w-4 h-4 text-slate-400" />
                    <span>{g.type}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-center font-bold text-slate-800">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100">
                    {g.count}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-slate-600">
                  {g.color || 'Standard assortment'}
                </td>
                <td className="px-5 py-3.5">
                  {g.condition ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium">
                      <AlertCircle className="w-3 h-3 text-amber-600 shrink-0" />
                      {g.condition}
                    </span>
                  ) : (
                    <span className="text-slate-400 italic">No stains or damage recorded</span>
                  )}
                </td>
                <td className="px-5 py-3.5 text-slate-700">
                  {g.instructions ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-800 text-xs">
                      <Tag className="w-3 h-3 text-blue-600 shrink-0" />
                      {g.instructions}
                    </span>
                  ) : (
                    <span className="text-slate-400">Standard eco-care</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Special Instructions Footer */}
      {order.specialInstructions && (
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-600">
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-800">Customer Overall Instructions:</strong> {order.specialInstructions}
          </div>
        </div>
      )}
    </div>
  );
}

