import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Home, Plus, Trash2, CheckCircle2, MapPin } from 'lucide-react';
import Modal from '../../components/common/Modal';

export default function SavedAddressesPage() {
  const { buildings, showToast } = useApp();

  const [addresses, setAddresses] = useState([
    {
      id: 'addr-1',
      type: 'apartment',
      isDefault: true,
      title: 'Green Glen Palms (Home)',
      buildingName: 'Green Glen Palms',
      tower: 'Tower B',
      flatNumber: '402',
      address: 'Outer Ring Road, Bellandur, Bangalore 560103',
      instructions: 'Ring doorbell twice. If not home, leave with Tower B lobby security.'
    },
    {
      id: 'addr-2',
      type: 'independent',
      isDefault: false,
      title: 'Parents Villa (Whitefield)',
      buildingName: null,
      tower: null,
      flatNumber: null,
      address: 'Villa 14, Palm Meadows, Ramagondanahalli, Whitefield 560066',
      instructions: 'Gate 2 entrance.'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAddrType, setNewAddrType] = useState('apartment');
  const [newTitle, setNewTitle] = useState('');
  const [newBldgId, setNewBldgId] = useState('bldg-1');
  const [newTower, setNewTower] = useState('Tower A');
  const [newFlat, setNewFlat] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const bldg = buildings.find((b) => b.id === newBldgId);
    const newEntry = {
      id: `addr-${Date.now()}`,
      type: newAddrType,
      isDefault: false,
      title: newTitle || (newAddrType === 'apartment' ? `${bldg?.name} (Apt)` : 'House'),
      buildingName: newAddrType === 'apartment' ? bldg?.name : null,
      tower: newAddrType === 'apartment' ? newTower : null,
      flatNumber: newAddrType === 'apartment' ? newFlat : null,
      address: newAddrType === 'apartment' ? bldg?.address : newStreet,
      instructions: newNotes
    };

    setAddresses([...addresses, newEntry]);
    setIsModalOpen(false);
    showToast('New address saved to your profile!', 'success');
  };

  const handleDelete = (id) => {
    setAddresses(addresses.filter((a) => a.id !== id));
    showToast('Address removed', 'info');
  };

  const handleSetDefault = (id) => {
    setAddresses(addresses.map((a) => ({ ...a, isDefault: a.id === id })));
    showToast('Default pickup address updated', 'success');
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#172B3A]">Saved Pickup & Delivery Addresses</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage your apartment flats and home addresses for 1-click booking.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] shadow-sm transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#42B895]" />
          <span>Add New Address</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`p-6 rounded-3xl border transition-all bg-white relative flex flex-col justify-between ${
              addr.isDefault
                ? 'border-[#42B895] shadow-md ring-2 ring-[#42B895]/20'
                : 'border-slate-200 shadow-2xs hover:border-slate-300'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-xl ${addr.type === 'apartment' ? 'bg-[#DDF5E9] text-[#172B3A]' : 'bg-slate-100 text-slate-700'}`}>
                    {addr.type === 'apartment' ? <Building2 className="w-5 h-5 text-[#42B895]" /> : <Home className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#172B3A]">{addr.title}</h4>
                    <span className="text-[11px] text-slate-400 capitalize">{addr.type} Property</span>
                  </div>
                </div>

                {addr.isDefault && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#DDF5E9] text-[#172B3A]">
                    Default
                  </span>
                )}
              </div>

              <div className="mt-4 text-xs text-slate-600 space-y-1">
                {addr.flatNumber && (
                  <p className="font-bold text-[#172B3A] text-sm">
                    Flat {addr.flatNumber}, {addr.tower}
                  </p>
                )}
                {addr.buildingName && <p className="font-semibold text-slate-700">{addr.buildingName}</p>}
                <p className="text-slate-500 leading-relaxed">{addr.address}</p>
                {addr.instructions && (
                  <p className="text-amber-800 pt-2 text-[11px] italic bg-amber-50/70 p-2 rounded-lg">
                    Note: {addr.instructions}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              {!addr.isDefault ? (
                <button
                  onClick={() => handleSetDefault(addr.id)}
                  className="font-bold text-slate-600 hover:text-[#42B895] transition"
                >
                  Set as Default
                </button>
              ) : (
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#42B895]" /> Default Pickup Address
                </span>
              )}

              <button
                onClick={() => handleDelete(addr.id)}
                className="text-red-500 hover:text-red-700 p-1 rounded-md transition"
                title="Delete address"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Address Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Pickup Address">
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setNewAddrType('apartment')}
              className={`p-3 rounded-xl border text-xs font-bold text-left ${
                newAddrType === 'apartment' ? 'border-[#42B895] bg-[#DDF5E9]/50' : 'border-slate-200'
              }`}
            >
              Apartment Society
            </button>
            <button
              type="button"
              onClick={() => setNewAddrType('independent')}
              className={`p-3 rounded-xl border text-xs font-bold text-left ${
                newAddrType === 'independent' ? 'border-[#42B895] bg-[#DDF5E9]/50' : 'border-slate-200'
              }`}
            >
              Independent House
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Address Label / Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. My Apartment, Vacation Villa"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
            />
          </div>

          {newAddrType === 'apartment' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Apartment Building
                </label>
                <select
                  value={newBldgId}
                  onChange={(e) => setNewBldgId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                >
                  {buildings.map((b) => (
                    <option key={b.id} value={b.id}>{b.name} — {b.address}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Tower
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tower B"
                    value={newTower}
                    onChange={(e) => setNewTower(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Flat Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 402"
                    value={newFlat}
                    onChange={(e) => setNewFlat(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
                  />
                </div>
              </div>
            </>
          ) : (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Street & House Details
              </label>
              <textarea
                rows="2"
                required
                placeholder="House #, Street, Landmark, Pincode"
                value={newStreet}
                onChange={(e) => setNewStreet(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Delivery Access Notes
            </label>
            <input
              type="text"
              placeholder="e.g. Leave with guard / call upon arrival"
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50]"
            >
              Save Address
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

