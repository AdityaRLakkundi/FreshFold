import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { BarChart3, Droplets, Wind, TrendingUp, Sparkles, Building2 } from 'lucide-react';
import PrivacyNoticeBadge from '../../components/management/PrivacyNoticeBadge';

export default function UsageReportsPage() {
  const weeklyVolumeData = [
    { day: 'Mon', kg: 145, orders: 28 },
    { day: 'Tue', kg: 210, orders: 42 },
    { day: 'Wed', kg: 180, orders: 35 },
    { day: 'Thu', kg: 195, orders: 39 },
    { day: 'Fri', kg: 240, orders: 48 },
    { day: 'Sat', kg: 310, orders: 62 },
    { day: 'Sun', kg: 290, orders: 58 },
  ];

  const serviceDistributionData = [
    { name: 'Wash & Steam Iron', value: 45, color: '#42B895' },
    { name: 'Wash & Fold', value: 30, color: '#172B3A' },
    { name: 'Steam Press Only', value: 12, color: '#3b82f6' },
    { name: 'Eco Dry Cleaning', value: 8, color: '#f59e0b' },
    { name: 'Bedsheets & Curtains', value: 5, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-8">
      
      <PrivacyNoticeBadge />

      <div>
        <div className="flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-amber-600" />
          <h2 className="text-2xl font-bold text-[#172B3A]">Community Laundry Analytics & Reports</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Aggregated weekly volume, service preference trends, and verified environmental savings.
        </p>
      </div>

      {/* Summary KPI Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>Monthly Community Load</span>
          </div>
          <p className="text-2xl font-black text-[#172B3A] mt-2">1,570 Kilograms</p>
          <span className="text-xs text-emerald-700 font-bold bg-[#DDF5E9] px-2 py-0.5 rounded-full inline-block mt-1">
            +18% participation vs last month
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
            <Droplets className="w-4 h-4 text-cyan-600" />
            <span>Total Water Conserved</span>
          </div>
          <p className="text-2xl font-black text-[#172B3A] mt-2">13,345 Liters</p>
          <span className="text-xs text-cyan-800 font-medium">8.5 L/kg commercial saving ratio</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
            <Wind className="w-4 h-4 text-emerald-600" />
            <span>Urban Carbon Reduction</span>
          </div>
          <p className="text-2xl font-black text-[#172B3A] mt-2">502 kg CO₂e</p>
          <span className="text-xs text-emerald-700 font-medium">100% EV Van collection fleet</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weekly Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-[#172B3A]">Daily Laundry Volume (Kg)</h3>
              <p className="text-xs text-slate-400">Green Glen Palms aggregate load by day</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
              Peak: Weekend Morning Batch
            </span>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyVolumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#172B3A', borderRadius: '12px', color: '#fff', border: 'none' }}
                  itemStyle={{ color: '#42B895' }}
                />
                <Bar dataKey="kg" fill="#42B895" radius={[6, 6, 0, 0]} name="Laundry Weight (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Service Mix Pie Chart */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-[#172B3A]">Service Category Distribution</h3>
              <p className="text-xs text-slate-400">Resident preference breakdown</p>
            </div>
          </div>

          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {serviceDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}

