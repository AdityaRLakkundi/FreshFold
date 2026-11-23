import React from 'react';
import { PackageOpen } from 'lucide-react';

export default function EmptyState({ 
  icon: Icon = PackageOpen, 
  title = 'No items found', 
  description = 'There are no records matching your current filter.',
  actionLabel,
  onAction
}) {
  return (
    <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-slate-200 bg-white/50">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF5E9] text-[#172B3A]">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#172B3A]">{title}</h3>
      <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <button
            onClick={onAction}
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-xl text-white bg-[#172B3A] hover:bg-[#223c50] shadow-sm transition"
          >
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}

