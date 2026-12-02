import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Leaf, 
  Droplets, 
  Building2, 
  ShieldCheck, 
  Users, 
  Heart, 
  Award, 
  ArrowRight,
  Truck
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#42B895] px-3.5 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] border border-transparent dark:border-[#42B895]/30 inline-block">
          Our Story & Vision
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#172B3A] dark:text-white tracking-tight transition-colors">
          Reinventing Urban Garment Care Through Community Infrastructure
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed transition-colors">
          Freshfold was founded to bridge the gap between unreliable local laundry services and overpriced dry cleaners, creating a high-tech, eco-responsible platform tailored for modern apartment living.
        </p>
      </div>

      {/* Grid: 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#DDF5E9] dark:bg-[#133328] flex items-center justify-center text-[#172B3A] dark:text-[#42B895] mb-5">
              <ShieldCheck className="w-6 h-6 text-[#42B895]" />
            </div>
            <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">Zero Garment Loss Guarantee</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Through our trademarked Digital Garment Passport, every sock, shirt, and saree is barcoded and documented with pre-existing condition photos before leaving your hands.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 flex items-center justify-center text-cyan-800 dark:text-cyan-300 mb-5">
              <Droplets className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">65% Water Recycled</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Urban water scarcity is real. Our commercial multi-stage filtration allows us to sanitize and reuse non-effluent rinse water, saving 8.5 liters per kg of clothes.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-800 dark:text-amber-300 mb-5">
              <Building2 className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">Apartment-Aware Logistics</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Instead of 20 random bikes polluting apartment gates, one dedicated electric Freshfold van services an entire complex in fixed, quiet morning and evening batches.
            </p>
          </div>
        </div>
      </div>

      {/* Sustainability Section */}
      <div id="eco" className="bg-[#172B3A] text-white rounded-3xl p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
              Clean Urban Garment Standard
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Green Science Behind Every Freshfold Wash
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Conventional laundries use petroleum-based solvents and discharge chemical detergents into public stormwater drains. Freshfold pioneered a zero-discharge closed-loop hub.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                <Leaf className="w-5 h-5 text-[#42B895] mb-2" />
                <span className="font-bold text-white block">Plant-Derived Enzymes</span>
                <span className="text-slate-400">Degrades oils without toxic surfactants.</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                <Truck className="w-5 h-5 text-cyan-400 mb-2" />
                <span className="font-bold text-white block">100% EV Van Routing</span>
                <span className="text-slate-400">Zero tailpipe emissions in residential complexes.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-800 p-6 rounded-2xl border border-slate-700 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-[#42B895]/20 text-[#42B895] flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-white">Certified Eco-Laundering Hub</h4>
            <p className="text-xs text-slate-400">
              Operated in compliance with the Clean Urban Garment Protocol (2025 Standard) at Bellandur Central Eco-Hub.
            </p>
            <div className="pt-2 text-xs font-mono text-[#42B895]">
              ISO 14001 Compliant Wash Facility
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

