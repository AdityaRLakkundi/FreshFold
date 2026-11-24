import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Home, 
  Sparkles, 
  ArrowRight, 
  UserCheck, 
  Mail, 
  Phone, 
  Lock, 
  CheckCircle2,
  Percent,
  Truck,
  Briefcase,
  MapPin,
  ArrowLeft,
  Eye,
  EyeOff,
  AlertCircle,
  ShieldCheck,
  Check,
  Locate,
  Navigation,
  Loader2
} from 'lucide-react';
import { detectLocationDetails } from '../../utils/geoUtils';
import ThemeToggle from '../../components/common/ThemeToggle';

export default function RegisterPage() {
  const { buildings, registerCustomer, registerServiceProvider } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Tab: 'customer' or 'provider'
  const [activeRole, setActiveRole] = useState(() => {
    const params = new URLSearchParams(location.search);
    return params.get('role') === 'provider' ? 'provider' : 'customer';
  });

  // Common Fields
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Customer Specific State
  const [customerForm, setCustomerForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    addressType: 'apartment', // 'apartment' or 'independent'
    buildingId: 'bldg-1',
    tower: 'Tower B',
    flatNumber: '',
    street: '',
    city: 'Bangalore'
  });

  // Provider Specific State
  const [providerForm, setProviderForm] = useState({
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    serviceLocation: 'Bellandur & Outer Ring Road Cluster',
    vehicleNo: 'KA-01-MJ-9921 (Electric Van)',
    servicesProvided: ['Wash & Fold', 'Wash & Steam Iron', 'Steam Pressing Only', 'Eco Dry Cleaning']
  });

  // GPS Location Detection
  const [isLocating, setIsLocating] = useState(false);
  const [locatingField, setLocatingField] = useState(null);

  const handleDetectCustomerLocation = async () => {
    setIsLocating(true);
    setLocatingField('customer');
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const loc = await detectLocationDetails();
      setCustomerForm((prev) => ({
        ...prev,
        addressType: 'independent',
        street: loc.fullAddress || loc.street,
        city: loc.city || prev.city
      }));
      setSuccessMessage(`GPS Location detected: ${loc.street ? loc.street + ', ' : ''}${loc.city} (±${Math.round(loc.accuracy)}m)`);
    } catch (err) {
      setErrorMessage(err.message || 'Location access was denied or unavailable. Please enable browser location permissions.');
    } finally {
      setIsLocating(false);
      setLocatingField(null);
    }
  };

  const handleDetectProviderLocation = async () => {
    setIsLocating(true);
    setLocatingField('provider');
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const loc = await detectLocationDetails();
      setProviderForm((prev) => ({
        ...prev,
        serviceLocation: `${loc.city} - ${loc.landmark || loc.street || 'Service Cluster'}`
      }));
      setSuccessMessage(`GPS Location detected: ${loc.city}`);
    } catch (err) {
      setErrorMessage(err.message || 'Location access was denied or unavailable. Please enable browser location permissions.');
    } finally {
      setIsLocating(false);
      setLocatingField(null);
    }
  };

  const availableServices = [
    'Wash & Fold',
    'Wash & Steam Iron',
    'Steam Pressing Only',
    'Eco Dry Cleaning',
    'Bedsheets & Curtains',
    'Express 6-Hour Turnaround'
  ];

  const selectedBuilding = buildings.find((b) => b.id === customerForm.buildingId) || buildings[0];

  const toggleService = (srv) => {
    const current = providerForm.servicesProvided;
    if (current.includes(srv)) {
      if (current.length === 1) return; // keep at least 1
      setProviderForm({ ...providerForm, servicesProvided: current.filter((s) => s !== srv) });
    } else {
      setProviderForm({ ...providerForm, servicesProvided: [...current, srv] });
    }
  };

  // Validate and submit Customer
  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!customerForm.name.trim()) {
      setErrorMessage('Please enter your full legal name.');
      return;
    }

    if (!customerForm.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (customerForm.phone.replace(/[\s+-]/g, '').length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (customerForm.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (customerForm.password !== customerForm.confirmPassword) {
      setErrorMessage('Password and Confirm Password do not match.');
      return;
    }

    if (customerForm.addressType === 'apartment' && !customerForm.flatNumber.trim()) {
      setErrorMessage('Please specify your apartment Flat / Unit Number.');
      return;
    }

    if (customerForm.addressType === 'independent' && !customerForm.street.trim()) {
      setErrorMessage('Please enter your residential street address.');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      const result = await registerCustomer({
        name: customerForm.name.trim(),
        email: customerForm.email.trim(),
        phone: customerForm.phone.trim(),
        password: customerForm.password,
        addressType: customerForm.addressType,
        buildingId: customerForm.buildingId,
        buildingName: selectedBuilding.name,
        tower: customerForm.tower,
        flatNumber: customerForm.flatNumber.trim(),
        street: customerForm.street.trim()
      });

      if (!result.success) {
        setErrorMessage(result.error);
        setIsLoading(false);
      } else {
        setSuccessMessage('Registration successful! Redirecting to your Customer Dashboard...');
        setTimeout(() => {
          navigate(result.redirect);
        }, 600);
      }
    } catch (err) {
      setErrorMessage('Registration failed. Please check your fields and try again.');
      setIsLoading(false);
    }
  };

  // Validate and submit Service Provider
  const handleProviderSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!providerForm.businessName.trim()) {
      setErrorMessage('Please enter your Business or Provider Name.');
      return;
    }

    if (!providerForm.ownerName.trim()) {
      setErrorMessage('Please enter the Owner / Representative Name.');
      return;
    }

    if (!providerForm.email.includes('@')) {
      setErrorMessage('Please enter a valid business email address.');
      return;
    }

    if (providerForm.phone.replace(/[\s+-]/g, '').length < 10) {
      setErrorMessage('Please enter a valid contact phone number.');
      return;
    }

    if (providerForm.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (providerForm.password !== providerForm.confirmPassword) {
      setErrorMessage('Password and Confirm Password do not match.');
      return;
    }

    if (providerForm.servicesProvided.length === 0) {
      setErrorMessage('Please select at least one laundry service that you provide.');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      const result = await registerServiceProvider({
        businessName: providerForm.businessName.trim(),
        ownerName: providerForm.ownerName.trim(),
        email: providerForm.email.trim(),
        phone: providerForm.phone.trim(),
        password: providerForm.password,
        serviceLocation: providerForm.serviceLocation.trim(),
        vehicleNo: providerForm.vehicleNo.trim(),
        servicesProvided: providerForm.servicesProvided
      });

      if (!result.success) {
        setErrorMessage(result.error);
        setIsLoading(false);
      } else {
        setSuccessMessage('Provider onboarded! Redirecting to Service Provider Console...');
        setTimeout(() => {
          navigate(result.redirect);
        }, 600);
      }
    } catch (err) {
      setErrorMessage('Registration failed. Please check your fields and try again.');
      setIsLoading(false);
    }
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
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between pb-6 relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#172B3A] dark:hover:text-white bg-white dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs hover:shadow-xs transition group"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 transition-transform" />
          <span>Return to Home</span>
        </Link>

        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#172B3A] dark:bg-slate-800 border border-transparent dark:border-slate-700 flex items-center justify-center text-[#42B895] shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#172B3A] dark:text-white transition-colors">Freshfold</span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to={`/login?role=${activeRole}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#172B3A] dark:text-slate-200 hover:text-[#42B895] dark:hover:text-[#42B895] transition"
          >
            <span>Already registered?</span>
            <span className="text-[#42B895] underline">Sign In</span>
          </Link>
        </div>
      </div>

      {/* Main Form Container */}
      <div className="max-w-3xl mx-auto w-full relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-lg mx-auto mb-8 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] text-xs font-bold uppercase tracking-wider border border-[#42B895]/30">
            <ShieldCheck className="w-3.5 h-3.5 text-[#42B895]" />
            New Account Registration
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] dark:text-white tracking-tight transition-colors">
            Create Your Account
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Join the smart laundry network as a resident customer or as an authorized service provider.
          </p>
        </div>

        {/* 1. SEPARATE USER OPTIONS TABS */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          
          {/* Customer Tab */}
          <button
            type="button"
            onClick={() => {
              setActiveRole('customer');
              setErrorMessage('');
            }}
            className={`p-4 rounded-3xl border-2 text-left transition-all flex items-center justify-between cursor-pointer ${
              activeRole === 'customer'
                ? 'bg-white dark:bg-slate-850 border-[#42B895] shadow-lg ring-4 ring-[#DDF5E9]/60 dark:ring-[#133328]/60'
                : 'bg-white/80 dark:bg-slate-850/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 opacity-80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  activeRole === 'customer' ? 'bg-[#172B3A] dark:bg-slate-800 text-[#42B895]' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#172B3A] dark:text-white">Customer Account</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">For Residents & Households</p>
              </div>
            </div>
            {activeRole === 'customer' && <CheckCircle2 className="w-5 h-5 text-[#42B895]" />}
          </button>

          {/* Service Provider Tab */}
          <button
            type="button"
            onClick={() => {
              setActiveRole('provider');
              setErrorMessage('');
            }}
            className={`p-4 rounded-3xl border-2 text-left transition-all flex items-center justify-between cursor-pointer ${
              activeRole === 'provider'
                ? 'bg-white dark:bg-slate-850 border-[#172B3A] dark:border-[#42B895] shadow-lg ring-4 ring-slate-200 dark:ring-slate-800'
                : 'bg-white/80 dark:bg-slate-850/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 opacity-80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  activeRole === 'provider' ? 'bg-[#172B3A] dark:bg-slate-800 text-[#42B895]' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                <Truck className="w-5 h-5 text-[#42B895]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#172B3A] dark:text-white">Provider Account</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">For Fleet & Laundry Hubs</p>
              </div>
            </div>
            {activeRole === 'provider' && <CheckCircle2 className="w-5 h-5 text-[#42B895]" />}
          </button>
        </div>

        {/* 2. REGISTRATION FORM CARD */}
        <div className="bg-white dark:bg-slate-850 p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl transition-colors space-y-6">
          
          {/* Form Header */}
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl sm:text-2xl font-black text-[#172B3A] dark:text-white">
              {activeRole === 'customer' ? 'Customer Profile Registration' : 'Partner Service Provider Enrollment'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {activeRole === 'customer'
                ? 'Enter your contact details and apartment unit to unlock 10% community discounts.'
                : 'Register your laundry business to receive assigned apartment collection batches.'}
            </p>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <strong className="block font-bold">Registration Issue</strong>
                <p className="mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <strong className="block font-bold">Registration Complete</strong>
                <p className="mt-0.5">{successMessage}</p>
              </div>
            </div>
          )}

          {/* FORM A: CUSTOMER REGISTRATION */}
          {activeRole === 'customer' && (
            <form onSubmit={handleCustomerSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={customerForm.name}
                    onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98451 98765"
                    value={customerForm.phone}
                    onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. priya.sharma@example.com"
                  value={customerForm.email}
                  onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Minimum 6 characters"
                      value={customerForm.password}
                      onChange={(e) => setCustomerForm({ ...customerForm, password: e.target.value })}
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      placeholder="Re-enter password"
                      value={customerForm.confirmPassword}
                      onChange={(e) => setCustomerForm({ ...customerForm, confirmPassword: e.target.value })}
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Address Selection */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Residence Type & Address *
                </label>
                
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <button
                    type="button"
                    onClick={() => setCustomerForm({ ...customerForm, addressType: 'apartment' })}
                    className={`p-3 rounded-2xl border text-xs font-bold text-left transition flex items-center justify-between ${
                      customerForm.addressType === 'apartment'
                        ? 'border-[#42B895] bg-[#DDF5E9]/50 text-[#172B3A]'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <span>Apartment Society (10% Rebate)</span>
                    <Building2 className="w-4 h-4 text-[#42B895]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setCustomerForm({ ...customerForm, addressType: 'independent' })}
                    className={`p-3 rounded-2xl border text-xs font-bold text-left transition flex items-center justify-between ${
                      customerForm.addressType === 'independent'
                        ? 'border-[#42B895] bg-[#DDF5E9]/50 text-[#172B3A]'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <span>Independent House / Villa</span>
                    <Home className="w-4 h-4 text-[#42B895]" />
                  </button>
                </div>

                {customerForm.addressType === 'apartment' ? (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                        Apartment Community
                      </label>
                      <select
                        value={customerForm.buildingId}
                        onChange={(e) => {
                          const b = buildings.find((x) => x.id === e.target.value);
                          setCustomerForm({
                            ...customerForm,
                            buildingId: e.target.value,
                            tower: b?.towers[0] || 'Tower A'
                          });
                        }}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                      >
                        {buildings.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name} — {b.address}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                          Tower / Wing
                        </label>
                        <select
                          value={customerForm.tower}
                          onChange={(e) => setCustomerForm({ ...customerForm, tower: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                        >
                          {selectedBuilding.towers.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                          Flat Number *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 402, 1201"
                          value={customerForm.flatNumber}
                          onChange={(e) => setCustomerForm({ ...customerForm, flatNumber: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase">
                        Street Address & Landmark *
                      </label>
                      <button
                        type="button"
                        onClick={handleDetectCustomerLocation}
                        disabled={isLocating}
                        className="flex items-center gap-1 text-[11px] font-bold text-[#172B3A] hover:text-[#42B895] transition cursor-pointer"
                      >
                        {isLocating && locatingField === 'customer' ? (
                          <Loader2 className="w-3 h-3 animate-spin text-[#42B895]" />
                        ) : (
                          <Locate className="w-3 h-3 text-[#42B895]" />
                        )}
                        <span>Use Current Location</span>
                      </button>
                    </div>
                    <textarea
                      rows="2"
                      required
                      placeholder="Villa #, Street, Area, Landmark"
                      value={customerForm.street}
                      onChange={(e) => setCustomerForm({ ...customerForm, street: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                    />
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl bg-[#172B3A] hover:bg-[#223c50] text-white font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span>Registering Account...</span>
                  ) : (
                    <>
                      <UserCheck className="w-4 h-4 text-[#42B895]" />
                      <span>Complete Customer Registration</span>
                      <ArrowRight className="w-4 h-4 text-slate-300" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

          {/* FORM B: SERVICE PROVIDER REGISTRATION */}
          {activeRole === 'provider' && (
            <form onSubmit={handleProviderSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Business / Provider Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Steam Works & Dry Cleaners"
                    value={providerForm.businessName}
                    onChange={(e) => setProviderForm({ ...providerForm, businessName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Owner / Manager Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={providerForm.ownerName}
                    onChange={(e) => setProviderForm({ ...providerForm, ownerName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Business Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ramesh.logistics@freshfold.com"
                    value={providerForm.email}
                    onChange={(e) => setProviderForm({ ...providerForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile / Contact Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98200 44556"
                    value={providerForm.phone}
                    onChange={(e) => setProviderForm({ ...providerForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Account Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Minimum 6 characters"
                      value={providerForm.password}
                      onChange={(e) => setProviderForm({ ...providerForm, password: e.target.value })}
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      placeholder="Re-enter password"
                      value={providerForm.confirmPassword}
                      onChange={(e) => setProviderForm({ ...providerForm, confirmPassword: e.target.value })}
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Service Location / Coverage Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Primary Service Location / Hub *
                    </label>
                    <button
                      type="button"
                      onClick={handleDetectProviderLocation}
                      disabled={isLocating}
                      className="flex items-center gap-1 text-[11px] font-bold text-[#172B3A] hover:text-[#42B895] transition cursor-pointer"
                    >
                      {isLocating && locatingField === 'provider' ? (
                        <Loader2 className="w-3 h-3 animate-spin text-[#42B895]" />
                      ) : (
                        <Locate className="w-3 h-3 text-[#42B895]" />
                      )}
                      <span>Detect Hub GPS</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bellandur, Outer Ring Road Cluster"
                    value={providerForm.serviceLocation}
                    onChange={(e) => setProviderForm({ ...providerForm, serviceLocation: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Assigned Fleet / Vehicle Details
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. KA-01-MJ-9921 (Electric Van)"
                    value={providerForm.vehicleNo}
                    onChange={(e) => setProviderForm({ ...providerForm, vehicleNo: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-[#FAFCFB]"
                  />
                </div>
              </div>

              {/* Type of Laundry Services Provided */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Types of Laundry Services Provided * (Select all that apply)
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {availableServices.map((srv) => {
                    const isChecked = providerForm.servicesProvided.includes(srv);
                    return (
                      <label
                        key={srv}
                        className={`p-3 rounded-2xl border text-xs font-semibold cursor-pointer transition flex items-center justify-between select-none ${
                          isChecked
                            ? 'border-[#42B895] bg-[#DDF5E9]/50 text-[#172B3A]'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span>{srv}</span>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleService(srv)}
                          className="w-4 h-4 text-[#42B895] rounded border-slate-300 focus:ring-[#42B895]"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl bg-[#172B3A] hover:bg-[#223c50] text-white font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span>Onboarding Provider...</span>
                  ) : (
                    <>
                      <Truck className="w-4 h-4 text-[#42B895]" />
                      <span>Register as Service Provider Partner</span>
                      <ArrowRight className="w-4 h-4 text-slate-300" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

          {/* Footer Navigation */}
          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link
              to={`/login?role=${activeRole}`}
              className="font-bold text-[#172B3A] hover:text-[#42B895] underline underline-offset-2"
            >
              Sign In here
            </Link>
          </div>

        </div>

      </div>

      {/* Footer copyright */}
      <div className="text-center text-xs text-slate-400 pt-6">
        © {new Date().getFullYear()} Freshfold Smart Laundry Technologies. All rights reserved.
      </div>

    </div>
  );
}
