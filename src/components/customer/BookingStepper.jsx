import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Home, 
  Sparkles, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  AlertCircle, 
  Truck, 
  CheckCircle2, 
  Percent,
  Receipt,
  Tag,
  Zap,
  Navigation,
  Locate,
  Loader2,
  MapPin
} from 'lucide-react';
import GarmentPassportCard from './GarmentPassportCard';
import { detectLocationDetails } from '../../utils/geoUtils';

export default function BookingStepper() {
  const { services, buildings, garmentTypes, addOrder, currentUser, currentRole, switchRole } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  // Form State
  const [addressType, setAddressType] = useState('apartment'); // 'apartment' or 'independent'
  const [selectedBuildingId, setSelectedBuildingId] = useState('bldg-1');
  const [tower, setTower] = useState('Tower B');
  const [flatNumber, setFlatNumber] = useState(currentUser?.flatNumber || '402');
  const [independentAddress, setIndependentAddress] = useState({
    street: '14, Palm Meadows, Ramagondanahalli',
    city: 'Whitefield, Bangalore',
    pincode: '560066',
    landmark: 'Near Forum Mall'
  });

  // GPS Location Access State
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [locationSuccess, setLocationSuccess] = useState('');
  const [gpsCoords, setGpsCoords] = useState(null);

  const handleDetectLocation = async () => {
    setLocating(true);
    setLocationError('');
    setLocationSuccess('');
    try {
      const loc = await detectLocationDetails();
      setGpsCoords({ lat: loc.latitude, lon: loc.longitude });
      setAddressType('independent');
      setIndependentAddress({
        street: loc.street || `${loc.displayName}`,
        landmark: loc.landmark || 'Detected via GPS',
        city: loc.city || 'Bangalore',
        pincode: loc.pincode || '560103'
      });
      setLocationSuccess(`Location detected via GPS: ${loc.street ? loc.street + ', ' : ''}${loc.city} (±${Math.round(loc.accuracy)}m)`);
    } catch (err) {
      setLocationError(err.message || 'Location access was blocked or unavailable.');
    } finally {
      setLocating(false);
    }
  };

  const [selectedServiceId, setSelectedServiceId] = useState('wash-iron');
  const [deliverySpeed, setDeliverySpeed] = useState('standard'); // 'standard' or 'express'

  // Garment Passport items
  const [garmentItems, setGarmentItems] = useState([
    { id: '1', type: 'Formal Shirts', count: 4, color: 'White, Light Blue', condition: 'Slight yellowing on inner collar (pre-existing)', instructions: 'Medium starch steam press' },
    { id: '2', type: 'Trousers / Chinos', count: 3, color: 'Navy Blue, Charcoal', condition: 'None', instructions: 'Sharp crease along leg line' },
    { id: '3', type: 'Cotton T-Shirts', count: 3, color: 'Black, Olive, Grey', condition: 'None', instructions: 'Fold compact' }
  ]);

  const [customItemType, setCustomItemType] = useState('Shirts / T-Shirts');
  const [customCount, setCustomCount] = useState(1);
  const [customColor, setCustomColor] = useState('');
  const [customCondition, setCustomCondition] = useState('');
  const [customCare, setCustomCare] = useState('');

  // Schedule
  const [pickupDate, setPickupDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [pickupSlot, setPickupSlot] = useState('Morning Slot: 07:30 AM - 09:00 AM');
  const [specialOverallNotes, setSpecialOverallNotes] = useState('Please use eco-hypoallergenic detergent. Hang dry delicate items.');

  const [createdOrder, setCreatedOrder] = useState(null);

  // Helpers
  const selectedBuilding = buildings.find((b) => b.id === selectedBuildingId) || buildings[0];
  const selectedService = services.find((s) => s.id === selectedServiceId) || services[0];

  const totalItemCount = garmentItems.reduce((acc, item) => acc + Number(item.count || 0), 0);
  const estimatedWeightKg = +(totalItemCount * 0.38).toFixed(1);

  // Price calculations
  let basePrice = 0;
  if (selectedService.unit.includes('kg')) {
    basePrice = Math.round(selectedService.price * Math.max(3, estimatedWeightKg));
  } else {
    basePrice = Math.round(selectedService.price * Math.max(1, totalItemCount));
  }

  const expressMultiplier = deliverySpeed === 'express' ? 1.4 : 1.0;
  const speedSubtotal = Math.round(basePrice * expressMultiplier);
  const isApartment = addressType === 'apartment';
  const communityDiscount = isApartment ? Math.round(speedSubtotal * 0.10) : 0;
  const tax = Math.round((speedSubtotal - communityDiscount) * 0.05);
  const totalAmount = Math.max(99, speedSubtotal - communityDiscount + tax);

  // Add item to passport
  const handleAddGarment = () => {
    if (!customItemType) return;
    const newItem = {
      id: String(Date.now()),
      type: customItemType,
      count: Number(customCount),
      color: customColor || 'Assorted',
      condition: customCondition || '',
      instructions: customCare || ''
    };
    setGarmentItems([...garmentItems, newItem]);
    setCustomColor('');
    setCustomCondition('');
    setCustomCare('');
    setCustomCount(1);
  };

  const handleRemoveGarment = (id) => {
    setGarmentItems(garmentItems.filter((i) => i.id !== id));
  };

  const updateGarmentQty = (id, delta) => {
    setGarmentItems(
      garmentItems
        .map((i) => {
          if (i.id === id) {
            const newCount = i.count + delta;
            return newCount > 0 ? { ...i, count: newCount } : null;
          }
          return i;
        })
        .filter(Boolean)
    );
  };

  const handleSubmitBooking = () => {
    const fullAddress = isApartment
      ? `Flat ${flatNumber}, ${tower}, ${selectedBuilding.name}, ${selectedBuilding.address}`
      : `${independentAddress.street}, ${independentAddress.landmark}, ${independentAddress.city} - ${independentAddress.pincode}`;

    const orderData = {
      customerName: currentUser?.name || 'Priya Sharma',
      customerEmail: currentUser?.email || 'priya.sharma@example.com',
      customerPhone: currentUser?.phone || '+91 98451 98765',
      addressType,
      buildingId: isApartment ? selectedBuilding.id : null,
      buildingName: isApartment ? selectedBuilding.name : null,
      tower: isApartment ? tower : null,
      flatNumber: isApartment ? flatNumber : null,
      fullAddress,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      pickupDate,
      pickupSlot,
      isGroupedSlot: isApartment,
      deliverySpeed,
      totalEstimatedWeightKg: estimatedWeightKg,
      totalItemsCount: totalItemCount,
      subtotal: speedSubtotal,
      communityDiscount,
      tax,
      totalAmount,
      paymentStatus: 'Pending On Delivery',
      paymentMethod: 'Cash / UPI on Delivery',
      specialInstructions: specialOverallNotes,
      garments: garmentItems,
      estimatedDelivery: deliverySpeed === 'express' ? 'Today, 09:30 PM (Express 6H)' : 'Tomorrow, 06:30 PM',
      ecoMetrics: {
        waterSavedLiters: Math.round(estimatedWeightKg * 8.5),
        carbonReductionKg: +(estimatedWeightKg * 0.32).toFixed(1),
        ecoDetergentUsed: true
      }
    };

    const newOrder = addOrder(orderData);
    setCreatedOrder(newOrder);
    setStep(6);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Stepper Navigation Header */}
      <div className="bg-[#172B3A] p-6 text-white border-b border-slate-700">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#42B895]">
              Seamless Booking Wizard
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Schedule Your Freshfold Pickup
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 w-fit">
            <span>Step {step} of 6</span>
            <span className="text-[#42B895]">• {['Location', 'Service', 'Garments', 'Schedule', 'Review', 'Confirmed'][step - 1]}</span>
          </div>
        </div>

        {/* Stepper Dots Bar */}
        <div className="grid grid-cols-6 gap-2 mt-6">
          {['Location', 'Service', 'Garments', 'Schedule', 'Review', 'Confirmed'].map((label, idx) => {
            const stepNum = idx + 1;
            const isCompleted = stepNum < step;
            const isCurrent = stepNum === step;

            return (
              <div key={label} className="flex flex-col gap-1.5">
                <div
                  className={`h-1.5 rounded-full transition-all ${
                    isCompleted
                      ? 'bg-[#42B895]'
                      : isCurrent
                      ? 'bg-white ring-2 ring-[#42B895]/50'
                      : 'bg-slate-700'
                  }`}
                />
                <span className={`text-[10px] hidden sm:block truncate ${isCurrent ? 'text-[#42B895] font-bold' : isCompleted ? 'text-slate-300' : 'text-slate-500'}`}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="p-6 sm:p-8">
        
        {/* STEP 1: SELECT LOCATION (APARTMENT-AWARE) */}
        {step === 1 && (
          <div className="space-y-6 max-w-2xl mx-auto">
            <div>
              <h3 className="text-xl font-bold text-[#172B3A] dark:text-white transition-colors">Step 1: Choose Your Pickup Location</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 transition-colors">
                Select whether you reside in a Freshfold Partner Apartment or an independent home.
              </p>
            </div>

            {/* GPS Location Access Banner */}
            <div className="bg-gradient-to-r from-[#DDF5E9]/60 via-slate-50 to-white dark:from-[#133328]/40 dark:via-slate-850 dark:to-slate-800 p-4 rounded-2xl border border-[#42B895]/30 dark:border-slate-700 space-y-3 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#172B3A] dark:bg-slate-800 text-[#42B895] flex items-center justify-center shadow-xs">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#172B3A] dark:text-white block">Auto-Detect GPS Location</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Allow location access to fetch your live address instantly</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  disabled={locating}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#172B3A] dark:bg-[#42B895] dark:text-[#0B131B] hover:bg-[#223c50] dark:hover:bg-[#38a081] shadow-sm hover:shadow transition-all disabled:opacity-50 group cursor-pointer"
                >
                  {locating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#42B895] dark:text-[#0B131B]" />
                      <span>Requesting GPS Access...</span>
                    </>
                  ) : (
                    <>
                      <Locate className="w-4 h-4 text-[#42B895] dark:text-[#0B131B] group-hover:scale-110 transition-transform" />
                      <span>Use Current Location</span>
                    </>
                  )}
                </button>
              </div>

              {locationSuccess && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center gap-2.5 text-xs text-emerald-800 dark:text-emerald-300 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-medium">{locationSuccess}</span>
                </div>
              )}

              {locationError && (
                <div className="p-3 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block">Browser Location Permission Notice:</span>
                    <span>{locationError}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Address Type Toggle (Feature 1: Apartment-Aware Booking) */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setAddressType('apartment')}
                className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer ${
                  addressType === 'apartment'
                    ? 'border-[#42B895] bg-[#DDF5E9]/40 dark:bg-[#133328]/40 shadow-xs ring-2 ring-[#42B895]/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl ${addressType === 'apartment' ? 'bg-[#172B3A] text-[#42B895]' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                    <Building2 className="w-5 h-5" />
                  </div>
                  {addressType === 'apartment' && <CheckCircle2 className="w-5 h-5 text-[#42B895]" />}
                </div>
                <div className="mt-4">
                  <span className="block font-bold text-[#172B3A] dark:text-white text-sm sm:text-base">Apartment Resident</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Grouped van slots & 10% community rebate</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setAddressType('independent')}
                className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer ${
                  addressType === 'independent'
                    ? 'border-[#42B895] bg-[#DDF5E9]/40 dark:bg-[#133328]/40 shadow-xs ring-2 ring-[#42B895]/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl ${addressType === 'independent' ? 'bg-[#172B3A] text-[#42B895]' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                    <Home className="w-5 h-5" />
                  </div>
                  {addressType === 'independent' && <CheckCircle2 className="w-5 h-5 text-[#42B895]" />}
                </div>
                <div className="mt-4">
                  <span className="block font-bold text-[#172B3A] dark:text-white text-sm sm:text-base">Independent House</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Standalone villa, bungalow or hostel</span>
                </div>
              </button>
            </div>

            {/* Apartment Form Fields */}
            {addressType === 'apartment' ? (
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 transition-colors">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Select Apartment Society / Community
                  </label>
                  <select
                    value={selectedBuildingId}
                    onChange={(e) => {
                      setSelectedBuildingId(e.target.value);
                      const b = buildings.find((x) => x.id === e.target.value);
                      if (b && b.towers.length > 0) setTower(b.towers[0]);
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-850 font-medium text-[#172B3A] dark:text-white focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                  >
                    {buildings.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} — {b.address}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Building Tower / Wing
                    </label>
                    <select
                      value={tower}
                      onChange={(e) => setTower(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-medium text-[#172B3A] focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                    >
                      {selectedBuilding.towers.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Flat / Door Number
                    </label>
                    <input
                      type="text"
                      value={flatNumber}
                      onChange={(e) => setFlatNumber(e.target.value)}
                      placeholder="e.g. 402, 1201"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-medium text-[#172B3A] focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="p-3 bg-[#DDF5E9] rounded-xl flex items-center gap-2 text-xs text-[#172B3A] font-medium">
                  <Percent className="w-4 h-4 text-[#42B895] shrink-0" />
                  <span>
                    <strong>Apartment Perk:</strong> 10% Community discount will be automatically deducted at checkout!
                  </span>
                </div>
              </div>
            ) : (
              /* Independent Residential Address */
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    House / Villa Number & Street
                  </label>
                  <input
                    type="text"
                    value={independentAddress.street}
                    onChange={(e) => setIndependentAddress({ ...independentAddress, street: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-medium text-[#172B3A] focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Prominent Landmark
                    </label>
                    <input
                      type="text"
                      value={independentAddress.landmark}
                      onChange={(e) => setIndependentAddress({ ...independentAddress, landmark: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-medium text-[#172B3A] focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Pincode
                    </label>
                    <input
                      type="text"
                      value={independentAddress.pincode}
                      onChange={(e) => setIndependentAddress({ ...independentAddress, pincode: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-medium text-[#172B3A] focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: SELECT SERVICE */}
        {step === 2 && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div>
              <h3 className="text-xl font-bold text-[#172B3A]">Step 2: Choose Laundry Service</h3>
              <p className="text-sm text-slate-500 mt-1">
                Select the care category. You can specify garment breakdown in the next step.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((srv) => {
                const isSelected = selectedServiceId === srv.id;
                return (
                  <div
                    key={srv.id}
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`cursor-pointer p-5 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#42B895] bg-[#DDF5E9]/30 ring-2 ring-[#42B895]/20 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          {srv.turnaround}
                        </span>
                        {isSelected && <CheckCircle2 className="w-5 h-5 text-[#42B895]" />}
                      </div>
                      <h4 className="text-base font-bold text-[#172B3A] mt-2">{srv.name}</h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{srv.tagline}</p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-baseline justify-between">
                      <span className="text-lg font-extrabold text-[#172B3A]">₹{srv.price}</span>
                      <span className="text-xs text-slate-500">{srv.unit}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Delivery Speed Selector */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Turnaround Speed Option
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliverySpeed('standard')}
                  className={`p-3 rounded-xl border text-left font-medium text-xs flex items-center justify-between ${
                    deliverySpeed === 'standard'
                      ? 'border-[#42B895] bg-white text-[#172B3A] font-bold shadow-2xs'
                      : 'border-slate-200 text-slate-600 bg-white'
                  }`}
                >
                  <div>
                    <span className="block text-sm font-semibold">Standard Care (24-36 Hours)</span>
                    <span className="text-slate-400">Regular eco-cycle, included in price</span>
                  </div>
                  {deliverySpeed === 'standard' && <Check className="w-4 h-4 text-[#42B895]" />}
                </button>

                <button
                  type="button"
                  onClick={() => setDeliverySpeed('express')}
                  className={`p-3 rounded-xl border text-left font-medium text-xs flex items-center justify-between ${
                    deliverySpeed === 'express'
                      ? 'border-[#42B895] bg-white text-[#172B3A] font-bold shadow-2xs'
                      : 'border-slate-200 text-slate-600 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-amber-700">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold text-sm">Express 6-Hour Rush (+40%)</span>
                    </div>
                    <span className="text-slate-400">Priority intake and rush courier return</span>
                  </div>
                  {deliverySpeed === 'express' && <Check className="w-4 h-4 text-[#42B895]" />}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: DIGITAL GARMENT PASSPORT BUILDER */}
        {step === 3 && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#42B895]" />
                <h3 className="text-xl font-bold text-[#172B3A]">Step 3: Digital Garment Passport™</h3>
              </div>
              <p className="text-sm text-slate-500 mt-1">
                Record your garments, quantities, pre-existing conditions, and special handling instructions to guarantee zero lost items or disputes.
              </p>
            </div>

            {/* Current Garments List */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-200">
                <span>Garments in Bag ({totalItemCount} items, ~{estimatedWeightKg} kg)</span>
                <span>Actions</span>
              </div>

              {garmentItems.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-4 text-center">No garments added yet. Add below!</p>
              ) : (
                garmentItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#172B3A]">{item.type}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                          {item.count} pcs
                        </span>
                      </div>
                      <p className="text-slate-500 mt-0.5">Colors: {item.color}</p>
                      {item.condition && item.condition !== 'None' && (
                        <p className="text-amber-800 mt-1 font-medium bg-amber-50 px-2 py-0.5 rounded inline-block">
                          Note: {item.condition}
                        </p>
                      )}
                      {item.instructions && (
                        <p className="text-blue-700 mt-0.5">Care: {item.instructions}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          type="button"
                          onClick={() => updateGarmentQty(item.id, -1)}
                          className="px-2 py-1 hover:bg-slate-200 text-slate-600"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 font-bold text-[#172B3A]">{item.count}</span>
                        <button
                          type="button"
                          onClick={() => updateGarmentQty(item.id, 1)}
                          className="px-2 py-1 hover:bg-slate-200 text-slate-600"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveGarment(item.id)}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Add New Item to Passport */}
            <div className="p-5 rounded-2xl border-2 border-dashed border-[#42B895]/50 bg-emerald-50/20 space-y-4">
              <h4 className="text-sm font-bold text-[#172B3A] flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-[#42B895]" />
                Add Garment to Passport
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Garment Type</label>
                  <select
                    value={customItemType}
                    onChange={(e) => setCustomItemType(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                  >
                    {garmentTypes.map((gt) => (
                      <option key={gt.id} value={gt.name}>
                        {gt.name} ({gt.category})
                      </option>
                    ))}
                    <option value="Sarees / Ethnic Delicates">Sarees / Ethnic Delicates</option>
                    <option value="Woolens & Sweaters">Woolens & Sweaters</option>
                    <option value="Curtains & Drapes">Curtains & Drapes</option>
                    <option value="Other Delicate Item">Other Delicate Item</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={customCount}
                    onChange={(e) => setCustomCount(Math.max(1, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Colors</label>
                  <input
                    type="text"
                    placeholder="e.g. Blue, Maroon, White"
                    value={customColor}
                    onChange={(e) => setCustomColor(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Pre-existing Stain/Damage</label>
                  <input
                    type="text"
                    placeholder="e.g. Missing button, ink spot"
                    value={customCondition}
                    onChange={(e) => setCustomCondition(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Handling Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. Hang dry, low steam"
                    value={customCare}
                    onChange={(e) => setCustomCare(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddGarment}
                className="px-4 py-2 rounded-xl bg-[#172B3A] text-white text-xs font-semibold hover:bg-[#223c50] transition flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4 text-[#42B895]" />
                <span>Add Item to Checklist</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: SCHEDULE PICKUP */}
        {step === 4 && (
          <div className="space-y-6 max-w-2xl mx-auto">
            <div>
              <h3 className="text-xl font-bold text-[#172B3A]">Step 4: Select Pickup Date & Time Slot</h3>
              <p className="text-sm text-slate-500 mt-1">
                Choose convenient pickup time. {isApartment && 'Grouped apartment van slots reduce traffic and fuel.'}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Pickup Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-medium text-[#172B3A] focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Available Collection Slot
                </label>
                <div className="space-y-3">
                  {isApartment && selectedBuilding.pickupSlots ? (
                    selectedBuilding.pickupSlots.map((sl) => (
                      <label
                        key={sl.id}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${
                          pickupSlot === sl.label
                            ? 'border-[#42B895] bg-[#DDF5E9]/30'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="slot"
                            checked={pickupSlot === sl.label}
                            onChange={() => setPickupSlot(sl.label)}
                            className="text-[#42B895] focus:ring-[#42B895]"
                          />
                          <div>
                            <span className="font-bold text-sm text-[#172B3A] block">{sl.label}</span>
                            <span className="text-xs text-[#42B895] font-semibold">{sl.discount}</span>
                          </div>
                        </div>
                        <Truck className="w-5 h-5 text-slate-400" />
                      </label>
                    ))
                  ) : (
                    <>
                      <label className="flex items-center justify-between p-4 rounded-xl border-2 border-slate-200 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="slot"
                            checked={pickupSlot.includes('Morning')}
                            onChange={() => setPickupSlot('Morning Slot: 08:00 AM - 10:00 AM')}
                          />
                          <span className="font-semibold text-sm">Morning Slot: 08:00 AM - 10:00 AM</span>
                        </div>
                      </label>
                      <label className="flex items-center justify-between p-4 rounded-xl border-2 border-slate-200 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="slot"
                            checked={pickupSlot.includes('Evening')}
                            onChange={() => setPickupSlot('Evening Slot: 06:00 PM - 08:00 PM')}
                          />
                          <span className="font-semibold text-sm">Evening Slot: 06:00 PM - 08:00 PM</span>
                        </div>
                      </label>
                    </>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Overall Special Notes for Driver / Facility
                </label>
                <textarea
                  rows="3"
                  value={specialOverallNotes}
                  onChange={(e) => setSpecialOverallNotes(e.target.value)}
                  placeholder="e.g. Ring doorbell twice, leave bag with security if not home..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-medium text-xs sm:text-sm text-[#172B3A] focus:ring-2 focus:ring-[#42B895] focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: REVIEW & SMART ESTIMATE */}
        {step === 5 && (
          <div className="space-y-6 max-w-2xl mx-auto">
            <div>
              <h3 className="text-xl font-bold text-[#172B3A]">Step 5: Review Booking & Transparent Price</h3>
              <p className="text-sm text-slate-500 mt-1">
                Please review your service summary, estimated delivery time, and cost breakdown before confirmation.
              </p>
            </div>

            {/* Smart Delivery Estimate Card (PRD Feature 4) */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-[#172B3A] text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#42B895] uppercase font-bold tracking-wider">
                  Smart Delivery Estimation
                </span>
                <p className="text-lg font-bold">
                  {deliverySpeed === 'express' ? 'Rush Return: Today, 09:30 PM' : 'Standard Return: Tomorrow, 06:30 PM'}
                </p>
                <p className="text-xs text-slate-300">
                  Calculated based on current facility queue load & {isApartment ? selectedBuilding.name : 'your zone'} route.
                </p>
              </div>
              <Clock className="w-8 h-8 text-[#42B895]" />
            </div>

            {/* Booking Summary Card */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Service Selected:</span>
                <span className="font-bold text-[#172B3A]">{selectedService.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Total Items in Passport:</span>
                <span className="font-bold text-[#172B3A]">{totalItemCount} garments (~{estimatedWeightKg} kg)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Pickup Location:</span>
                <span className="font-bold text-[#172B3A] text-right">
                  {isApartment ? `Flat ${flatNumber}, ${tower}, ${selectedBuilding.name}` : independentAddress.street}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Pickup Date & Slot:</span>
                <span className="font-bold text-[#172B3A] text-right">{pickupDate} ({pickupSlot})</span>
              </div>

              {/* Price Breakdown */}
              <div className="pt-2 space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Base Care Calculation:</span>
                  <span>₹{speedSubtotal}</span>
                </div>
                {communityDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" /> Apartment Group 10% Discount:
                    </span>
                    <span>-₹{communityDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 text-xs">
                  <span>Eco-wash GST (5%):</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-base font-extrabold text-[#172B3A]">
                  <span>Total Payable:</span>
                  <span className="text-xl text-[#172B3A]">₹{totalAmount}</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>
                <strong>Zero Prepayment Required:</strong> You can pay via UPI or Cash after your garments are inspected and weighed at collection.
              </span>
            </div>
          </div>
        )}

        {/* STEP 6: CONFIRMATION */}
        {step === 6 && createdOrder && (
          <div className="space-y-6 max-w-2xl mx-auto text-center animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-[#DDF5E9] text-[#172B3A] flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10 text-[#42B895]" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#42B895]">
                Booking Confirmed
              </span>
              <h3 className="text-2xl font-bold text-[#172B3A] mt-1">
                Order #{createdOrder.id} Placed Successfully!
              </h3>
              <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
                Your driver <strong>{createdOrder.assignedStaff}</strong> will arrive at{' '}
                <strong>{createdOrder.pickupSlot}</strong> on <strong>{createdOrder.pickupDate}</strong>.
              </p>
            </div>

            {/* Passport snapshot */}
            <div className="text-left mt-6">
              <GarmentPassportCard order={createdOrder} />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => navigate(`/customer/orders`)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#172B3A] text-white font-bold text-sm hover:bg-[#223c50] shadow-md transition"
              >
                Track Live on My Orders
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setCreatedOrder(null);
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition"
              >
                Book Another Pickup
              </button>
            </div>
          </div>
        )}

        {/* Navigation Buttons for Steps 1 - 5 */}
        {step < 6 && (
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#172B3A] text-white font-semibold text-sm hover:bg-[#223c50] shadow-sm transition"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4 text-[#42B895]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitBooking}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-[#42B895] text-[#172B3A] font-bold text-sm hover:bg-[#379e7f] shadow-md transition"
              >
                <span>Confirm & Lock Pickup</span>
                <Check className="w-4 h-4 stroke-[3]" />
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

