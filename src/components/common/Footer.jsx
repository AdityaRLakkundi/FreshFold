import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Building2, 
  ShieldCheck, 
  HeartHandshake, 
  Leaf,
  ArrowRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#172B3A] text-slate-300 pt-16 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top eco callout banner */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-800/60 p-6 md:p-8 rounded-3xl border border-slate-700 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#42B895]/20 border border-[#42B895]/40 flex items-center justify-center text-[#42B895] shrink-0">
              <Leaf className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-white text-lg font-bold">100% Eco-Responsible Community Laundry</h4>
              <p className="text-slate-400 text-sm max-w-xl">
                We recycle 65% of wash water via smart micro-filtration and group apartment collections to cut urban carbon emissions.
              </p>
            </div>
          </div>
          <Link
            to="/about#eco"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#42B895] text-[#172B3A] font-bold text-sm hover:bg-[#379e7f] transition shrink-0"
          >
            <span>Learn About Eco Care</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Main 4-column footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#172B3A]">
                <Sparkles className="w-5 h-5 text-[#42B895]" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">Freshfold</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Smart laundry and dry-cleaning infrastructure designed for apartment communities and busy homes. Digital Garment Passport, automated grouped pickups, and effortless doorstep garment care.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#42B895] shrink-0" />
                <span>Central Eco-Hub, Outer Ring Road, Bellandur, Bangalore 560103</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#42B895] shrink-0" />
                <span>+91 (800) 456-FOLD / +91 98450 00112</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#42B895] shrink-0" />
                <span>care@freshfold.in | support@freshfold.in</span>
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h5 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Services</h5>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services#wash-fold" className="hover:text-white transition">Wash & Precision Fold</Link></li>
              <li><Link to="/services#wash-iron" className="hover:text-white transition">Wash & Steam Iron</Link></li>
              <li><Link to="/services#steam-iron" className="hover:text-white transition">Steam Press Only</Link></li>
              <li><Link to="/services#dry-cleaning" className="hover:text-white transition">Delicate Eco Dry Cleaning</Link></li>
              <li><Link to="/services#household" className="hover:text-white transition">Bedsheets & Curtains</Link></li>
              <li><Link to="/services#express" className="hover:text-white transition">Express 6-Hour Bay</Link></li>
            </ul>
          </div>

          {/* Col 3: Apartment Residents */}
          <div>
            <h5 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Apartment Tech</h5>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about#apartments" className="hover:text-white transition">Grouped Building Pickups</Link></li>
              <li><Link to="/customer/garment-checklist" className="hover:text-white transition">Digital Garment Passport</Link></li>
              <li><Link to="/pricing#community" className="hover:text-white transition">Community Discount Plans</Link></li>
              <li><Link to="/contact#partner" className="hover:text-white transition">RWA & Society Onboarding</Link></li>
              <li><Link to="/management" className="hover:text-white transition">Apartment Manager Portal</Link></li>
            </ul>
          </div>

          {/* Col 4: Portals & Help */}
          <div>
            <h5 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Quick Portals</h5>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/customer" className="hover:text-white transition">Customer Dashboard</Link></li>
              <li><Link to="/staff" className="hover:text-white transition">Laundry Staff Portal</Link></li>
              <li><Link to="/management" className="hover:text-white transition">Apartment Management</Link></li>
              <li><Link to="/admin" className="hover:text-white transition">Operations Admin</Link></li>
              <li><Link to="/faq" className="hover:text-white transition">Frequently Asked Questions</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Support & Complaints</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright and disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Freshfold Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-slate-400">Prototype for Academic Mini-Project Demonstration</span>
            <Link to="/faq" className="hover:text-slate-400 transition">Privacy Policy</Link>
            <Link to="/faq" className="hover:text-slate-400 transition">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

