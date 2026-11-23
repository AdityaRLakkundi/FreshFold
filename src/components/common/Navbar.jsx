import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Menu, 
  X, 
  ArrowRight, 
  CalendarPlus, 
  User, 
  Layers, 
  LogIn, 
  ShieldCheck, 
  LogOut,
  Building,
  CheckCircle2
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentRole, currentUser, switchRole } = useApp();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Apartments', path: '/about#apartments' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'FAQ', path: '/faq' },
  ];

  const handleBookNow = () => {
    // If not logged in as customer, auto switch or take to customer book
    if (currentRole !== 'customer') {
      switchRole('customer');
    }
    navigate('/customer/book');
  };

  const getDashboardPath = () => {
    switch (currentRole) {
      case 'customer': return '/customer';
      case 'staff': return '/staff';
      case 'management': return '/management';
      case 'admin': return '/admin';
      default: return '/login';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-[#172B3A] flex items-center justify-center text-[#42B895] shadow-md group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold tracking-tight text-[#172B3A]">Freshfold</span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-[#DDF5E9] text-[#172B3A]">
                  Smart Care
                </span>
              </div>
              <p className="text-[11px] text-[#6B7280] font-medium hidden sm:block">Laundry Day, Made Effortless.</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'text-[#172B3A] bg-[#DDF5E9]/60 font-semibold shadow-2xs'
                      : 'text-[#6B7280] hover:text-[#172B3A] hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {currentRole !== 'guest' ? (
              <div className="flex items-center gap-2">
                <Link
                  to={getDashboardPath()}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-[#172B3A] hover:bg-slate-200 transition"
                >
                  <User className="w-4 h-4 text-[#42B895]" />
                  <span>My Portal ({currentRole})</span>
                </Link>
                <button
                  onClick={() => switchRole('guest')}
                  title="Sign out to Public Guest"
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                  aria-label="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-[#172B3A] hover:bg-slate-50 transition"
              >
                <LogIn className="w-4 h-4 text-slate-500" />
                <span>Sign In</span>
              </Link>
            )}

            <button
              onClick={handleBookNow}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#172B3A] hover:bg-[#223c50] shadow-sm hover:shadow transition-all group"
            >
              <CalendarPlus className="w-4 h-4 text-[#42B895] group-hover:scale-110 transition-transform" />
              <span>Book a Pickup</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={handleBookNow}
              className="sm:hidden px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#172B3A]"
            >
              Book Pickup
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#172B3A] hover:bg-slate-100 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-base font-medium text-[#263238] hover:bg-[#DDF5E9]/50 hover:text-[#172B3A]"
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            {currentRole !== 'guest' ? (
              <Link
                to={getDashboardPath()}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-slate-100 text-[#172B3A]"
              >
                <User className="w-4 h-4 text-[#42B895]" />
                Go to {currentRole.toUpperCase()} Portal
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-slate-200 text-[#172B3A]"
              >
                <LogIn className="w-4 h-4" />
                Sign In to Freshfold
              </Link>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleBookNow();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-[#172B3A] shadow-md"
            >
              <CalendarPlus className="w-4 h-4 text-[#42B895]" />
              Book a Pickup Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

