import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  CalendarPlus, 
  ArrowRight, 
  Check, 
  Clock, 
  ShieldCheck, 
  Droplets, 
  Flame, 
  Shirt, 
  Layers, 
  Zap, 
  PackageCheck,
  CheckCircle2
} from 'lucide-react';

export default function ServicesPage() {
  const { services, currentRole, currentUser } = useApp();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  const handleBook = (serviceId) => {
    if (currentRole === 'customer' && currentUser) {
      navigate('/customer/book');
    } else {
      navigate('/login?role=customer');
    }
  };

  const filteredServices = activeFilter === 'all'
    ? services
    : activeFilter === 'daily'
    ? services.filter(s => s.id === 'wash-fold' || s.id === 'wash-iron')
    : activeFilter === 'delicate'
    ? services.filter(s => s.id === 'dry-cleaning' || s.id === 'steam-iron')
    : services.filter(s => s.id === 'household-linens' || s.id === 'express-care');

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#42B895] px-3.5 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] border border-transparent dark:border-[#42B895]/30 inline-block">
          Complete Fabric Care Portfolio
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#172B3A] dark:text-white tracking-tight transition-colors">
          Specialized Garment & Household Services
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed transition-colors">
          From everyday cottons to ceremonial silks, every garment is treated with tailored bio-detergents, controlled temperature drying, and precision finishing.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'daily', label: 'Daily Laundry (Kg)' },
            { id: 'delicate', label: 'Delicate & Dry Clean' },
            { id: 'heavy', label: 'Household & Express' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] shadow-sm'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredServices.map((srv) => (
          <div
            key={srv.id}
            id={srv.id}
            className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col md:flex-row justify-between"
          >
            <div className="md:w-5/12 relative h-56 md:h-auto bg-slate-100 dark:bg-slate-800">
              <img
                src={srv.image}
                alt={srv.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#172B3A]/90 dark:bg-slate-900/90 text-white backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold">
                {srv.turnaround}
              </div>
            </div>

            <div className="p-6 md:w-7/12 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#42B895]">Min order: {srv.minOrder}</span>
                  {srv.popular && (
                    <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895]">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-[#172B3A] dark:text-white mt-2">{srv.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{srv.description}</p>

                <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {srv.included.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#42B895] shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Standard Rate</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold text-[#172B3A] dark:text-white">₹{srv.price}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">/{srv.unit}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBook(srv.id)}
                  className="px-5 py-2.5 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] text-xs font-bold hover:bg-[#223c50] dark:hover:bg-[#38a081] transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <CalendarPlus className="w-4 h-4 text-[#42B895] dark:text-[#0B131B]" />
                  <span>Book This Service</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fabric Quality Care Protocol */}
      <div className="bg-[#DDF5E9]/40 dark:bg-slate-850 rounded-3xl p-8 border border-[#42B895]/30 dark:border-slate-800 transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-[#42B895]/40 flex items-center justify-center text-[#42B895] shrink-0 shadow-xs">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#172B3A] dark:text-white">Organic Enzyme Detergents</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Free of optical brighteners and harsh sulfates to protect fiber longevity.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-[#42B895]/40 flex items-center justify-center text-[#42B895] shrink-0 shadow-xs">
              <Flame className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#172B3A] dark:text-white">High-Pressure Steam Boiler</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Zero scorch marks; sanitized with 140°C continuous steam pressure.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-[#42B895]/40 flex items-center justify-center text-[#42B895] shrink-0 shadow-xs">
              <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#172B3A] dark:text-white">Garment Passport Barcodes</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Individual garment tracking preventing cross-customer mix-ups.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

