import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  Truck, 
  Building2, 
  ShieldCheck, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp,
  Sparkles,
  Info
} from 'lucide-react';

export default function RoleSwitcherBar() {
  const { currentRole, currentUser, switchRole, resetData } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Hide the sandbox bar on authentication pages (Login & Register)
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  const handleRoleSelect = (roleKey, targetPath) => {
    switchRole(roleKey);
    navigate(targetPath);
  };

  const roles = [
    {
      id: 'guest',
      label: 'Public Guest',
      sublabel: 'Landing & Booking Info',
      icon: Users,
      path: '/',
      color: 'bg-slate-700 text-white'
    },
    {
      id: 'customer',
      label: 'Customer',
      sublabel: 'Priya Sharma (Apt 402)',
      icon: UserCheck,
      path: '/customer',
      color: 'bg-emerald-600 text-white'
    },
    {
      id: 'staff',
      label: 'Laundry Staff',
      sublabel: 'Ramesh (Field Logistics)',
      icon: Truck,
      path: '/staff',
      color: 'bg-blue-600 text-white'
    },
    {
      id: 'management',
      label: 'Apartment RWA',
      sublabel: 'Sunil (Green Glen Palms)',
      icon: Building2,
      path: '/management',
      color: 'bg-amber-600 text-white'
    },
    {
      id: 'admin',
      label: 'Operations Admin',
      sublabel: 'Freshfold Ops Console',
      icon: ShieldCheck,
      path: '/admin',
      color: 'bg-purple-700 text-white'
    }
  ];

  return (
    <aside aria-label="Demo Role Switcher" className="sticky top-0 z-50 bg-[#172B3A] text-white border-b border-slate-700/80 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-between gap-3 text-xs">
          
          {/* Left badge */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#42B895]/20 text-[#42B895] font-semibold tracking-wide uppercase text-[11px] border border-[#42B895]/30">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Prototype Sandbox
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300">
              <Info className="w-3 h-3 text-slate-400" />
              Active Role: <strong className="text-white capitalize">{currentRole}</strong>
              {currentUser && ` — ${currentUser.name}`}
            </span>
          </div>

          {/* Role switcher buttons */}
          <div className="hidden lg:flex items-center gap-1.5">
            <span className="text-slate-400 font-medium mr-1">Switch Perspective:</span>
            {roles.map((r) => {
              const Icon = r.icon;
              const isActive = currentRole === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => handleRoleSelect(r.id, r.path)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-medium transition-all ${
                    isActive
                      ? `${r.color} shadow-sm ring-2 ring-white/30 scale-105`
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                  title={r.sublabel}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right actions: reset and collapse */}
          <div className="flex items-center gap-2">
            <button
              onClick={resetData}
              title="Reset sample orders and mock status"
              className="flex items-center gap-1 px-2.5 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition"
            >
              <RotateCcw className="w-3 h-3 text-slate-400" />
              <span className="hidden sm:inline">Reset Demo Data</span>
            </button>

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="lg:hidden p-1 rounded bg-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle switcher menu"
            >
              {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown of roles */}
        {!collapsed && (
          <div className="lg:hidden mt-2 pt-2 border-t border-slate-700/60 grid grid-cols-2 sm:grid-cols-5 gap-1.5 pb-1">
            {roles.map((r) => {
              const Icon = r.icon;
              const isActive = currentRole === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => handleRoleSelect(r.id, r.path)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-left font-medium ${
                    isActive ? r.color : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <div className="truncate">
                    <div className="text-[11px] leading-tight font-semibold">{r.label}</div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}

