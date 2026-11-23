import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Layers, Search, Sparkles, Filter, ChevronRight, ShieldCheck } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import StatusController from '../../components/staff/StatusController';

export default function OrderProcessingPage() {
  const { orders } = useApp();
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || '');
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  const activeOrder = orders.find((o) => o.id === selectedOrderId) || filteredOrders[0];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Layers className="w-6 h-6 text-teal-600" />
          <h2 className="text-2xl font-bold text-[#172B3A]">Facility Processing Console</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Step orders through intake, eco wash cycles, low-heat drying, steam pressing, and dispatch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Orders Queue to Select */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="text-sm font-bold text-[#172B3A]">Facility Intake Queue</h3>
            <span className="text-xs text-slate-400 font-semibold">{filteredOrders.length} Orders</span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by ID or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:outline-hidden"
            />
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {filteredOrders.map((o) => {
              const isSelected = activeOrder?.id === o.id;
              return (
                <div
                  key={o.id}
                  onClick={() => setSelectedOrderId(o.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between gap-3 text-xs ${
                    isSelected
                      ? 'border-[#172B3A] bg-[#172B3A] text-white shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">#{o.id}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isSelected ? 'bg-slate-700 text-[#42B895]' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {o.status}
                      </span>
                    </div>
                    <p className={`mt-1 font-medium truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {o.customerName} • {o.serviceName}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-[#42B895]' : 'text-slate-400'}`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Stage Controller Component */}
        <div className="lg:col-span-7 space-y-6">
          {activeOrder ? (
            <StatusController order={activeOrder} onProcessed={() => {}} />
          ) : (
            <div className="text-center py-20 text-slate-400">Select an order to update</div>
          )}
        </div>

      </div>

    </div>
  );
}

