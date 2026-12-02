import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Tag, Edit, Plus } from 'lucide-react';
import Modal from '../../components/common/Modal';

export default function ServicePricingPage() {
  const { services, updateService, addService } = useApp();
  const [editingService, setEditingService] = useState(null);
  const [editForm, setEditForm] = useState({ price: '', turnaround: '', minOrder: '', description: '' });

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newForm, setNewForm] = useState({
    name: '',
    tagline: '',
    price: '99',
    unit: 'per kg',
    turnaround: '24 Hours',
    minOrder: '3 kg',
    description: ''
  });

  const handleOpenEdit = (srv) => {
    setEditingService(srv);
    setEditForm({
      price: String(srv.price),
      turnaround: srv.turnaround || '',
      minOrder: srv.minOrder || '',
      description: srv.description || ''
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (editingService) {
      updateService(editingService.id, {
        price: Number(editForm.price),
        turnaround: editForm.turnaround,
        minOrder: editForm.minOrder,
        description: editForm.description
      });
      setEditingService(null);
    }
  };

  const handleCreateService = (e) => {
    e.preventDefault();
    if (!newForm.name.trim()) return;
    addService(newForm);
    setIsAddOpen(false);
    setNewForm({
      name: '',
      tagline: '',
      price: '99',
      unit: 'per kg',
      turnaround: '24 Hours',
      minOrder: '3 kg',
      description: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Tag className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-2xl font-bold text-[#172B3A] dark:text-white">Service Catalog & Rate Controller</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Configure per-kg prices, express rush rates, turnaround windows, or add new services.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] text-xs font-extrabold shadow-xs transition flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{srv.id}</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                  {srv.turnaround}
                </span>
              </div>

              <h4 className="text-lg font-bold text-[#172B3A] dark:text-white mt-3">{srv.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{srv.description}</p>

              <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-900 rounded-xl text-xs space-y-1 border border-transparent dark:border-slate-800">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Min Order:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{srv.minOrder}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Standard Rate:</span>
                  <span className="font-bold text-[#172B3A] dark:text-white">₹{srv.price} /{srv.unit}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block font-medium">Active Price</span>
                <span className="text-2xl font-black text-[#172B3A] dark:text-white">₹{srv.price}</span>
              </div>

              <button
                onClick={() => handleOpenEdit(srv)}
                className="px-4 py-2 rounded-xl bg-[#172B3A] dark:bg-[#42B895] text-white dark:text-[#0B131B] text-xs font-bold hover:bg-[#223c50] dark:hover:bg-[#38a081] transition flex items-center gap-1.5 cursor-pointer"
              >
                <Edit className="w-3.5 h-3.5 text-[#42B895] dark:text-[#0B131B]" />
                <span>Adjust Service</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Service Modal */}
      {editingService && (
        <Modal
          isOpen={!!editingService}
          onClose={() => setEditingService(null)}
          title={`Adjust Service: ${editingService.name}`}
        >
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Base Price (₹ per {editingService.unit})
                </label>
                <input
                  type="number"
                  min="10"
                  max="5000"
                  required
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Turnaround SLA
                </label>
                <input
                  type="text"
                  required
                  value={editForm.turnaround}
                  onChange={(e) => setEditForm({ ...editForm, turnaround: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Minimum Order Requirement
              </label>
              <input
                type="text"
                required
                value={editForm.minOrder}
                onChange={(e) => setEditForm({ ...editForm, minOrder: e.target.value })}
                className="w-full px-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Description
              </label>
              <textarea
                rows="3"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="w-full px-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              *Updating this rate immediately updates the public website, pricing calculator, and booking wizard.
            </p>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] text-xs font-bold cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Add Service Modal */}
      {isAddOpen && (
        <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New Laundry Service">
          <form onSubmit={handleCreateService} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Service Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Premium Sneaker & Shoe Care"
                value={newForm.name}
                onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  min="10"
                  required
                  value={newForm.price}
                  onChange={(e) => setNewForm({ ...newForm, price: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Unit *
                </label>
                <input
                  type="text"
                  required
                  value={newForm.unit}
                  onChange={(e) => setNewForm({ ...newForm, unit: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Turnaround
                </label>
                <input
                  type="text"
                  value={newForm.turnaround}
                  onChange={(e) => setNewForm({ ...newForm, turnaround: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Min Order
                </label>
                <input
                  type="text"
                  value={newForm.minOrder}
                  onChange={(e) => setNewForm({ ...newForm, minOrder: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Description
              </label>
              <textarea
                rows="2"
                placeholder="Brief details shown to customers..."
                value={newForm.description}
                onChange={(e) => setNewForm({ ...newForm, description: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#172B3A] dark:text-white"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#42B895] hover:bg-[#379e7f] text-[#0B131B] text-xs font-bold cursor-pointer"
              >
                Create Service
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
