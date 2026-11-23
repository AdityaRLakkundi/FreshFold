import React from 'react';

export default function StatCard({ title, value, change, icon: Icon, color = 'emerald', subtext }) {
  const colorStyles = {
    emerald: {
      bg: 'bg-[#DDF5E9]/50 text-[#172B3A]',
      iconBg: 'bg-[#42B895]/20 text-[#172B3A]',
      border: 'border-emerald-100 hover:border-[#42B895]/40'
    },
    blue: {
      bg: 'bg-blue-50/50 text-blue-900',
      iconBg: 'bg-blue-100 text-blue-700',
      border: 'border-blue-100 hover:border-blue-300'
    },
    navy: {
      bg: 'bg-slate-50 text-[#172B3A]',
      iconBg: 'bg-[#172B3A]/10 text-[#172B3A]',
      border: 'border-slate-200 hover:border-slate-300'
    },
    amber: {
      bg: 'bg-amber-50/50 text-amber-900',
      iconBg: 'bg-amber-100 text-amber-800',
      border: 'border-amber-100 hover:border-amber-300'
    }
  };

  const currentTheme = colorStyles[color] || colorStyles.emerald;

  return (
    <div className={`p-5 rounded-2xl bg-white border ${currentTheme.border} shadow-xs hover:shadow-md transition-all`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{title}</span>
        {Icon && (
          <div className={`p-2.5 rounded-xl ${currentTheme.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-[#172B3A]">{value}</span>
        {change && (
          <span className="text-xs font-semibold text-[#42B895] bg-[#DDF5E9] px-2 py-0.5 rounded-full">
            {change}
          </span>
        )}
      </div>
      {subtext && <p className="mt-1 text-xs text-slate-400">{subtext}</p>}
    </div>
  );
}

