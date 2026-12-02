import React, { useMemo } from 'react';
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
import { TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const STATUS_COLORS = {
  Booked: '#f59e0b',
  'Pickup Scheduled': '#3b82f6',
  Collected: '#06b6d4',
  Processing: '#8b5cf6',
  'Ready for Delivery': '#10b981',
  Delivered: '#42B895'
};

export default function AdminAnalyticsCharts() {
  const { orders, buildings, theme } = useApp();
  const isDark = theme === 'dark';

  const buildingRevenueData = useMemo(() => {
    const map = {};
    buildings.forEach((b) => {
      map[b.name] = { name: b.name.split(' ').slice(0, 2).join(' '), revenue: 0, orders: 0 };
    });
    map['Independent'] = { name: 'Independent', revenue: 0, orders: 0 };

    orders.forEach((o) => {
      const key = o.buildingName && map[o.buildingName] ? o.buildingName : 'Independent';
      map[key].revenue += o.totalAmount || 0;
      map[key].orders += 1;
    });

    return Object.values(map);
  }, [orders, buildings]);

  const stageDistribution = useMemo(() => {
    const counts = {};
    orders.forEach((o) => {
      counts[o.status] = (counts[o.status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: STATUS_COLORS[name] || '#42B895'
    }));
  }, [orders]);

  const gridStroke = isDark ? '#1e293b' : '#e2e8f0';
  const tickFill = isDark ? '#94a3b8' : '#64748b';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0f172a' : '#ffffff',
    borderColor: isDark ? '#334155' : '#e2e8f0',
    borderRadius: '12px',
    color: isDark ? '#f8fafc' : '#172B3A',
    fontSize: '12px'
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Revenue & Order Volume by Zone/Society */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4 transition-colors">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#42B895]" />
            <div>
              <h3 className="text-base font-bold text-[#172B3A] dark:text-white">Revenue by Community & Zone</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Live order revenue across societies and independent homes</p>
            </div>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895]">
            Live Billing
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={buildingRevenueData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="name" tick={{ fill: tickFill, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: tickFill, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => [`₹${val}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#42B895" radius={[8, 8, 0, 0]} maxBarSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Live Order Stage Distribution */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4 transition-colors">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <PieChartIcon className="w-4 h-4 text-purple-500" />
          <div>
            <h3 className="text-base font-bold text-[#172B3A] dark:text-white">Workflow Stage Breakdown</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Current distribution of {orders.length} active orders</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stageDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                innerRadius={48}
                outerRadius={76}
                paddingAngle={3}
              >
                {stageDistribution.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
