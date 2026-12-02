import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Calculator, 
  Check, 
  Sparkles, 
  ArrowRight, 
  Tag, 
  ShieldCheck, 
  Percent, 
  Building2, 
  Info,
  CalendarPlus
} from 'lucide-react';

export default function PricingPage() {
  const { services, subscriptionPlans, currentRole, currentUser } = useApp();
  const navigate = useNavigate();

  // Interactive Calculator State
  const [calcService, setCalcService] = useState('wash-iron');
  const [calcKg, setCalcKg] = useState(6);
  const [calcFormals, setCalcFormals] = useState(4);
  const [isApartmentResident, setIsApartmentResident] = useState(true);

  const selectedSrv = services.find((s) => s.id === calcService) || services[1];

  // Calculate estimate
  let rawTotal = 0;
  if (selectedSrv.unit.includes('kg')) {
    rawTotal = calcKg * selectedSrv.price;
  } else {
    rawTotal = calcFormals * selectedSrv.price;
  }

  const communityRebate = isApartmentResident ? Math.round(rawTotal * 0.10) : 0;
  const estimatedTax = Math.round((rawTotal - communityRebate) * 0.05);
  const finalEstimate = Math.max(99, rawTotal - communityRebate + estimatedTax);

  const handleBookWithEstimate = () => {
    if (currentRole === 'customer' && currentUser) {
      navigate('/customer/book');
    } else {
      navigate('/login?role=customer');
    }
  };

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#42B895] px-3.5 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] inline-block">
          Honest & Upfront Rates
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#172B3A] dark:text-white tracking-tight transition-colors">
          Clear, Simple & Transparent Pricing
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          No hidden pickup surcharges or mysterious billing. All prices are verified and illustrative for academic demonstration.
        </p>
      </div>

      {/* Interactive Laundry Cost Estimator (PRD Requirement) */}
      <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden max-w-4xl mx-auto transition-colors">
        <div className="bg-[#172B3A] dark:bg-slate-900 p-6 text-white flex items-center justify-between border-b border-transparent dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#42B895]/20 text-[#42B895]">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Interactive Laundry Cost Estimator</h3>
              <p className="text-xs text-slate-300">Simulate your exact load & see apartment discounts</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-[#42B895] border border-slate-700 hidden sm:inline-block">
            Real-time Calculation
          </span>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                1. Select Service Type
              </label>
              <select
                value={calcService}
                onChange={(e) => setCalcService(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-[#172B3A] dark:text-white"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (₹{s.price} /{s.unit})
                  </option>
                ))}
              </select>
            </div>

            {selectedSrv.unit.includes('kg') ? (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    2. Estimated Laundry Weight
                  </label>
                  <span className="text-sm font-extrabold text-[#172B3A] bg-slate-100 px-3 py-1 rounded-lg">
                    {calcKg} Kilograms
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="25"
                  step="1"
                  value={calcKg}
                  onChange={(e) => setCalcKg(Number(e.target.value))}
                  className="w-full accent-[#42B895] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>3 kg (Min load)</span>
                  <span>10 kg (Weekly family load)</span>
                  <span>25 kg</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    2. Number of Pieces
                  </label>
                  <span className="text-sm font-extrabold text-[#172B3A] bg-slate-100 px-3 py-1 rounded-lg">
                    {calcFormals} Pieces
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={calcFormals}
                  onChange={(e) => setCalcFormals(Number(e.target.value))}
                  className="w-full accent-[#42B895] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>1 pc</span>
                  <span>10 pcs</span>
                  <span>20 pcs</span>
                </div>
              </div>
            )}

            {/* Apartment resident rebate toggle */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-[#172B3A] block">Apartment Resident Rebate</span>
                <span className="text-xs text-slate-500">Apply automatic 10% community discount</span>
              </div>
              <input
                type="checkbox"
                checked={isApartmentResident}
                onChange={(e) => setIsApartmentResident(e.target.checked)}
                className="w-5 h-5 rounded text-[#42B895] focus:ring-[#42B895] cursor-pointer"
              />
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#DDF5E9]/60 to-emerald-50 p-6 rounded-2xl border border-emerald-200 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#172B3A]">
                Estimated Quote
              </span>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-black text-[#172B3A]">₹{finalEstimate}</span>
                <span className="text-xs text-slate-600 font-semibold">all inclusive</span>
              </div>
              <p className="text-xs text-emerald-800 mt-1 font-medium">
                {isApartmentResident ? 'Includes 10% Community Group Rebate' : 'Standard individual pricing'}
              </p>

              <div className="mt-4 pt-4 border-t border-emerald-200/60 space-y-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Base Wash & Care:</span>
                  <span className="font-semibold">₹{rawTotal}</span>
                </div>
                {communityRebate > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Community 10% Rebate:</span>
                    <span>-₹{communityRebate}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Doorstep Pickup & Return:</span>
                  <span className="text-emerald-700 font-bold">FREE (EV Van)</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Taxes (GST 5%):</span>
                  <span>₹{estimatedTax}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleBookWithEstimate}
              className="w-full py-3 rounded-xl bg-[#172B3A] text-white font-bold text-xs hover:bg-[#223c50] shadow-md transition flex items-center justify-center gap-2"
            >
              <CalendarPlus className="w-4 h-4 text-[#42B895]" />
              <span>Book with this Estimate</span>
            </button>
          </div>

        </div>
      </div>

      {/* Subscription Plans Cards */}
      <div className="space-y-8 pt-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
            Monthly Savings
          </span>
          <h2 className="text-3xl font-extrabold text-[#172B3A] mt-1">
            Community & Family Subscription Passes
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Lock in cheaper per-kg rates with rollover quotas and free weekly van pickups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {subscriptionPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 border flex flex-col justify-between transition-all ${
                plan.highlight
                  ? 'bg-[#172B3A] text-white border-slate-700 shadow-xl ring-2 ring-[#42B895]'
                  : 'bg-white dark:bg-slate-850 text-[#263238] dark:text-[#E2E8F0] border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    plan.highlight ? 'bg-[#42B895] text-[#172B3A] dark:text-[#0B131B]' : 'bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895]'
                  }`}>
                    {plan.badge}
                  </span>
                  <span className={`text-xs ${plan.highlight ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    {plan.tier}
                  </span>
                </div>

                <h3 className={`text-2xl font-bold mt-3 ${plan.highlight ? 'text-white' : 'text-[#172B3A] dark:text-white'}`}>
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-[#172B3A] dark:text-white'}`}>
                    ₹{plan.price}
                  </span>
                  <span className={`text-xs ${plan.highlight ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    /{plan.period}
                  </span>
                </div>

                <div className={`mt-6 pt-6 border-t ${plan.highlight ? 'border-slate-700' : 'border-slate-100 dark:border-slate-800'} space-y-3 text-xs`}>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Check className={`w-4 h-4 shrink-0 stroke-[2.5] ${plan.highlight ? 'text-[#42B895]' : 'text-[#42B895]'}`} />
                      <span className={plan.highlight ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => {
                    if (currentRole === 'customer' && currentUser) {
                      navigate('/customer/subscriptions');
                    } else {
                      navigate('/login?role=customer');
                    }
                  }}
                  className={`w-full py-3 rounded-xl font-bold text-xs transition shadow-xs flex items-center justify-center gap-2 cursor-pointer ${
                    plan.highlight
                      ? 'bg-[#42B895] text-[#172B3A] dark:text-[#0B131B] hover:bg-[#379e7f]'
                      : 'bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] hover:bg-[#223c50] dark:hover:bg-[#38a081]'
                  }`}
                >
                  <span>Select {plan.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

