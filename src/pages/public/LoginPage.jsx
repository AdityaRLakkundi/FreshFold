import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  LogIn, 
  UserCheck, 
  Truck, 
  Building2, 
  ShieldCheck, 
  ArrowRight,
  Lock,
  Mail,
  CheckCircle2
} from 'lucide-react';

export default function LoginPage() {
  const { switchRole } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleCustomLogin = (e) => {
    e.preventDefault();
    // Default to customer role if custom email entered
    switchRole('customer');
    navigate('/customer');
  };

  const handleRoleQuickLogin = (roleKey, targetPath) => {
    switchRole(roleKey);
    navigate(targetPath);
  };

  return (
    <div className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-[#172B3A] text-[#42B895] flex items-center justify-center mx-auto shadow-md">
          <Sparkles className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-extrabold text-[#172B3A]">Sign In to Freshfold</h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Access your digital garment passport, track bookings, or manage community logistics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Quick Persona Switcher for Evaluation */}
        <div className="lg:col-span-6 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-5">
          <div className="space-y-1">
            <span className="text-[11px] uppercase font-bold tracking-widest text-[#42B895]">
              Prototype Evaluation Sandbox
            </span>
            <h3 className="text-xl font-bold">1-Click Role Access</h3>
            <p className="text-xs text-slate-400">
              Instantly jump into any persona without entering credentials:
            </p>
          </div>

          <div className="space-y-3">
            {/* Persona 1: Customer */}
            <button
              onClick={() => handleRoleQuickLogin('customer', '/customer')}
              className="w-full p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-left transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-[#42B895] flex items-center justify-center font-bold">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#42B895] transition-colors">
                    Customer Persona
                  </h4>
                  <p className="text-xs text-slate-400">Priya Sharma • Flat 402, Green Glen Palms</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>

            {/* Persona 2: Staff */}
            <button
              onClick={() => handleRoleQuickLogin('staff', '/staff')}
              className="w-full p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-left transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    Laundry Staff & Logistics
                  </h4>
                  <p className="text-xs text-slate-400">Ramesh Kumar • Electric Van Route Lead</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>

            {/* Persona 3: Apartment Management */}
            <button
              onClick={() => handleRoleQuickLogin('management', '/management')}
              className="w-full p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-left transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                    Apartment RWA Management
                  </h4>
                  <p className="text-xs text-slate-400">Sunil Mehta • Green Glen Palms RWA</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>

            {/* Persona 4: Admin */}
            <button
              onClick={() => handleRoleQuickLogin('admin', '/admin')}
              className="w-full p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-left transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">
                    Central Operations Admin
                  </h4>
                  <p className="text-xs text-slate-400">Freshfold Operations Command Center</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Right: Traditional Login Form */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <form onSubmit={handleCustomLogin} className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-[#172B3A]">Manual Login</h3>
              <p className="text-xs text-slate-500 mt-1">Enter your registered email and password.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  placeholder="e.g. resident@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <a href="#reset" className="text-xs font-semibold text-[#42B895] hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#172B3A] text-white font-bold text-xs sm:text-sm hover:bg-[#223c50] transition shadow-sm flex items-center justify-center gap-2 mt-2"
            >
              <LogIn className="w-4 h-4 text-[#42B895]" />
              <span>Sign In to Dashboard</span>
            </button>

            <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-500">
              Don't have an account yet?{' '}
              <Link to="/register" className="font-bold text-[#172B3A] hover:text-[#42B895]">
                Register your household
              </Link>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
}
