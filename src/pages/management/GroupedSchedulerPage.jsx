import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CalendarPlus, 
  Clock, 
  Truck, 
  Building2, 
  CheckCircle2, 
  Users, 
  Download, 
  ArrowRight,
  ShieldCheck,
  Percent
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export default function GroupedSchedulerPage() {
  const { buildings, orders, showToast } = useApp();
  const [selectedDate, setSelectedDate] = useState('2026-11-05');

  const selectedBuilding = buildings[0]; // Green Glen Palms

  // Grouped batches for today / selected date
  const morningBatchOrders = orders.filter((o) => o.pickupSlot && o.pickupSlot.includes('Morning'));
  const eveningBatchOrders = orders.filter((o) => o.pickupSlot && o.pickupSlot.includes('Evening'));

  const handleExportManifest = (batchName) => {
    showToast(`Exported Courier Routing Manifest for ${batchName}`, 'info');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CalendarPlus className="w-6 h-6 text-amber-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Grouped Apartment Pickup Scheduler</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Group collections by building and time slot to consolidate van dispatches and unlock 10% rebates.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 self-start sm:self-auto">
          <span>Date:</span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent font-bold text-[#172B3A] focus:outline-hidden"
          />
        </div>
      </div>

      {/* Group Batches Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Morning Batch */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-800">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#172B3A]">Morning Collection Batch</h3>
                  <span className="text-xs text-slate-500">07:30 AM - 09:00 AM • Daily Route</span>
                </div>
              </div>

              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                Active Van Assigned
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-400 block font-medium">Scheduled Flats</span>
                <span className="text-xl font-bold text-[#172B3A]">{morningBatchOrders.length + 6} flats</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-400 block font-medium">Collection Van</span>
                <span className="text-xs font-bold text-slate-800">KA-01-MJ-9921</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-400 block font-medium">Discount Level</span>
                <span className="text-xs font-bold text-[#42B895]">10% Group Rebate</span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Morning Batch Progress</span>
                <span className="text-emerald-700">75% Collected</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-[#42B895] rounded-full w-3/4" />
              </div>
            </div>

            <div className="mt-6 space-y-2 text-xs">
              <span className="text-slate-400 font-bold uppercase tracking-wider block">
                Tower Stops on this Round
              </span>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <span>Tower A (Flats 102, 304, 501)</span>
                <span className="text-emerald-700 font-bold">Collected (07:45 AM)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <span>Tower B (Flats 201, 402 [Priya Sharma])</span>
                <span className="text-blue-700 font-bold">Collected (08:15 AM)</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">Route Lead: Ramesh Kumar</span>
            <button
              onClick={() => handleExportManifest('Morning Batch')}
              className="px-4 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] transition flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-[#42B895]" />
              <span>Export Batch Manifest</span>
            </button>
          </div>
        </div>

        {/* Evening Batch */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-blue-50 text-blue-800">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#172B3A]">Evening Collection Batch</h3>
                  <span className="text-xs text-slate-500">06:30 PM - 08:00 PM • Daily Route</span>
                </div>
              </div>

              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                Scheduled (Dispatches 06:15 PM)
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-400 block font-medium">Scheduled Flats</span>
                <span className="text-xl font-bold text-[#172B3A]">8 flats</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-400 block font-medium">Collection Van</span>
                <span className="text-xs font-bold text-slate-800">KA-01-MJ-9921</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-400 block font-medium">Discount Level</span>
                <span className="text-xs font-bold text-[#42B895]">10% Group Rebate</span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Evening Batch Preparation</span>
                <span className="text-slate-500">Pending Departure</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full w-1/5" />
              </div>
            </div>

            <div className="mt-6 space-y-2 text-xs">
              <span className="text-slate-400 font-bold uppercase tracking-wider block">
                Tower Stops Scheduled
              </span>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <span>Tower C (Flats 704, 802)</span>
                <span className="text-slate-600 font-semibold">Scheduled 06:30 PM</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <span>Tower D (Flats 204, 305)</span>
                <span className="text-slate-600 font-semibold">Scheduled 07:15 PM</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">Route Lead: Ramesh Kumar</span>
            <button
              onClick={() => handleExportManifest('Evening Batch')}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Batch Manifest</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

