import React from 'react';
import { ShieldCheck, Lock, EyeOff } from 'lucide-react';

export default function PrivacyNoticeBadge() {
  return (
    <div className="p-3.5 rounded-xl bg-slate-900 text-slate-200 border border-slate-800 text-xs flex items-center justify-between gap-3 shadow-xs">
      <div className="flex items-center gap-2.5">
        <div className="p-1.5 rounded-lg bg-[#42B895]/20 text-[#42B895]">
          <Lock className="w-4 h-4" />
        </div>
        <div>
          <span className="font-bold text-white">Resident Privacy Guard Active:</span>{' '}
          <span className="text-slate-300">
            Garment contents, private laundry manifests, and resident banking/payment credentials are fully redacted from apartment management views.
          </span>
        </div>
      </div>
      <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-semibold text-[#42B895] px-2.5 py-1 rounded-full bg-emerald-950/60 border border-[#42B895]/30 shrink-0">
        <EyeOff className="w-3.5 h-3.5" />
        Private Data Gated
      </span>
    </div>
  );
}

