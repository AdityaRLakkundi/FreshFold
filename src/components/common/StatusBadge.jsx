import React from 'react';
import { 
  Clock, 
  CheckCircle, 
  Truck, 
  PackageCheck, 
  Sparkles, 
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function StatusBadge({ status, size = 'md' }) {
  const configs = {
    // Order statuses
    'Booked': {
      label: 'Booked',
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
      icon: Clock
    },
    'Pickup Scheduled': {
      label: 'Pickup Scheduled',
      bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      icon: Clock
    },
    'Collected': {
      label: 'Collected by Driver',
      bg: 'bg-amber-50 text-amber-800 border-amber-200',
      icon: Truck
    },
    'Processing': {
      label: 'In Wash & Press',
      bg: 'bg-teal-50 text-teal-800 border-teal-200',
      icon: Sparkles
    },
    'Ready for Delivery': {
      label: 'Ready for Delivery',
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      icon: PackageCheck
    },
    'Delivered': {
      label: 'Delivered',
      bg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      icon: CheckCircle
    },

    // Inspection statuses
    'Verified by Staff': {
      label: 'Passport Verified',
      bg: 'bg-[#DDF5E9] text-[#172B3A] border-[#42B895]/40 font-semibold',
      icon: ShieldCheck
    },
    'Awaiting Staff Inspection': {
      label: 'Inspection Pending',
      bg: 'bg-amber-50 text-amber-800 border-amber-200',
      icon: Clock
    },
    'Pending Intake Verification': {
      label: 'Intake Pending',
      bg: 'bg-slate-100 text-slate-700 border-slate-300',
      icon: Clock
    },

    // Ticket statuses
    'Investigating': {
      label: 'Under Investigation',
      bg: 'bg-amber-50 text-amber-800 border-amber-200',
      icon: AlertTriangle
    },
    'Resolved': {
      label: 'Resolved',
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      icon: Check
    }
  };

  const config = configs[status] || {
    label: status,
    bg: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Clock
  };

  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-semibold'
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-2xs ${config.bg} ${sizeClasses[size] || sizeClasses.md}`}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5 shrink-0'} />
      <span>{config.label}</span>
    </span>
  );
}

