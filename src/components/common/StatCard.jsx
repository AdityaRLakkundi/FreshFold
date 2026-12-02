import React from 'react';

export default function StatCard({ title, value, change, icon: Icon, color = 'emerald', subtext }) {
  const colorStyles = {
    emerald: {
      bg: 'bg-[#DDF5E9]/50 dark:bg-emerald-950/40 text-[#172B3A] dark:text-emerald-300',
      iconBg: 'bg-[#42B895]/20 dark:bg-[#42B895]/25 text-[#172B3A] dark:text-[#42B895]',
      border: 'border-emerald-100 dark:border-slate-800 hover:border-[#42B895]/40'
    },
    blue: {
      bg: 'bg-blue-50/50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-300',
      iconBg: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300',
      border: 'border-blue-100 dark:border-slate-800 hover:border-blue-300'
    },
    navy: {
      bg: 'bg-slate-50 dark:bg-slate-800/50 text-[#172B3A] dark:text-slate-200',
      iconBg: 'bg-[#172B3A]/10 dark:bg-slate-700 text-[#172B3A] dark:text-[#42B895]',
      border: 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
    },
    amber: {
      bg: 'bg-amber-50/50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300',
      iconBg: 'bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300',
      border: 'border-amber-100 dark:border-slate-800 hover:border-amber-300'
    }
  };

  const currentTheme = colorStyles[color] || colorStyles.emerald;

  return (
    <div className={`p-5 rounded-2xl bg-white dark:bg-slate-850 border ${currentTheme.border} shadow-xs hover:shadow-md transition-all`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</span>
        {Icon && (
          <div className={`p-2.5 rounded-xl ${currentTheme.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-[#172B3A] dark:text-white">{value}</span>
        {change && (
          <span className="text-xs font-semibold text-[#42B895] bg-[#DDF5E9] dark:bg-[#133328] px-2 py-0.5 rounded-full">
            {change}
          </span>
        )}
      </div>
      {subtext && <p className="mt-1 text-xs text-slate-400 dark:text-slate-400">{subtext}</p>}
    </div>
  );
}

