import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  HelpCircle, 
  AlertTriangle, 
  Plus, 
  Camera, 
  Send, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  MessageSquare,
  Image as ImageIcon
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';

export default function ComplaintsSupportPage() {
  const { complaints, addComplaint, orders } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderId, setOrderId] = useState(orders[0]?.id || 'FF-8821');
  const [category, setCategory] = useState('Missing Garment Notice');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [photoMock, setPhotoMock] = useState(null);

  const handlePhotoSelect = (e) => {
    // Generate simulated image preview
    const file = e.target.files?.[0];
    if (file) {
      setPhotoMock(URL.createObjectURL(file));
    } else {
      setPhotoMock('https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=400&q=80');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addComplaint({
      orderId,
      customerName: 'Priya Sharma',
      customerPhone: '+91 98451 98765',
      buildingName: 'Green Glen Palms (Flat 402)',
      category,
      subject,
      description,
      priority: 'High',
      photoUrl: photoMock
    });

    setIsModalOpen(false);
    setSubject('');
    setDescription('');
    setPhotoMock(null);
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#172B3A]">Support & Issue Resolution</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Submit inquiries, missing garment reports, or stain queries with photo verification.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] shadow-sm transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#42B895]" />
          <span>Submit Support Ticket</span>
        </button>
      </div>

      {/* Ticket List */}
      <div className="space-y-4">
        {complaints.map((ticket) => (
          <div
            key={ticket.id}
            className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#172B3A] bg-slate-100 px-2.5 py-1 rounded-md">
                  #{ticket.id}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                  {ticket.category}
                </span>
                <span className="text-xs text-slate-400">Order #{ticket.orderId}</span>
              </div>

              <StatusBadge status={ticket.status} size="sm" />
            </div>

            <div>
              <h4 className="text-base font-bold text-[#172B3A]">{ticket.subject}</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {ticket.description}
              </p>
            </div>

            {/* If photo attached */}
            {ticket.photoUrl && (
              <div className="pt-2">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">Attached Garment Photo:</span>
                <img
                  src={ticket.photoUrl}
                  alt="Customer attachment"
                  className="w-32 h-24 object-cover rounded-xl border border-slate-200"
                />
              </div>
            )}

            {/* Staff resolution or investigation note */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 space-y-1">
              <div className="flex items-center justify-between font-semibold">
                <span className="text-[#172B3A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#42B895]" />
                  Lead Assigned: {ticket.assignedTo}
                </span>
                <span className="text-slate-400 font-normal">{ticket.createdAt}</span>
              </div>
              <p className="text-slate-600 leading-relaxed pt-1">
                <strong>Status Update:</strong> {ticket.resolutionNote}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* New Ticket Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Report a Garment Issue or Complaint">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Select Related Order
            </label>
            <select
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
            >
              {orders.map((o) => (
                <option key={o.id} value={o.id}>
                  Order #{o.id} — {o.serviceName} ({o.pickupDate})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Issue Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
            >
              <option value="Missing Garment Notice">Missing Garment Notice</option>
              <option value="Stain or Wash Quality Concern">Stain or Wash Quality Concern</option>
              <option value="Delivery Delay Inquiry">Delivery Delay Inquiry</option>
              <option value="Fabric Care / Instruction Query">Fabric Care / Instruction Query</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Subject Headline *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Missing blue linen shirt from bag"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Description of Discrepancy *
            </label>
            <textarea
              rows="3"
              required
              placeholder="Please provide details so our intake desk can check camera footage and logs..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
            />
          </div>

          {/* Image Upload Simulator (PRD Feature 6) */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Attach Photo of Garment or Tag (Optional)
            </label>
            <div className="flex items-center gap-3">
              <label className="cursor-pointer px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-2">
                <Camera className="w-4 h-4 text-slate-500" />
                <span>Upload Image</span>
                <input type="file" accept="image/*" onChange={handlePhotoSelect} className="hidden" />
              </label>
              {photoMock && (
                <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Photo Attached
                </span>
              )}
            </div>
            {photoMock && (
              <div className="mt-2">
                <img src={photoMock} alt="Preview" className="w-24 h-20 object-cover rounded-lg border" />
              </div>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5 text-[#42B895]" />
              <span>Submit Ticket</span>
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

