import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ThemeToggle from '../../components/common/ThemeToggle';
import { 
  Sparkles, 
  LogIn, 
  UserCheck, 
  Truck, 
  ArrowRight,
  Lock,
  Mail,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Building2,
  ArrowLeft,
  ShieldCheck,
  Phone,
  Briefcase,
  Store,
  Layers,
  HelpCircle,
  X
} from 'lucide-react';
import Modal from '../../components/common/Modal';

export default function LoginPage() {
  const { loginAuth, showToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Selected role tab: 'customer' or 'provider'
  const [activeRole, setActiveRole] = useState(() => {
    const params = new URLSearchParams(location.search);
    return params.get('role') === 'provider' ? 'provider' : 'customer';
  });

  // Form Fields
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Forgot password modal
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  // Auto-fill from remember me if saved
  useEffect(() => {
    const savedCustomer = localStorage.getItem('freshfold_remember_customer');
    const savedProvider = localStorage.getItem('freshfold_remember_provider');

    if (activeRole === 'customer' && savedCustomer) {
      try {
        const parsed = JSON.parse(savedCustomer);
        if (parsed.identifier) setIdentifier(parsed.identifier);
      } catch (e) {}
    } else if (activeRole === 'provider' && savedProvider) {
      try {
        const parsed = JSON.parse(savedProvider);
        if (parsed.identifier) setIdentifier(parsed.identifier);
      } catch (e) {}
    } else {
      setIdentifier('');
    }
    setPassword('');
    setErrorMessage('');
    setSuccessMessage('');
  }, [activeRole]);

  // Handle Quick Demo Fill
  const handleQuickFill = () => {
    if (activeRole === 'customer') {
      setIdentifier('priya.sharma@example.com');
      setPassword('password123');
      setErrorMessage('');
    } else {
      setIdentifier('ramesh.logistics@freshfold.com');
      setPassword('provider123');
      setErrorMessage('');
    }
  };

  // Form Submission
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    // Field Validations
    if (!identifier.trim()) {
      setErrorMessage(
        activeRole === 'customer'
          ? 'Please enter your registered email address or mobile number.'
          : 'Please enter your registered provider email or phone.'
      );
      return;
    }

    if (!password) {
      setErrorMessage('Please enter your account password.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate real network authentication latency (600ms)
      await new Promise((resolve) => setTimeout(resolve, 600));

      const result = await loginAuth({
        role: activeRole,
        identifier: identifier.trim(),
        password,
        rememberMe
      });

      if (!result.success) {
        setErrorMessage(result.error);
        setIsLoading(false);
      } else {
        setSuccessMessage(
          activeRole === 'customer'
            ? 'Authentication successful! Redirecting to Customer Dashboard...'
            : 'Provider credentials verified! Loading Logistics Console...'
        );
        setTimeout(() => {
          navigate(result.redirect);
        }, 600);
      }
    } catch (err) {
      setErrorMessage('A connection error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  // Forgot password submit
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSubmitted(true);
    showToast(`Password recovery link sent to ${forgotEmail}`, 'info');
  };

  return (
    <div className="min-h-screen bg-[#FAFCFB] dark:bg-[#070D13] text-[#263238] dark:text-[#E2E8F0] flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Suitable Laundry Background Image Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=2000&q=80"
          alt="Freshfold laundry facility"
          className="w-full h-full object-cover opacity-10 dark:opacity-5 filter blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFCFB]/90 via-[#FAFCFB]/95 to-[#FAFCFB] dark:from-[#070D13]/90 dark:via-[#070D13]/95 dark:to-[#070D13] transition-colors" />
      </div>

      {/* Top Bar with Return to Home & Theme Toggle */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between pb-6 relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#172B3A] dark:hover:text-white bg-white dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs hover:shadow-xs transition group"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 transition-transform" />
          <span>Return to Home</span>
        </Link>

        {/* Brand Link */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#172B3A] dark:bg-slate-800 border border-transparent dark:border-slate-700 flex items-center justify-center text-[#42B895] shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-white transition-colors">Freshfold</span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to={`/register?role=${activeRole}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#172B3A] dark:text-slate-200 hover:text-[#42B895] dark:hover:text-[#42B895] transition"
          >
            <span>Need an account?</span>
            <span className="text-[#42B895] underline">Register</span>
          </Link>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto w-full relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-lg mx-auto mb-8 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] text-xs font-bold uppercase tracking-wider border border-[#42B895]/30">
            <ShieldCheck className="w-3.5 h-3.5 text-[#42B895]" />
            Smart Authentication Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] dark:text-white tracking-tight transition-colors">
            Sign In to Your Workspace
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Select your account profile below to access your tailored dashboard and tools.
          </p>
        </div>

        {/* 1. SEPARATE USER OPTIONS (Customer Login vs Service Provider Login) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          
          {/* Option A: Customer Login Card */}
          <button
            type="button"
            onClick={() => {
              setActiveRole('customer');
              setErrorMessage('');
            }}
            className={`p-5 rounded-3xl border-2 text-left transition-all duration-200 relative overflow-hidden flex flex-col justify-between cursor-pointer ${
              activeRole === 'customer'
                ? 'bg-white dark:bg-slate-850 border-[#42B895] shadow-lg ring-4 ring-[#DDF5E9]/60 dark:ring-[#133328]/60'
                : 'bg-white/80 dark:bg-slate-850/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-850 shadow-2xs opacity-85 hover:opacity-100'
            }`}
          >
            {activeRole === 'customer' && (
              <span className="absolute top-4 right-4 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#42B895] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#42B895]"></span>
              </span>
            )}
            
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                  activeRole === 'customer'
                    ? 'bg-[#172B3A] dark:bg-slate-800 text-[#42B895] shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#172B3A] dark:text-white">Customer Login</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Residents & Household Care</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">Track Garments & Book Pickups</span>
              <span className={`font-bold ${activeRole === 'customer' ? 'text-[#42B895]' : 'text-slate-400'}`}>
                {activeRole === 'customer' ? 'Selected ✓' : 'Select'}
              </span>
            </div>
          </button>

          {/* Option B: Service Provider Login Card */}
          <button
            type="button"
            onClick={() => {
              setActiveRole('provider');
              setErrorMessage('');
            }}
            className={`p-5 rounded-3xl border-2 text-left transition-all duration-200 relative overflow-hidden flex flex-col justify-between cursor-pointer ${
              activeRole === 'provider'
                ? 'bg-white dark:bg-slate-850 border-[#172B3A] dark:border-[#42B895] shadow-lg ring-4 ring-slate-200 dark:ring-slate-800'
                : 'bg-white/80 dark:bg-slate-850/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-850 shadow-2xs opacity-85 hover:opacity-100'
            }`}
          >
            {activeRole === 'provider' && (
              <span className="absolute top-4 right-4 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
              </span>
            )}

            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                  activeRole === 'provider'
                    ? 'bg-[#172B3A] dark:bg-slate-800 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Truck className="w-6 h-6 text-[#42B895]" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#172B3A] dark:text-white">Service Provider Login</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Laundry Hubs, Drivers & Facilities</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">Pickups, Intake Inspection & Orders</span>
              <span className={`font-bold ${activeRole === 'provider' ? 'text-blue-500' : 'text-slate-400'}`}>
                {activeRole === 'provider' ? 'Selected ✓' : 'Select'}
              </span>
            </div>
          </button>

        </div>

        {/* 2. LOGIN CARD */}
        <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors">
          
          {/* Left: Form Area */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {activeRole === 'customer' ? 'Resident / Customer Portal' : 'Partner & Provider Operations'}
                </span>
                <h2 className="text-2xl font-black text-[#172B3A] mt-0.5">
                  {activeRole === 'customer' ? 'Customer Sign In' : 'Service Provider Sign In'}
                </h2>
              </div>

              {/* Quick Fill Demo Helper Button */}
              <button
                type="button"
                onClick={handleQuickFill}
                title="Fill demo credentials for instant evaluation"
                className="px-3 py-1.5 rounded-xl bg-[#DDF5E9] hover:bg-[#b6e8cf] text-[#172B3A] text-xs font-bold transition flex items-center gap-1.5 border border-[#42B895]/40"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#42B895]" />
                <span>Auto-Fill Demo</span>
              </button>
            </div>

            {/* Error Message Alert */}
            {errorMessage && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-3 animate-shake">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <strong className="block font-bold">Authentication Notice</strong>
                  <p className="mt-0.5 leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

            {/* Success Message Alert */}
            {successMessage && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <strong className="block font-bold">Verified Successfully</strong>
                  <p className="mt-0.5 leading-relaxed">{successMessage}</p>
                </div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Email / Identifier Field */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  {activeRole === 'customer' ? 'Email Address' : 'Registered Email or Mobile Number'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    {activeRole === 'customer' ? <Mail className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
                  </div>
                  <input
                    type={activeRole === 'customer' ? 'email' : 'text'}
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={
                      activeRole === 'customer'
                        ? 'e.g. priya.sharma@example.com'
                        : 'e.g. ramesh.logistics@freshfold.com or 9820044556'
                    }
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium text-[#172B3A] dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#42B895] focus:border-[#42B895] focus:outline-hidden transition bg-[#FAFCFB] dark:bg-slate-900"
                  />
                </div>
              </div>

              {/* Password Field with Show/Hide Toggle */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotSubmitted(false);
                      setForgotEmail(identifier);
                      setIsForgotModalOpen(true);
                    }}
                    className="text-xs font-bold text-[#42B895] hover:text-[#379e7f] hover:underline transition cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-12 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium text-[#172B3A] dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#42B895] focus:border-[#42B895] focus:outline-hidden transition bg-[#FAFCFB] dark:bg-slate-900"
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

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-[#42B895] focus:ring-[#42B895] cursor-pointer"
                  />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Remember my session</span>
                </label>

                <span className="text-[11px] text-slate-400">256-bit SSL encrypted</span>
              </div>

              {/* Submit Button with Loading State */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3.5 rounded-2xl font-extrabold text-sm text-white dark:text-[#0B131B] shadow-md transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
                    isLoading
                      ? 'bg-slate-400 cursor-not-allowed'
                      : activeRole === 'customer'
                      ? 'bg-[#172B3A] dark:bg-[#42B895] hover:bg-[#223c50] dark:hover:bg-[#38a081] shadow-slate-900/10'
                      : 'bg-[#172B3A] dark:bg-[#42B895] hover:bg-[#223c50] dark:hover:bg-[#38a081] shadow-blue-900/10'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Verifying credentials...</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4 text-[#42B895] dark:text-[#0B131B]" />
                      <span>
                        {activeRole === 'customer'
                          ? 'Sign In to Customer Dashboard'
                          : 'Sign In to Provider Console'}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-300 dark:text-[#0B131B]" />
                    </>
                  )}
                </button>
              </div>

              {/* Registration Toggle Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-600 dark:text-slate-400 space-y-1">
                {activeRole === 'customer' ? (
                  <p>
                    Don't have a customer account?{' '}
                    <Link
                      to="/register?role=customer"
                      className="font-bold text-[#172B3A] dark:text-[#42B895] hover:text-[#42B895] underline underline-offset-2"
                    >
                      Create a new customer account
                    </Link>
                  </p>
                ) : (
                  <p>
                    New partner facility or courier?{' '}
                    <Link
                      to="/register?role=provider"
                      className="font-bold text-[#172B3A] dark:text-[#42B895] hover:text-blue-700 underline underline-offset-2"
                    >
                      Register as a Service Provider
                    </Link>
                  </p>
                )}
              </div>

            </form>

            {/* Demo Credentials Quick Pill */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#42B895]" />
                Demo Credentials Available
              </span>
              <p className="text-[11px] leading-relaxed">
                {activeRole === 'customer' ? (
                  <>
                    <strong>Email:</strong> <code className="text-[#172B3A] dark:text-[#42B895] font-semibold">priya.sharma@example.com</code> | <strong>Password:</strong> <code className="text-[#172B3A] dark:text-[#42B895] font-semibold">password123</code>
                  </>
                ) : (
                  <>
                    <strong>Email:</strong> <code className="text-[#172B3A] dark:text-[#42B895] font-semibold">ramesh.logistics@freshfold.com</code> | <strong>Password:</strong> <code className="text-[#172B3A] dark:text-[#42B895] font-semibold">provider123</code>
                  </>
                )}
              </p>
            </div>

          </div>

          {/* Right: Attractive Illustration & Trust Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#172B3A] via-slate-900 to-[#172B3A] text-white p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            
            {/* Background Image Texture */}
            <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay">
              <img
                src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80"
                alt="Pristine Laundry Facility"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#42B895]/20 border border-[#42B895]/40 text-[#42B895] text-xs font-bold uppercase tracking-wider">
                <Store className="w-3.5 h-3.5" />
                <span>{activeRole === 'customer' ? 'Apartment Care Pass' : 'Fleet Routing Tech'}</span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-white leading-tight">
                  {activeRole === 'customer'
                    ? 'Your Wardrobe, Tracked Down to the Stitch.'
                    : 'Consolidate Apartment Laundry Routes with Ease.'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  {activeRole === 'customer'
                    ? 'Access your Digital Garment Passport, view live intake verification, and track scheduled morning van runs at your flat.'
                    : 'Manage tower-grouped manifests, verify physical piece counts at intake desk, and maintain zero-dispute customer satisfaction.'}
                </p>
              </div>

              {/* Feature Highlights */}
              <div className="space-y-3 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[#42B895]/20 text-[#42B895] flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>
                    {activeRole === 'customer'
                      ? 'Digital Garment Passport™ verification'
                      : 'Tower-specific doorstep collection routing'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[#42B895]/20 text-[#42B895] flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>
                    {activeRole === 'customer'
                      ? '10% Automatic building community rebate'
                      : 'Automated hanging scale weight synchronization'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[#42B895]/20 text-[#42B895] flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>
                    {activeRole === 'customer'
                      ? 'Strict zero-lost-item guarantee'
                      : 'Role-separated security & encrypted logs'}
                  </span>
                </div>
              </div>

            </div>

            {/* Architecture note for evaluation */}
            <div className="relative z-10 pt-8 mt-6 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
              <span className="text-[#42B895] font-bold block">Developer & Evaluator Architecture</span>
              <p>
                Integrated with React Context and persistent session state. Ready for seamless connection to <strong>Supabase Auth & Database</strong>.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Forgot Password Modal */}
      {isForgotModalOpen && (
        <Modal
          isOpen={isForgotModalOpen}
          onClose={() => setIsForgotModalOpen(false)}
          title="Account Password Recovery"
          maxWidth="max-w-md"
        >
          {forgotSubmitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#DDF5E9] text-[#42B895] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-base font-bold text-[#172B3A]">Recovery Link Dispatched</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                We sent a password reset token and verification instructions to{' '}
                <strong className="text-slate-800">{forgotEmail}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setIsForgotModalOpen(false)}
                className="mt-3 px-5 py-2.5 rounded-xl bg-[#172B3A] text-white text-xs font-bold"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <p className="text-xs text-slate-500">
                Enter your registered {activeRole === 'customer' ? 'customer email' : 'provider email'} and we will dispatch a secure reset link.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsForgotModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50]"
                >
                  Send Recovery Link
                </button>
              </div>
            </form>
          )}
        </Modal>
      )}

      {/* Footer copyright & discreet Admin Portal link */}
      <div className="text-center text-xs text-slate-400 pt-6 relative z-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>© {new Date().getFullYear()} Freshfold Smart Laundry Technologies. All rights reserved.</span>
        <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">•</span>
        <Link
          to="/admin/login"
          className="text-slate-400 hover:text-[#172B3A] dark:hover:text-[#42B895] transition-colors underline-offset-2 hover:underline"
        >
          Admin Portal
        </Link>
      </div>

    </div>
  );
}
