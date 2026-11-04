import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
  Percent
} from 'lucide-react';

export default function RegisterPage() {
  const { buildings, switchRole, showToast } = useApp();
  const navigate = useNavigate();

  const [addressType, setAddressType] = useState('apartment');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    buildingId: 'bldg-1',
    tower: 'Tower B',
    flatNumber: '',
    street: '',
    city: 'Bangalore'
  });

  const selectedBuilding = buildings.find(b => b.id === formData.buildingId) || buildings[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(`Account created for ${formData.name}! Welcome to Freshfold.`, 'success');
    switchRole('customer');
    navigate('/customer');
  };

  return (
    <div className="py-12 sm:py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-[#172B3A] text-[#42B895] flex items-center justify-center mx-auto shadow-md">
          <Sparkles className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-extrabold text-[#172B3A]">Join Freshfold</h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Create your account for effortless doorstep laundry and Digital Garment Passports.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        
        {/* Address Type Toggle */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => setAddressType('apartment')}
            className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between ${
              addressType === 'apartment'
                ? 'border-[#42B895] bg-[#DDF5E9]/40 ring-2 ring-[#42B895]/20'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <span className="font-bold text-sm block text-[#172B3A]">Apartment Resident</span>
              <span className="text-xs text-slate-500">10% Group Rebate</span>
            </div>
            <Building2 className={`w-5 h-5 ${addressType === 'apartment' ? 'text-[#42B895]' : 'text-slate-400'}`} />
          </button>

          <button
            type="button"
            onClick={() => setAddressType('independent')}
            className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between ${
              addressType === 'independent'
                ? 'border-[#42B895] bg-[#DDF5E9]/40 ring-2 ring-[#42B895]/20'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <span className="font-bold text-sm block text-[#172B3A]">Independent House</span>
              <span className="text-xs text-slate-500">Doorstep pickups</span>
            </div>
            <Home className={`w-5 h-5 ${addressType === 'independent' ? 'text-[#42B895]' : 'text-slate-400'}`} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Priya Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98451 98765"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="priya@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password *
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
              />
            </div>
          </div>

          {/* Conditional location inputs */}
          {addressType === 'apartment' ? (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Apartment Society
                </label>
                <select
                  value={formData.buildingId}
                  onChange={(e) => setFormData({ ...formData, buildingId: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white"
                >
                  {buildings.map((b) => (
                    <option key={b.id} value={b.id}>{b.name} — {b.address}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Tower / Wing
                  </label>
                  <select
                    value={formData.tower}
                    onChange={(e) => setFormData({ ...formData, tower: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white"
                  >
                    {selectedBuilding.towers.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Flat Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 402"
                    value={formData.flatNumber}
                    onChange={(e) => setFormData({ ...formData, flatNumber: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Street Address & Landmark
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Villa 14, Palm Meadows, Whitefield"
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#172B3A] text-white font-bold text-xs sm:text-sm hover:bg-[#223c50] transition shadow-md flex items-center justify-center gap-2 pt-3"
          >
            <UserCheck className="w-4 h-4 text-[#42B895]" />
            <span>Complete Registration & Open Dashboard</span>
          </button>

          <p className="text-center text-xs text-slate-500 pt-2">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#172B3A] hover:text-[#42B895]">
              Sign in
            </Link>
          </p>
        </form>
      </div>

    </div>
  );
}
