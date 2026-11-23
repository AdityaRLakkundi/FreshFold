import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Truck, 
  Sparkles, 
  PackageCheck, 
  Check, 
  MapPin, 
  Phone,
  ShieldCheck
} from 'lucide-react';

export default function OrderTimeline({ order }) {
  if (!order) return null;

  const steps = [
    { title: 'Booked', icon: Clock, desc: 'Order placed & scheduled' },
    { title: 'Pickup Scheduled', icon: MapPin, desc: 'Route driver assigned' },
    { title: 'Collected', icon: Truck, desc: 'Doorstep pickup completed' },
    { title: 'Processing', icon: Sparkles, desc: order.processingSubStage || 'In eco wash & finishing' },
    { title: 'Ready for Delivery', icon: PackageCheck, desc: 'Quality passed, packed' },
    { title: 'Delivered', icon: CheckCircle2, desc: 'Handed over at residence' },
  ];

  const currentStep = order.statusStep || 1;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-wider text-[#42B895]">Live Progression</span>
            <span className="text-xs text-slate-400">• Step {currentStep} of 6</span>
          </div>
          <h3 className="text-xl font-bold text-[#172B3A] mt-0.5">
            Current Status: {order.status}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Estimated Delivery: <strong className="text-emerald-700">{order.estimatedDelivery || 'Tomorrow, 06:30 PM'}</strong>
          </p>
        </div>

        {/* Staff badge if assigned */}
        {order.assignedStaff && (
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-9 h-9 rounded-full bg-[#172B3A] text-[#42B895] flex items-center justify-center font-bold text-xs">
              RK
            </div>
            <div className="text-xs">
              <p className="text-slate-400">Assigned Logistics Lead</p>
              <p className="font-bold text-[#172B3A]">{order.assignedStaff}</p>
            </div>
            <a
              href={`tel:${order.staffPhone}`}
              className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition ml-1"
              title="Call driver"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Visual Horizontal Timeline on MD+, Vertical on Mobile */}
      <div className="mt-8">
        {/* Desktop / Tablet Timeline */}
        <div className="hidden lg:grid grid-cols-6 gap-2 relative">
          {/* Connector bar background */}
          <div className="absolute top-5 left-8 right-8 h-1 bg-slate-100 z-0" />
          
          {/* Active progress connector */}
          <div 
            className="absolute top-5 left-8 h-1 bg-[#42B895] z-0 transition-all duration-500"
            style={{ width: `${Math.min(100, ((currentStep - 1) / 5) * 100)}%` }}
          />

          {steps.map((st, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            const Icon = st.icon;

            return (
              <div key={st.title} className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isCompleted
                      ? 'bg-[#42B895] text-white shadow-sm'
                      : isCurrent
                      ? 'bg-[#172B3A] text-[#42B895] ring-4 ring-[#DDF5E9] shadow-md scale-110'
                      : 'bg-white border-2 border-slate-200 text-slate-300'
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5 stroke-[2.5]" /> : <Icon className="w-4 h-4" />}
                </div>

                <div className="mt-3">
                  <h4 className={`text-xs font-bold ${isCurrent ? 'text-[#172B3A]' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                    {st.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-tight line-clamp-2 max-w-[130px]">
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Vertical Timeline */}
        <div className="lg:hidden space-y-6 pl-2">
          {steps.map((st, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            const Icon = st.icon;
            const isLast = index === steps.length - 1;

            return (
              <div key={st.title} className="flex gap-4 relative">
                {/* Vertical bar */}
                {!isLast && (
                  <div
                    className={`absolute left-5 top-10 bottom-0 w-0.5 -ml-[1px] ${
                      isCompleted ? 'bg-[#42B895]' : 'bg-slate-200'
                    }`}
                  />
                )}

                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 transition-all ${
                    isCompleted
                      ? 'bg-[#42B895] text-white'
                      : isCurrent
                      ? 'bg-[#172B3A] text-[#42B895] ring-4 ring-[#DDF5E9]'
                      : 'bg-white border-2 border-slate-200 text-slate-300'
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                </div>

                <div className="pt-1.5 flex-1 pb-2">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-bold ${isCurrent ? 'text-[#172B3A]' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                      {st.title}
                    </h4>
                    {isCurrent && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{st.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Activity Log from Order */}
      {order.timeline && order.timeline.length > 0 && (
        <div className="mt-8 pt-6 border-t border-slate-100">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Detailed Checkpoint Timestamps
          </h4>
          <div className="space-y-2 text-xs">
            {order.timeline.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-start justify-between p-2.5 rounded-xl ${
                  item.completed ? 'bg-slate-50 text-slate-700' : 'text-slate-400 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${item.completed ? 'bg-[#42B895]' : 'bg-slate-300'}`} />
                  <span className="font-semibold text-[#172B3A]">{item.step}:</span>
                  <span>{item.note}</span>
                </div>
                <span className="font-medium text-slate-500 shrink-0 ml-2">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

