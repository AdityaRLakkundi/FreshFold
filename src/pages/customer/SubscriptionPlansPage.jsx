import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Check, Sparkles, Building2, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SubscriptionPlansPage() {
  const { subscriptionPlans, showToast, currentUser } = useApp();
  const [activePlanId, setActivePlanId] = useState('apartment-community');

  const handleSelectPlan = (planId, planName) => {
    setActivePlanId(planId);
    showToast(`Switched plan to ${planName}. Quota renewed!`, 'success');
  };

  return (
    <div className="space-y-8">
      
      {/* Current Plan Overview */}
      <div className="bg-gradient-to-r from-[#172B3A] via-slate-900 to-[#172B3A] text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#42B895]">
            Active Subscription Status
          </span>
          <h2 className="text-2xl font-bold mt-1">Apartment Community Pass</h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Linked to Green Glen Palms RWA Agreement. You receive automatic 10% rebates on all pickups and 25 kg monthly quota.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Monthly Quota Balance</span>
            <span className="text-2xl font-black text-white">16.4 / 25 kg</span>
            <span className="text-[11px] text-[#42B895] block font-semibold">Renews on 01 Dec</span>
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[#172B3A]">Available Laundry & Care Passes</h3>
        <p className="text-xs text-slate-500">Upgrade or toggle between plans anytime. Unused kg roll over up to 3 kg per month.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {subscriptionPlans.map((plan) => {
            const isCurrent = activePlanId === plan.id;
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-6 border transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-white border-[#42B895] shadow-lg ring-2 ring-[#42B895]/20'
                    : 'bg-white border-slate-200 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#DDF5E9] text-[#172B3A]">
                      {plan.badge}
                    </span>
                    {isCurrent && (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#42B895]" /> Active
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-bold text-[#172B3A] mt-3">{plan.name}</h4>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-[#172B3A]">₹{plan.price}</span>
                    <span className="text-xs text-slate-500">/{plan.period}</span>
                  </div>

                  <div className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#42B895] shrink-0 stroke-[2.5]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    disabled={isCurrent}
                    onClick={() => handleSelectPlan(plan.id, plan.name)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition ${
                      isCurrent
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-[#172B3A] text-white hover:bg-[#223c50]'
                    }`}
                  >
                    {isCurrent ? 'Current Plan' : `Switch to ${plan.name}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

