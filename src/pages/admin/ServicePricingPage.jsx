import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Tag, Edit, Check, Sparkles, Plus, Percent } from 'lucide-react';
import Modal from '../../components/common/Modal';

export default function ServicePricingPage() {
  const { services, updateServicePrice } = useApp();
  const [editingService, setEditingService] = useState(null);
  const [editPrice, setEditPrice] = useState('');

  const handleOpenEdit = (srv) => {
    setEditingService(srv);
    setEditPrice(String(srv.price));
  };

  const handleSavePrice = (e) => {
    e.preventDefault();
    if (editingService) {
      updateServicePrice(editingService.id, Number(editPrice));
      setEditingService(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Tag className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Service Catalog & Rate Controller</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Configure per-kg prices, express rush rates, and minimum pickup quantities.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{srv.id}</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {srv.turnaround}
                </span>
              </div>

              <h4 className="text-lg font-bold text-[#172B3A] mt-3">{srv.name}</h4>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{srv.description}</p>

              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Min Order:</span>
                  <span className="font-semibold">{srv.minOrder}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Standard Rate:</span>
                  <span className="font-bold text-[#172B3A]">₹{srv.price} /{srv.unit}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block font-medium">Active Price</span>
                <span className="text-2xl font-black text-[#172B3A]">₹{srv.price}</span>
              </div>

              <button
                onClick={() => handleOpenEdit(srv)}
                className="px-4 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] transition flex items-center gap-1.5"
              >
                <Edit className="w-3.5 h-3.5 text-[#42B895]" />
                <span>Adjust Price</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingService && (
        <Modal
          isOpen={!!editingService}
          onClose={() => setEditingService(null)}
          title={`Adjust Rate: ${editingService.name}`}
        >
          <form onSubmit={handleSavePrice} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                New Base Price (₹ per {editingService.unit})
              </label>
              <input
                type="number"
                min="10"
                max="1000"
                required
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full px-4 py-2.5 text-base font-bold rounded-xl border border-slate-300"
              />
            </div>

            <p className="text-xs text-slate-500">
              *Updating this price immediately updates the public website, pricing calculator, and booking wizard.
            </p>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#172B3A] text-xs font-bold"
              >
                Save New Rate
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

