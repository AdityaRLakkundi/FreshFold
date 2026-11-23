import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Receipt, Download, CreditCard, CheckCircle2, Eye, Printer, Sparkles } from 'lucide-react';
import Modal from '../../components/common/Modal';

export default function PaymentInvoicesPage() {
  const { orders } = useApp();
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#172B3A]">Payments & Tax Invoices</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Download GST-compliant tax receipts and review payment transactions.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#DDF5E9] text-[#172B3A] self-start sm:self-auto">
          <CreditCard className="w-4 h-4 text-[#42B895]" />
          <span>Apartment Ledger Linked: Green Glen Palms</span>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base font-bold text-[#172B3A]">Billing Statements</h3>
          <span className="text-xs text-slate-400 font-medium">{orders.length} Invoices Found</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100">
              <tr>
                <th className="px-5 py-3.5">Invoice #</th>
                <th className="px-5 py-3.5">Order Ref</th>
                <th className="px-5 py-3.5">Service Care</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Payment Mode</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5 font-mono text-slate-600 font-semibold">
                    INV-{o.id.replace('FF-', '')}
                  </td>
                  <td className="px-5 py-3.5 font-bold text-[#172B3A]">#{o.id}</td>
                  <td className="px-5 py-3.5 text-slate-700">{o.serviceName}</td>
                  <td className="px-5 py-3.5 font-black text-[#172B3A]">₹{o.totalAmount}</td>
                  <td className="px-5 py-3.5 text-slate-600">{o.paymentMethod || 'UPI'}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-[#42B895]" />
                      {o.paymentStatus}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => setSelectedInvoice(o)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#172B3A] transition inline-flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Receipt</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      {selectedInvoice && (
        <Modal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          title={`Official Tax Receipt — #${selectedInvoice.id}`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-6 text-xs sm:text-sm">
            {/* Invoice Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#172B3A] text-[#42B895] flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#172B3A] text-base">Freshfold Technologies</h4>
                  <p className="text-[11px] text-slate-400">GSTIN: 29AABCF9821K1Z2</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-slate-700 block">
                  INV-{selectedInvoice.id.replace('FF-', '')}
                </span>
                <span className="text-[11px] text-slate-400">{selectedInvoice.createdAt}</span>
              </div>
            </div>

            {/* Bill To */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Billed To:</span>
                <p className="font-bold text-[#172B3A] mt-0.5">{selectedInvoice.customerName}</p>
                <p className="text-slate-500">{selectedInvoice.fullAddress}</p>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Payment Details:</span>
                <p className="font-bold text-[#172B3A] mt-0.5">{selectedInvoice.paymentMethod}</p>
                <p className="text-emerald-700 font-semibold">{selectedInvoice.paymentStatus}</p>
              </div>
            </div>

            {/* Line items */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-50 p-2.5 text-[11px] font-bold text-slate-500 uppercase flex justify-between">
                <span>Description</span>
                <span>Amount</span>
              </div>
              <div className="p-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span>
                    {selectedInvoice.serviceName} ({selectedInvoice.totalItemsCount || 12} garments, ~
                    {selectedInvoice.totalEstimatedWeightKg || 4.8} kg)
                  </span>
                  <span className="font-bold">₹{selectedInvoice.subtotal}</span>
                </div>
                {selectedInvoice.communityDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Apartment Group Pass 10% Rebate</span>
                    <span className="font-bold">-₹{selectedInvoice.communityDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Eco Cleaning CGST (2.5%) + SGST (2.5%)</span>
                  <span>₹{selectedInvoice.tax}</span>
                </div>
              </div>
              <div className="bg-slate-50 p-3 border-t border-slate-200 flex justify-between text-sm font-black text-[#172B3A]">
                <span>Total Paid:</span>
                <span>₹{selectedInvoice.totalAmount}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="px-5 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
}

