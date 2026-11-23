import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Save, RotateCcw, ShieldCheck, Leaf, Percent, Bell } from 'lucide-react';

export default function SystemSettingsPage() {
  const { resetData, showToast } = useApp();

  const [communityDiscountPct, setCommunityDiscountPct] = useState(10);
  const [waterSavingRatio, setWaterSavingRatio] = useState(8.5);
  const [carbonOffsetRatio, setCarbonOffsetRatio] = useState(0.32);
  const [expressMultiplier, setExpressMultiplier] = useState(1.4);
  const [autoBarcodeScan, setAutoBarcodeScan] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    showToast('System configuration saved successfully!', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <div className="flex items-center gap-2">
          <Settings className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-[#172B3A]">System Settings & Global Parameters</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Tune logistics parameters, eco calculation coefficients, and reset prototype sandbox data.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Apartment Community Rates */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#172B3A] pb-2 border-b border-slate-100 flex items-center gap-2">
            <Percent className="w-4 h-4 text-[#42B895]" />
            Community Discount & Express Pricing Rules
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Apartment Group Discount (%)
              </label>
              <input
                type="number"
                min="0"
                max="30"
                value={communityDiscountPct}
                onChange={(e) => setCommunityDiscountPct(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Applied to all registered societies</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Express 6-Hour Rush Multiplier
              </label>
              <input
                type="number"
                step="0.1"
                min="1.0"
                max="2.5"
                value={expressMultiplier}
                onChange={(e) => setExpressMultiplier(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">1.4 = +40% premium surcharge</span>
            </div>
          </div>
        </div>

        {/* Eco Formula Settings */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#172B3A] pb-2 border-b border-slate-100 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-[#42B895]" />
            Environmental Impact Model Constants
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Water Savings Constant (Liters per kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={waterSavingRatio}
                onChange={(e) => setWaterSavingRatio(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Commercial reuse baseline vs 15L home washer</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Carbon Averted (kg CO₂e per kg clothes)
              </label>
              <input
                type="number"
                step="0.01"
                value={carbonOffsetRatio}
                onChange={(e) => setCarbonOffsetRatio(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Electric van routing efficiency factor</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={resetData}
            className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Data to Initial State</span>
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] shadow-md transition flex items-center gap-1.5"
          >
            <Save className="w-4 h-4 text-[#42B895]" />
            <span>Save System Parameters</span>
          </button>
        </div>
      </form>
    </div>
  );
}

