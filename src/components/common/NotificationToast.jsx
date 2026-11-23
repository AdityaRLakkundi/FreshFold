import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function NotificationToast() {
  const { toast } = useApp();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 shrink-0" />
  };

  const borderColors = {
    success: 'border-emerald-500/40 bg-[#FAFCFB]',
    error: 'border-red-500/40 bg-[#FAFCFB]',
    info: 'border-blue-500/40 bg-[#FAFCFB]'
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full transition-all animate-bounce-short">
      <div className={`flex items-start gap-3 p-4 rounded-xl shadow-xl border ${borderColors[toast.type] || borderColors.info} text-[#263238]`}>
        {icons[toast.type] || icons.info}
        <div className="flex-1 text-sm font-medium">
          {toast.message}
        </div>
      </div>
    </div>
  );
}

