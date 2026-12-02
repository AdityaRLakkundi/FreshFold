import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ThemeToggle from '../../components/common/ThemeToggle';
import { STORAGE_KEYS, loadFromStorage } from '../../services/storageService';
import {
  Sparkles,
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  LogOut,
  ShieldAlert
} from 'lucide-react';

export default function AdminLoginPage() {
  const { loginAdmin, logout, currentUser, currentRole, isAdminAuthorized } = useApp();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState(() => {
    const remembered = loadFromStorage(STORAGE_KEYS.REMEMBER_ADMIN, null);
    return remembered?.identifier || '';
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Redirect already-authorized admin directly to /admin
  useEffect(() => {
    if (isAdminAuthorized) {
      navigate('/admin', { replace: true });
    }
  }, [isAdminAuthorized, navigate]);

  const isNonAdminLoggedIn = Boolean(currentUser && currentRole !== 'guest' && !isAdminAuthorized);

  const handleQuickFill = () => {
    setIdentifier('superadmin@freshfold.com');
    setPassword('admin123');
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!identifier.trim()) {
      setErrorMessage('Please enter your authorized administrator email.');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMessage('Administrator password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      const result = await loginAdmin({
        identifier: identifier.trim(),
        password,
        rememberMe
      });

      if (!result.success) {
        setErrorMessage(result.error);
        setIsLoading(false);
      } else {
        setSuccessMessage('Administrator verified. Launching Operations Command Center...');
        setTimeout(() => {
          navigate(result.redirect, { replace: true });
        }, 450);
      }
    } catch {
      setErrorMessage('Unable to verify administrator session. Please try again.');
      setIsLoading(false);
    }
  };

  const getOwnPortalPath = () => {
    if (currentRole === 'staff') return '/staff';
    if (currentRole === 'management') return '/management';
    return '/customer';
  };

  return (
    <div className="min-h-screen bg-[#FAFCFB] dark:bg-[#070D13] text-[#263238] dark:text-[#E2E8F0] flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      {/* Subtle Ambient Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=2000&q=80"
          alt="Freshfold facility operations"
          className="w-full h-full object-cover opacity-10 dark:opacity-5 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFCFB]/92 via-[#FAFCFB]/95 to-[#FAFCFB] dark:from-[#070D13]/92 dark:via-[#070D13]/95 dark:to-[#070D13]" />
      </div>

      {/* Top Navigation */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between pb-6 relative z-10">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#172B3A] dark:hover:text-white bg-white dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs transition group"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 transition-transform" />
          <span>Standard Login</span>
        </Link>

        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#172B3A] dark:bg-slate-800 border border-transparent dark:border-slate-700 flex items-center justify-center text-[#42B895] shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-white">Freshfold</span>
        </Link>

        <ThemeToggle />
      </div>

      {/* Main Auth Box */}
      <div className="max-w-lg mx-auto w-full relative z-10">
        {isNonAdminLoggedIn ? (
          <div className="bg-white dark:bg-slate-850 rounded-3xl border border-red-200 dark:border-red-900/60 shadow-xl p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                Role-Protected Resource
              </span>
              <h1 className="text-2xl font-extrabold text-[#172B3A] dark:text-white">
                Admin Access Restricted
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                You are currently signed in as <strong>{currentUser?.name}</strong> ({currentRole}). Customer and Service Provider accounts cannot access the Freshfold Operations Admin Portal.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to={getOwnPortalPath()}
                className="flex-1 py-3 px-4 rounded-2xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] text-xs font-bold hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                <span>Return to My Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={logout}
                className="py-3 px-4 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden transition-colors">
            {/* Dark Command Banner */}
            <div className="bg-gradient-to-r from-purple-950 via-[#172B3A] to-[#172B3A] p-6 sm:p-8 text-white">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-[11px] font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#42B895]" />
                  <span>Restricted Access • RBAC Guarded</span>
                </div>
                <KeyRound className="w-5 h-5 text-[#42B895]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-4">
                Freshfold Admin Portal
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Authorized Operations Directors only. Manage master orders, pricing, fleet staff, and system rules.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Administrator Authentication
                </span>
                <button
                  type="button"
                  onClick={handleQuickFill}
                  className="px-3 py-1.5 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] hover:bg-[#b6e8cf] text-[#172B3A] dark:text-[#42B895] text-xs font-bold transition flex items-center gap-1.5 border border-[#42B895]/40 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#42B895]" />
                  <span>Fill Admin Demo</span>
                </button>
              </div>

              {errorMessage && (
                <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs text-red-800 dark:text-red-300 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Authorization Notice</strong>
                    <p className="mt-0.5 leading-relaxed">{errorMessage}</p>
                  </div>
                </div>
              )}

              {successMessage && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-300 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Verified</strong>
                    <p className="mt-0.5 leading-relaxed">{successMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Administrator Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      autoComplete="username"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="superadmin@freshfold.com"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium text-[#172B3A] dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#42B895] focus:border-[#42B895] focus:outline-hidden bg-[#FAFCFB] dark:bg-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Administrator Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full pl-10 pr-12 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium text-[#172B3A] dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#42B895] focus:border-[#42B895] focus:outline-hidden bg-[#FAFCFB] dark:bg-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-[#42B895] focus:ring-[#42B895] cursor-pointer"
                  />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Remember admin email</span>
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl font-extrabold text-sm text-white dark:text-[#0B131B] bg-[#172B3A] dark:bg-[#42B895] hover:bg-[#223c50] dark:hover:bg-[#38a081] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? (
                    <span>Verifying Administrator...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-[#42B895] dark:text-[#0B131B]" />
                      <span>Sign In to Admin Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                <span className="font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider block">
                  Authorized Demo Admin Account
                </span>
                <p>
                  <strong>Email:</strong> <code className="text-[#172B3A] dark:text-[#42B895] font-semibold">superadmin@freshfold.com</code> |{' '}
                  <strong>Password:</strong> <code className="text-[#172B3A] dark:text-[#42B895] font-semibold">admin123</code>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 pt-6 relative z-10">
        Freshfold Operations Security • Role-Based Access Control Active
      </div>
    </div>
  );
}
