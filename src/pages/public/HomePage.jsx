import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  CalendarPlus, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  Clock, 
  Building2, 
  Leaf, 
  Layers, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  Percent, 
  Award, 
  Zap, 
  Smile,
  Check,
  Package,
  Droplets
} from 'lucide-react';

export default function HomePage() {
  const { services, currentRole, currentUser } = useApp();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const handleBookNow = (serviceId) => {
    if (currentRole === 'customer' && currentUser) {
      navigate('/customer/book');
    } else {
      navigate('/login?role=customer');
    }
  };

  const faqs = [
    {
      q: 'How does the Apartment Grouped Pickup work?',
      a: 'If your apartment is a Freshfold Partner Community, our 100% electric collection vans visit your complex in coordinated morning (07:30 - 09:00 AM) and evening slots. You get a flat 10% community rebate and zero doorstep collection charges.'
    },
    {
      q: 'What is the Digital Garment Passport™?',
      a: 'Before your clothes leave your doorstep, your garment counts, colors, pre-existing conditions (such as missing buttons or existing ink spots), and care preferences are digitally logged. Our intake desk verifies every item against this passport, guaranteeing complete peace of mind.'
    },
    {
      q: 'What detergents and cleaning solutions do you use?',
      a: 'We use non-toxic, hypoallergenic, bio-enzyme detergents that are gentle on fabrics, baby-skin safe, and biodegradable. For dry cleaning, we employ gentle hydrocarbon solvents rather than harmful perchloroethylene.'
    },
    {
      q: 'How fast can I get my clothes back?',
      a: 'Standard turnaround is 24 hours for Wash & Fold and Steam Pressing. If you need clean clothes urgently, our Express 6-Hour bay guarantees pickup to delivery in under six hours.'
    },
    {
      q: 'Do I have to weigh my laundry before booking?',
      a: 'No! Our mobile field executives carry calibrated digital hanging scales. They weigh your laundry bag right at your doorstep in front of you and confirm the final weight before departure.'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Radhika Sen',
      role: 'Resident, Green Glen Palms (Tower B)',
      comment: 'The Digital Garment Passport is revolutionary. I used to be nervous sending expensive silk sarees to local dhobis. Freshfold documented every zari border and delivered them immaculately packed.',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Aditya Kulkarni',
      role: 'Tech Lead & Resident, Prestige Lakeside',
      comment: 'The apartment morning slot is seamless. Driver Ramesh rings the bell at 8:00 AM, takes the bag, and next evening I have crisp shirts on hangers ready for my Monday boardroom presentations.',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Sunil Mehta',
      role: 'Apartment RWA Secretary',
      comment: 'Partnering with Freshfold cleared our basement gates of 15 different unverified laundry vendors. One reliable electric van comes at fixed times, and the community dashboard gives us full oversight while protecting resident privacy.',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* SECTION 2: HERO BANNER WITH SUITABLE LAUNDRY BACKGROUND IMAGE & OVERLAYS */}
      <section className="relative overflow-hidden pt-12 md:pt-20 pb-16 md:pb-24 transition-colors duration-300">
        {/* Suitable Crisp Laundry Care Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=2000&q=80"
            alt="Pristine fresh folded laundry background"
            className="w-full h-full object-cover object-center filter blur-[1px] scale-105 opacity-35 dark:opacity-20 transition-opacity duration-300"
          />
          {/* Dual-Mode Responsive Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/70 dark:from-[#070D13]/98 dark:via-[#0B131B]/95 dark:to-[#070D13]/85 transition-colors duration-300" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#DDF5E9]/40 via-transparent to-[#FAFCFB] dark:from-[#133328]/40 dark:via-transparent dark:to-[#070D13] transition-colors duration-300" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF5E9] dark:bg-[#133328] border border-[#42B895]/40 text-[#172B3A] dark:text-[#42B895] text-xs font-bold uppercase tracking-wider shadow-2xs">
                <Sparkles className="w-4 h-4 text-[#42B895]" />
                Next-Gen Garment Logistics & Care
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#172B3A] dark:text-white tracking-tight leading-[1.15] transition-colors">
                Laundry Day, <br />
                <span className="text-[#42B895]">Made Effortless.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#6B7280] dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal transition-colors">
                Professional laundry, steam pressing, and delicate dry cleaning — collected right from your apartment door, tracked with our Digital Garment Passport, and returned fresh on schedule.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => handleBookNow()}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] font-bold text-base hover:bg-[#223c50] dark:hover:bg-[#38a081] shadow-lg shadow-slate-900/10 hover:shadow-xl transition-all flex items-center justify-center gap-3 group cursor-pointer"
                >
                  <CalendarPlus className="w-5 h-5 text-[#42B895] dark:text-[#0B131B] group-hover:scale-110 transition-transform" />
                  <span>Book a Pickup Now</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 dark:text-[#0B131B]" />
                </button>

                <Link
                  to="/services"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#172B3A] dark:text-white font-bold text-base hover:bg-slate-50 dark:hover:bg-slate-750 transition-all flex items-center justify-center gap-2 shadow-2xs"
                >
                  <span>Explore Services</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80 dark:border-slate-800 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <p className="text-2xl font-extrabold text-[#172B3A] dark:text-white">100%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Garment Traceability</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#172B3A] dark:text-white">24h</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Standard Return</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#42B895]">10% Off</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Apartment Slots</p>
                </div>
              </div>
            </div>

            {/* Right Visual Direction with floating cards */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Main Hero Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-700 bg-slate-900 aspect-4/5 sm:aspect-square lg:aspect-4/5">
                  <img
                    src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80"
                    alt="Freshfold pristine laundry care"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172B3A]/90 via-[#172B3A]/20 to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#42B895] px-2.5 py-1 rounded-full bg-slate-900/80 border border-[#42B895]/30">
                      Live Collection Van
                    </span>
                    <h3 className="text-lg font-bold mt-2">Green Glen Palms Route Active</h3>
                    <p className="text-xs text-slate-300">Driver Ramesh • Slot 07:30 - 09:00 AM</p>
                  </div>
                </div>

                {/* Floating Card 1: Passport Verified */}
                <div className="absolute -top-6 -left-6 bg-white dark:bg-slate-850 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700/80 flex items-center gap-3 animate-pulse-slow hidden sm:flex">
                  <div className="w-10 h-10 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-[#42B895]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#172B3A] dark:text-white">Digital Passport Sealed</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">12 Items Counted & Inspected</p>
                  </div>
                </div>

                {/* Floating Card 2: Eco Impact */}
                <div className="absolute -bottom-6 -right-4 bg-white dark:bg-slate-850 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700/80 flex items-center gap-3 hidden sm:flex">
                  <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-400 flex items-center justify-center">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#172B3A] dark:text-white">42L Water Conserved</p>
                    <p className="text-[11px] text-[#42B895] font-semibold">Eco Smart Wash Cycle</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICE CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
            Tailored Care For Every Fabric
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] dark:text-white mt-1.5 transition-colors">
            Our Signature Laundry Services
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            From daily work shirts to heavy quilts and designer silks, our eco-friendly care protocols deliver pristine results every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="group bg-white dark:bg-slate-850 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#42B895]/50 dark:hover:border-[#42B895]/60 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={srv.image}
                    alt={srv.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-[#172B3A] dark:text-white shadow-xs">
                    {srv.turnaround}
                  </div>
                  {srv.popular && (
                    <div className="absolute top-4 right-4 bg-[#42B895] text-[#172B3A] px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-xs">
                      Resident Choice
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#172B3A] dark:text-white group-hover:text-[#42B895] transition-colors">
                    {srv.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-normal">
                    {srv.description}
                  </p>

                  {/* Highlights checklist */}
                  <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {srv.included.slice(0, 3).map((inc, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#42B895] shrink-0 stroke-[2.5]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price and Action Footer */}
              <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800 mt-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Starting from</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold text-[#172B3A] dark:text-white">₹{srv.price}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">/{srv.unit}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBookNow(srv.id)}
                  className="px-4 py-2.5 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] text-xs font-bold hover:bg-[#223c50] dark:hover:bg-[#38a081] transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>Book Service</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#42B895] dark:text-[#0B131B]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS */}
      <section className="bg-slate-900 text-white py-20 rounded-3xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
              Effortless Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1.5">
              How Freshfold Works
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Three simple steps to crisp, fresh, and flawlessly cared-for wardrobe essentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 relative flex flex-col justify-between">
              <div>
                <span className="w-12 h-12 rounded-2xl bg-[#42B895] text-[#172B3A] font-extrabold text-lg flex items-center justify-center shadow-md mb-6">
                  01
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Book & Log Garments</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Select your apartment or address, choose service, and create your <strong>Digital Garment Passport</strong> with care notes in under 60 seconds.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-700/60 text-xs text-[#42B895] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero pre-payment required</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 relative flex flex-col justify-between">
              <div>
                <span className="w-12 h-12 rounded-2xl bg-[#42B895] text-[#172B3A] font-extrabold text-lg flex items-center justify-center shadow-md mb-6">
                  02
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Doorstep Weigh & Care</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Our route agent collects your bag, weighs it before your eyes, and moves it through eco-wash, gentle drum drying, and high-pressure steam pressing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-700/60 text-xs text-[#42B895] font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Barcode verified at intake desk</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 relative flex flex-col justify-between">
              <div>
                <span className="w-12 h-12 rounded-2xl bg-[#42B895] text-[#172B3A] font-extrabold text-lg flex items-center justify-center shadow-md mb-6">
                  03
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Fresh Return & Verify</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Delivered back in breathable garment bags on hangers or neatly folded. Inspect your clothes against your digital checklist before signing off.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-700/60 text-xs text-[#42B895] font-semibold flex items-center gap-1.5">
                <Truck className="w-4 h-4" />
                <span>100% On-time return guarantee</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: TRANSPARENT PRICING TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#DDF5E9]/50 dark:bg-slate-850 rounded-3xl border border-[#42B895]/30 dark:border-slate-800 p-8 sm:p-12 transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#172B3A] dark:text-[#42B895] px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-[#42B895]/40 inline-block">
                Honest Rates • Zero Hidden Surcharges
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] dark:text-white transition-colors">
                Predictable, Transparent Pricing
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Pay per kilogram for everyday laundry, or per piece for delicate ethnic wear and suits. Sample prices are illustrative until custom apartment quotes apply.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Wash & Fold</span>
                  <p className="text-lg font-bold text-[#172B3A] dark:text-white">₹89 / kg</p>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Wash & Steam Iron</span>
                  <p className="text-lg font-bold text-[#172B3A] dark:text-white">₹129 / kg</p>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Steam Press Only</span>
                  <p className="text-lg font-bold text-[#172B3A] dark:text-white">₹35 / pc</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 text-center">
              <h4 className="text-base font-bold text-[#172B3A] dark:text-white">Want to calculate your exact load?</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Use our interactive dynamic laundry calculator to estimate your laundry bill and compare apartment group subscription passes.
              </p>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] font-bold text-xs hover:bg-[#223c50] dark:hover:bg-[#38a081] transition shadow-xs"
              >
                <span>Open Full Pricing Calculator</span>
                <ArrowRight className="w-4 h-4 text-[#42B895] dark:text-[#0B131B]" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: APARTMENT LAUNDRY HIGHLIGHT */}
      <section id="apartments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#42B895] px-3 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] inline-block">
              Tailored For Residential Societies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172B3A] dark:text-white transition-colors">
              Why Apartment Complexes Love Freshfold
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We replace chaos at your apartment security gates with scheduled electric fleet rounds, dedicated collection points, and verified community discounts.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] shrink-0 mt-0.5">
                  <Building2 className="w-5 h-5 text-[#42B895]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#172B3A] dark:text-white">Tower & Flat-Specific Routing</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Drivers receive manifests grouped by tower and floor, cutting doorstep wait times to seconds.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] shrink-0 mt-0.5">
                  <Percent className="w-5 h-5 text-[#42B895]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#172B3A] dark:text-white">10% Community Rebate</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Residents in registered complexes automatically receive an ongoing 10% discount on grouped morning and evening slots.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-[#42B895]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#172B3A] dark:text-white">Gated Resident Privacy</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Apartment managers see community logistics progress while your personal garment contents remain 100% private.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link
                to="/about#apartments"
                className="px-6 py-3 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] font-bold text-xs hover:bg-[#223c50] dark:hover:bg-[#38a081] transition flex items-center gap-2"
              >
                <span>Explore Apartment Laundry</span>
                <ArrowRight className="w-4 h-4 text-[#42B895] dark:text-[#0B131B]" />
              </Link>
              <Link
                to="/contact#partner"
                className="text-xs font-bold text-[#172B3A] dark:text-slate-300 hover:text-[#42B895] dark:hover:text-[#42B895] transition underline underline-offset-4"
              >
                Onboard Your Society
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-100 dark:bg-slate-800/80 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-[#172B3A] dark:text-white">Today's Green Glen Palms Van</span>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                  Route KA-01-MJ-9921
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-500 dark:text-slate-400">Tower A (Flats 102, 304, 501):</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">Collected (07:45 AM)</span>
                </div>
                <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-500 dark:text-slate-400">Tower B (Flats 201, 402 [Priya]):</span>
                  <span className="font-bold text-blue-700 dark:text-blue-400">In Transit to Eco-Hub</span>
                </div>
                <div className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-500 dark:text-slate-400">Tower C (Flats 704, 802):</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">Evening Slot Scheduled</span>
                </div>
              </div>

              <div className="p-3 bg-[#DDF5E9] dark:bg-[#133328]/80 rounded-xl text-xs text-[#172B3A] dark:text-[#42B895] font-medium flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#42B895] shrink-0" />
                <span>Saved 24 km of individual courier trips today through batching.</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE US */}
      <section className="bg-slate-50 dark:bg-slate-900/60 py-16 border-y border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
              The Freshfold Difference
            </span>
            <h2 className="text-3xl font-extrabold text-[#172B3A] dark:text-white mt-1">
              Why Urban Households Trust Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Digital Garment Passport™',
                desc: 'Every garment is logged, counted, and inspected to prevent loss or condition disputes.'
              },
              {
                icon: Clock,
                title: 'Strict Punctuality',
                desc: 'Guaranteed 24-hour turnaround with scheduled slots so you are never left waiting.'
              },
              {
                icon: Droplets,
                title: '65% Water Recycled',
                desc: 'Commercial micro-filtration reuses wash rinse cycles responsibly.'
              },
              {
                icon: Zap,
                title: 'Zero Prepayment Stress',
                desc: 'Review final scale weight and pay upon delivery via UPI or Card.'
              },
              {
                icon: Building2,
                title: 'Apartment Van Synergy',
                desc: 'Grouped community slots reduce noise, pollution, and building security friction.'
              },
              {
                icon: Smile,
                title: 'Rapid Complaint Resolution',
                desc: 'Direct in-app ticket tracking with photo upload and guaranteed 4-hour support SLA.'
              }
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#42B895]" />
                  </div>
                  <h3 className="text-base font-bold text-[#172B3A] dark:text-white">{f.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS (With Academic Prototype Disclaimer) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
            Resident Stories
          </span>
          <h2 className="text-3xl font-extrabold text-[#172B3A] dark:text-white mt-1">
            Loved By Apartment Communities
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 italic">
            *Representative sample user personas created for academic prototype evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#42B895]"
                />
                <div>
                  <h4 className="text-xs font-bold text-[#172B3A] dark:text-white">{t.name}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9: EXPANDABLE FAQS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
            Got Questions?
          </span>
          <h2 className="text-3xl font-extrabold text-[#172B3A] dark:text-white mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#172B3A] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#42B895] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3 bg-slate-50/50 dark:bg-slate-800/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/faq"
            className="text-xs font-bold text-[#172B3A] dark:text-slate-300 hover:text-[#42B895] dark:hover:text-[#42B895] inline-flex items-center gap-1.5 transition underline underline-offset-4"
          >
            <span>View all 18 Help Center Questions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

    </div>
  );
}

