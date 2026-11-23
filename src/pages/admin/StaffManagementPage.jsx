import React from 'react';
import { useApp } from '../../context/AppContext';
import { Truck, Phone, Star, ShieldCheck, MapPin } from 'lucide-react';

export default function StaffManagementPage() {
  const { staffList } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Truck className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-[#172B3A]">Staff & Fleet Logistics Management</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Driver routes, electric collection vans, and quality assurance personnel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {staffList.map((st) => (
          <div key={st.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-400 font-mono">#{st.id}</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {st.status}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-[#172B3A]">{st.name}</h3>
              <p className="text-xs text-[#42B895] font-semibold">{st.role}</p>
            </div>

            <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-slate-400" />
                <span>Vehicle: <strong className="text-slate-800">{st.vehicleNo}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Zone: <strong className="text-slate-800">{st.assignedZone}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>Contact: {st.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                <span>Customer Rating: <strong>{st.rating} / 5.0</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

