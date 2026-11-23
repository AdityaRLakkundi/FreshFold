import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BellRing, Plus, Sparkles, Calendar, Tag, CheckCircle2 } from 'lucide-react';
import Modal from '../../components/common/Modal';

export default function ServiceAnnouncementsPage() {
  const { announcements, addAnnouncement, currentUser } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Special Drive');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState('High');

  const handlePost = (e) => {
    e.preventDefault();
    addAnnouncement({
      buildingId: 'bldg-1',
      buildingName: 'Green Glen Palms',
      title,
      category,
      content,
      priority,
      author: `${currentUser?.name || 'Sunil Mehta'} (RWA Management)`
    });
    setIsModalOpen(false);
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BellRing className="w-6 h-6 text-amber-600" />
            <h2 className="text-2xl font-bold text-[#172B3A]">Community Laundry Bulletins</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Post pickup schedules, seasonal discounts, and holiday announcements to all building residents.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50] shadow-sm transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#42B895]" />
          <span>Post Announcement</span>
        </button>
      </div>

      <div className="space-y-4">
        {announcements.map((ann) => (
          <div
            key={ann.id}
            className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200">
                  {ann.category}
                </span>
                <span className="text-xs text-slate-400 font-semibold">{ann.buildingName}</span>
              </div>
              <span className="text-xs text-slate-400 font-medium">{ann.date}</span>
            </div>

            <h3 className="text-lg font-bold text-[#172B3A]">{ann.title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ann.content}</p>

            <div className="pt-2 text-xs text-slate-400 flex items-center justify-between border-t border-slate-100">
              <span>Published by: <strong>{ann.author}</strong></span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                Delivered to resident dashboard
              </span>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Broadcast Bulletin to Building Residents">
        <form onSubmit={handlePost} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Bulletin Headline *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Special Curtain Deep Clean Week / Holiday Notice"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
              >
                <option value="Special Drive">Special Drive / Offer</option>
                <option value="Schedule Change">Schedule / Route Update</option>
                <option value="Sustainability">Sustainability Milestone</option>
                <option value="Facility Notice">Facility Notice</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
              >
                <option value="High">High (Banner Notification)</option>
                <option value="Normal">Normal</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Announcement Message Body *
            </label>
            <textarea
              rows="4"
              required
              placeholder="Provide information on collection changes, promo codes, or guidelines..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300"
            />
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
              className="px-5 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-bold hover:bg-[#223c50]"
            >
              Publish Announcement
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

