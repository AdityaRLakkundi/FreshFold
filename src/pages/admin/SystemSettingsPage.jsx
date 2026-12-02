import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Save, RotateCcw, Leaf, Percent, ShieldCheck } from 'lucide-react';

export default function SystemSettingsPage() {
  const { systemSettings, updateSystemSettings, resetData } = useApp();

  const [communityDiscountPct, setCommunityDiscountPct] = useState(systemSettings.communityDiscountPct);
  const [waterSavingRatio, setWaterSavingRatio] = useState(systemSettings.waterSavingRatio);
  const [carbonOffsetRatio, setCarbonOffsetRatio] = useState(systemSettings.carbonOffsetRatio);
  const [expressMultiplier, setExpressMultiplier] = useState(systemSettings.expressMultiplier);
  const [autoBarcodeScan, setAutoBarcodeScan] = useState(systemSettings.autoBarcodeScan);

  useEffect(() => {
    setCommunityDiscountPct(systemSettings.communityDiscountPct);
    setWaterSavingRatio(systemSettings.waterSavingRatio);
    setCarbonOffsetRatio(systemSettings.carbonOffsetRatio);
    setExpressMultiplier(systemSettings.expressMultiplier);
    setAutoBarcodeScan(systemSettings.autoBarcodeScan);
  }, [systemSettings]);

  const handleSave = (e) => {
    e.preventDefault();
    updateSystemSettings({
      communityDiscountPct: Number(communityDiscountPct),
      waterSavingRatio: Number(waterSavingRatio),
      carbonOffsetRatio: Number(carbonOffsetRatio),
      expressMultiplier: Number(expressMultiplier),
      autoBarcodeScan: Boolean(autoBarcodeScan)
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <div className="flex items-center gap-2">
          <Settings className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          <h2 className="text-2xl font-bold text-[#172B3A] dark:text-white">System Settings & Global Parameters</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Tune logistics parameters, eco calculation coefficients, and reset sample operational data.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Apartment Community Rates */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <h3 className="text-sm font-bold text-[#172B3A] dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <Percent className="w-4 h-4 text-[#42B895]" />
            Community Discount & Express Pricing Rules
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Apartment Group Discount (%)
              </label>
              <input
                type="number"
                min="0"
                max="30"
                value={communityDiscountPct}
                onChange={(e) => setCommunityDiscountPct(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Applied to all registered societies</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Express 6-Hour Rush Multiplier
              </label>
              <input
                type="number"
                step="0.1"
                min="1.0"
                max="2.5"
                value={expressMultiplier}
                onChange={(e) => setExpressMultiplier(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">1.4 = +40% premium surcharge</span>
            </div>
          </div>
        </div>

        {/* Eco Formula Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
          <h3 className="text-sm font-bold text-[#172B3A] dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-[#42B895]" />
            Environmental Impact & Intake Automation
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Water Savings Constant (Liters per kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={waterSavingRatio}
                onChange={(e) => setWaterSavingRatio(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Commercial reuse baseline vs 15L home washer</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Carbon Averted (kg CO₂e per kg clothes)
              </label>
              <input
                type="number"
                step="0.01"
                value={carbonOffsetRatio}
                onChange={(e) => setCarbonOffsetRatio(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Electric van routing efficiency factor</span>
            </div>
          </div>

          <label className="flex items-center gap-2.5 pt-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoBarcodeScan}
              onChange={(e) => setAutoBarcodeScan(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-[#42B895] focus:ring-[#42B895]"
            />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#42B895]" />
              Enforce Digital Garment Passport barcode scan at intake desk
            </span>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={resetData}
            className="px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Data to Initial State</span>
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] text-xs font-bold hover:bg-[#223c50] dark:hover:bg-[#38a081] shadow-md transition flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#42B895] dark:text-[#0B131B]" />
            <span>Save System Parameters</span>
          </button>
        </div>
      </form>
    </div>
  );
}
