import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Building2, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

export default function ContactPage() {
  const { showToast } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: '',
    apartmentName: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your message has been dispatched to Freshfold Concierge Support!', 'success');
  };

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#42B895] px-3.5 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] border border-transparent dark:border-[#42B895]/30 inline-block">
          We Are Here To Help
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#172B3A] dark:text-white tracking-tight transition-colors">
          Get in Touch with Freshfold
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-300 transition-colors">
          Have questions about your order, want to register your residential complex, or need custom laundry solutions?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-xs space-y-6 transition-colors">
            <h3 className="text-xl font-bold text-[#172B3A] dark:text-white">Customer Concierge</h3>
            
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] shrink-0">
                  <Phone className="w-5 h-5 text-[#42B895]" />
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Toll-Free Phone Line</span>
                  <a href="tel:+918004563653" className="font-bold text-[#172B3A] dark:text-white hover:text-[#42B895] dark:hover:text-[#42B895]">
                    +91 (800) 456-FOLD / +91 98450 00112
                  </a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Mon - Sun: 06:30 AM - 10:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] shrink-0">
                  <Mail className="w-5 h-5 text-[#42B895]" />
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Direct Support Desk</span>
                  <a href="mailto:care@freshfold.in" className="font-bold text-[#172B3A] dark:text-white hover:text-[#42B895] dark:hover:text-[#42B895]">
                    care@freshfold.in
                  </a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Average response under 15 minutes</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#DDF5E9] dark:bg-[#133328] text-[#172B3A] dark:text-[#42B895] shrink-0">
                  <MapPin className="w-5 h-5 text-[#42B895]" />
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Central Eco-Hub & Facility</span>
                  <p className="font-bold text-[#172B3A] dark:text-white">
                    Plot 18, Outer Ring Road Tech Park Corridor, Bellandur, Bangalore 560103
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Apartment partnership highlight */}
          <div id="partner" className="bg-[#172B3A] text-white rounded-3xl p-6 border border-slate-700 space-y-3">
            <div className="flex items-center gap-2 text-[#42B895] font-bold text-xs uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>Are You an RWA / Apartment Manager?</span>
            </div>
            <h4 className="text-base font-bold">Onboard Your Community for Free</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              We provide smart locker stands, EV charging van routes, and 10% lifetime member discounts for all verified residents in your building.
            </p>
          </div>
        </div>

        {/* Right: Interactive Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-xs transition-colors">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#DDF5E9] dark:bg-[#133328] text-[#42B895] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#172B3A] dark:text-white">Thank You! Message Dispatched</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Our support team has logged your inquiry. If you requested a callback, a coordinator will reach out shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] text-xs font-bold cursor-pointer"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-[#172B3A] dark:text-white">Send Us a Message</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Fill out the form below and we will connect with you immediately.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Deshmukh"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98450 12345"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ananya@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Inquiry Category
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden bg-white"
                  >
                    <option value="general">General Laundry Question</option>
                    <option value="society">Apartment Society / RWA Partnership</option>
                    <option value="garment">Garment Care Advice</option>
                    <option value="corporate">Commercial Bulk Linen Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Apartment or Residential Complex (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Green Glen Palms, Bellandur"
                  value={formData.apartmentName}
                  onChange={(e) => setFormData({ ...formData, apartmentName: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Your Message or Special Request *
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="How can we assist you today?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#172B3A] text-white font-bold text-xs sm:text-sm hover:bg-[#223c50] transition shadow-md flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#42B895]" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

