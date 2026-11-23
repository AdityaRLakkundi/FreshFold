import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  User, 
  Mail, 
  Phone, 
  Building2, 
  ShieldCheck, 
  Bell, 
  Sparkles, 
  Check, 
  Droplets,
  Save
} from 'lucide-react';

export default function ProfileSettingsPage() {
  const { currentUser, showToast } = useApp();

  const [name, setName] = useState(currentUser?.name || 'Priya Sharma');
  const [email, setEmail] = useState(currentUser?.email || 'priya.sharma@example.com');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 98451 98765');
  const [starchLevel, setStarchLevel] = useState('Medium Crisp');
  const [detergentPref, setDetergentPref] = useState('Hypoallergenic Organic (Default)');
  const [notifications, setNotifications] = useState({
    whatsapp: true,
    sms: true,
    email: false
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Customer profile and garment care preferences saved!', 'success');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#172B3A]">Profile & Care Preferences</h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Tailor default wash handling, delivery contact numbers, and automatic WhatsApp updates.
        </p>
      </div>

      {/* Main Profile Card */}
      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Personal Details */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#172B3A] pb-3 border-b border-slate-100 flex items-center gap-2">
            <User className="w-4 h-4 text-[#42B895]" />
            Personal & Residence Credentials
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Mobile Number for OTP / Updates
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Apartment Community Unit
              </label>
              <input
                type="text"
                disabled
                value="Green Glen Palms — Flat 402, Tower B"
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 text-slate-500 cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Tailored Care Preferences */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#172B3A] pb-3 border-b border-slate-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#42B895]" />
            Default Garment Care Instructions
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Preferred Steam Starch Level (Formals)
              </label>
              <select
                value={starchLevel}
                onChange={(e) => setStarchLevel(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white"
              >
                <option value="Zero Starch (Soft)">Zero Starch (Soft Natural Cotton)</option>
                <option value="Medium Crisp">Medium Crisp (Recommended for Office Shirts)</option>
                <option value="Heavy Razor Press">Heavy Razor Press (Executive Creases)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Detergent Formula
              </label>
              <select
                value={detergentPref}
                onChange={(e) => setDetergentPref(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white"
              >
                <option value="Hypoallergenic Organic (Default)">Hypoallergenic Organic Enzyme (Gentle on Skin)</option>
                <option value="Lavender Essential Oil">Lavender & Aloe Blossom Scented</option>
                <option value="Unscented Medical Grade">Completely Unscented / Sensitive Allergy</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#172B3A] pb-3 border-b border-slate-100 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#42B895]" />
            Order Dispatch & Tracking Alerts
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <div>
                <span className="font-bold text-xs sm:text-sm text-[#172B3A] block">WhatsApp Order Status</span>
                <span className="text-xs text-slate-500">Live ping when driver arrives at your tower lobby</span>
              </div>
              <input
                type="checkbox"
                checked={notifications.whatsapp}
                onChange={(e) => setNotifications({ ...notifications, whatsapp: e.target.checked })}
                className="w-4 h-4 text-[#42B895] rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <div>
                <span className="font-bold text-xs sm:text-sm text-[#172B3A] block">SMS Handover Verification</span>
                <span className="text-xs text-slate-500">Secure delivery PIN code</span>
              </div>
              <input
                type="checkbox"
                checked={notifications.sms}
                onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
                className="w-4 h-4 text-[#42B895] rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-[#172B3A] text-white text-xs sm:text-sm font-bold hover:bg-[#223c50] shadow-md transition flex items-center gap-2"
          >
            <Save className="w-4 h-4 text-[#42B895]" />
            <span>Save Profile & Care Preferences</span>
          </button>
        </div>

      </form>

    </div>
  );
}

