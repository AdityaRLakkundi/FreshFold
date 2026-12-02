import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, HelpCircle, ShieldCheck, Truck, CreditCard, Sparkles } from 'lucide-react';

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'booking', label: 'Booking & Scheduling' },
    { id: 'passport', label: 'Digital Garment Passport' },
    { id: 'apartments', label: 'Apartment Group Van' },
    { id: 'pricing', label: 'Pricing & Billing' },
    { id: 'quality', label: 'Quality & Stain Policy' },
  ];

  const allFaqs = [
    {
      cat: 'booking',
      q: 'How does pickup scheduling work for apartment residents?',
      a: 'We operate scheduled morning (07:30 - 09:00 AM) and evening (06:30 - 08:00 PM) electric van routes at registered partner apartment communities. You can choose a slot that suits you, and our driver will collect directly from your flat door.'
    },
    {
      cat: 'booking',
      q: 'Can I request an express same-day return?',
      a: 'Yes! Our Express 6-Hour service operates from 08:00 AM to 02:00 PM daily. Items picked up in the morning are washed, dried, steam ironed, and delivered back before 08:00 PM the same day.'
    },
    {
      cat: 'passport',
      q: 'What is the Digital Garment Passport and why is it mandatory?',
      a: 'The Digital Garment Passport is your itemized intake manifest. It records garment types, counts, colors, pre-existing tears or loose buttons, and special wash instructions. Because our intake desk verifies the physical bag against this passport, loss or condition disputes are virtually eliminated.'
    },
    {
      cat: 'passport',
      q: 'What if staff find a stain that I forgot to log during booking?',
      a: 'Our intake desk inspects every piece under high-intensity color-calibrated lighting. If pre-existing stains, burn holes, or missing buttons are detected, staff add an intake note to your passport and notify you via your customer dashboard.'
    },
    {
      cat: 'apartments',
      q: 'Does apartment management see what clothes I send?',
      a: 'No. Resident privacy is strictly protected. The Apartment Management dashboard displays only aggregated logistical counts (flat number, scheduled collection slot, and collection status). Individual garment items, dry cleaning manifests, and billing details are cryptographically restricted to you and the laundry technicians.'
    },
    {
      cat: 'apartments',
      q: 'How does my apartment community qualify for the 10% group rebate?',
      a: 'Any residential community with 25 or more enrolled flats automatically qualifies for our zero-emission EV collection route and unlocks the 10% lifetime community discount for all residents.'
    },
    {
      cat: 'pricing',
      q: 'How is the final price calculated if clothes are wet or dirty?',
      a: 'Pricing is based on dry garment weight or piece count. Our mobile route executive weighs the bag at your doorstep with a digital hanging scale. If garments are damp from rain, our staff will note it and calibrate appropriately.'
    },
    {
      cat: 'pricing',
      q: 'What payment modes are accepted?',
      a: 'We accept UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards, Net Banking, and Cash on Delivery. You only pay after your clothes are weighed or delivered back.'
    },
    {
      cat: 'quality',
      q: 'What is your missing garment or damage compensation policy?',
      a: 'In the extremely unlikely event of damage or loss verified against your Digital Garment Passport, Freshfold guarantees prompt investigation within 4 hours and compensation up to 10x the service charge or garment depreciated market value.'
    }
  ];

  const filtered = allFaqs.filter((f) => {
    const matchesCat = selectedCat === 'all' || f.cat === selectedCat;
    const matchesSearch = f.q.toLowerCase().includes(searchTerm.toLowerCase()) || f.a.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-12 sm:py-16 space-y-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#42B895] px-3.5 py-1 rounded-full bg-[#DDF5E9] dark:bg-[#133328] border border-transparent dark:border-[#42B895]/30 inline-block">
          Help & Knowledge Base
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#172B3A] dark:text-white tracking-tight transition-colors">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-300 transition-colors">
          Find instant answers regarding pickup routines, the Digital Garment Passport, pricing, and apartment benefits.
        </p>

        {/* Search Input */}
        <div className="relative max-w-md mx-auto pt-4">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-7" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions (e.g. passport, refund, express)..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172B3A] dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-[#42B895] shadow-xs"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCat(c.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedCat === c.id
                ? 'bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] shadow-xs'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            No matching questions found for "{searchTerm}".
          </div>
        ) : (
          filtered.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-850 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#172B3A] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#42B895] shrink-0" />
                    <span>{item.q}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#42B895] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}

