// Realistic initial sample data for Freshfold Smart Laundry System

export const INITIAL_SERVICES = [
  {
    id: 'wash-fold',
    name: 'Wash & Fold',
    tagline: 'Everyday casual wear, sorted and folded neatly',
    icon: 'Package',
    price: 89,
    unit: 'per kg',
    turnaround: '24 Hours',
    popular: true,
    description: 'Thorough eco-wash with hypoallergenic organic detergent, tumble dried, and folded crisp ready for your wardrobe.',
    included: ['Machine wash with separated colors', 'Tumble dry low heat', 'Neat precision folding', 'Eco-friendly biodegradable packaging'],
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=600&q=80',
    minOrder: '3 kg'
  },
  {
    id: 'wash-iron',
    name: 'Wash & Steam Iron',
    tagline: 'Complete laundering with wrinkle-free steam press',
    icon: 'Flame',
    price: 129,
    unit: 'per kg',
    turnaround: '24-36 Hours',
    popular: false,
    description: 'Full sanitizing wash cycle followed by high-pressure industrial steam pressing on hangers or precision folded.',
    included: ['Color-safe washing', 'Stain spot pre-treatment', 'Anti-crease steam press', 'Delivered on eco-hangers or folded'],
    image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=600&q=80',
    minOrder: '3 kg'
  },
  {
    id: 'steam-iron',
    name: 'Steam Ironing Only',
    tagline: 'Crisp, razor-sharp press for your washed garments',
    icon: 'Sparkles',
    price: 35,
    unit: 'per piece',
    turnaround: '12-24 Hours',
    popular: false,
    description: 'Ideal for garments you already washed at home. Industrial boiler steam press without fabric damage or scorching.',
    included: ['High-pressure steam ironing', 'Collar & cuff shaping', 'Garment hanger bag included', 'Zero burn guarantee'],
    image: 'https://images.unsplash.com/photo-1489274495757-95c7c837b101?auto=format&fit=crop&w=600&q=80',
    minOrder: '5 items'
  },
  {
    id: 'dry-cleaning',
    name: 'Eco Dry Cleaning',
    tagline: 'Delicate care for suits, silks, sarees & blazers',
    icon: 'Shirt',
    price: 180,
    unit: 'starting per piece',
    turnaround: '48 Hours',
    popular: true,
    description: 'Hydrocarbon non-toxic gentle solvent dry cleaning preserving fabric fibers, color vibrancy, and delicate embellishments.',
    included: ['Fabric inspection & barcode tagging', 'Individual stain treatment', 'Gentle hydrocarbon dry wash', 'Hand finished steam press'],
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80',
    minOrder: '1 item'
  },
  {
    id: 'household-linens',
    name: 'Bedsheets & Household',
    tagline: 'Heavy curtains, bedsheets, blankets & duvets',
    icon: 'Layers',
    price: 199,
    unit: 'per piece / blanket',
    turnaround: '48 Hours',
    popular: false,
    description: 'Deep sanitary washing for heavy home textiles, double bedsheets, quilts, and curtains using anti-microbial thermal rinse.',
    included: ['Anti-dust mite thermal sanitization', 'Fiber softening wash', 'High volume drying', 'Dust-proof zippered packaging'],
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80',
    minOrder: '2 pieces'
  },
  {
    id: 'express-care',
    name: 'Express 6-Hour Service',
    tagline: 'Urgent laundry turnaround for sudden meetings & trips',
    icon: 'Zap',
    price: 179,
    unit: 'per kg',
    turnaround: '6 Hours',
    popular: false,
    description: 'Dedicated express facility bay with priority pickup and expedited rush delivery in under 6 hours.',
    included: ['Priority pickup within 45 mins', 'Dedicated express washer bay', 'Rapid steam finishing', 'Direct courier return'],
    image: 'https://images.unsplash.com/photo-1521656693074-0ef32e80a5d5?auto=format&fit=crop&w=600&q=80',
    minOrder: '3 kg'
  }
];

export const INITIAL_BUILDINGS = [
  {
    id: 'bldg-1',
    name: 'Green Glen Palms',
    address: 'Outer Ring Road, Bellandur, Bangalore',
    towers: ['Tower A', 'Tower B', 'Tower C', 'Tower D'],
    totalFlats: 320,
    enrolledFlats: 184,
    pickupSlots: [
      { id: 'morning', label: 'Morning Slot: 07:30 AM - 09:00 AM', discount: '10% Group Rebate' },
      { id: 'evening', label: 'Evening Slot: 06:30 PM - 08:00 PM', discount: '10% Group Rebate' }
    ],
    contactPerson: 'Sunil Mehta (RWA President)',
    phone: '+91 98450 12345',
    activeOrdersCount: 18
  },
  {
    id: 'bldg-2',
    name: 'Prestige Lakeside Habitat',
    address: 'Varthur Whitefield, Bangalore',
    towers: ['Tower 1', 'Tower 2', 'Tower 3', 'Tower 4', 'Tower 5'],
    totalFlats: 450,
    enrolledFlats: 290,
    pickupSlots: [
      { id: 'morning', label: 'Morning Slot: 08:00 AM - 09:30 AM', discount: '10% Group Rebate' },
      { id: 'evening', label: 'Evening Slot: 07:00 PM - 08:30 PM', discount: '10% Group Rebate' }
    ],
    contactPerson: 'Ananya Deshmukh (Society Secretary)',
    phone: '+91 98230 67890',
    activeOrdersCount: 26
  },
  {
    id: 'bldg-3',
    name: 'Sobha Dream Acres',
    address: 'Panathur Main Road, Balagere, Bangalore',
    towers: ['Wing Aqua', 'Wing Flora', 'Wing Terra'],
    totalFlats: 280,
    enrolledFlats: 145,
    pickupSlots: [
      { id: 'morning', label: 'Morning Slot: 07:00 AM - 08:30 AM', discount: '10% Group Rebate' },
      { id: 'evening', label: 'Evening Slot: 06:00 PM - 07:30 PM', discount: '10% Group Rebate' }
    ],
    contactPerson: 'Karan Virani (Facility Manager)',
    phone: '+91 98765 43210',
    activeOrdersCount: 12
  }
];

export const INITIAL_GARMENT_TYPES = [
  { id: 'shirt', name: 'Shirts / T-Shirts', category: 'Topwear', weightKg: 0.25, baseDryCleanRate: 120 },
  { id: 'trousers', name: 'Trousers / Jeans', category: 'Bottomwear', weightKg: 0.50, baseDryCleanRate: 140 },
  { id: 'formal_suit', name: '2-Piece Suit / Blazer', category: 'Formal', weightKg: 1.20, baseDryCleanRate: 350 },
  { id: 'dress_saree', name: 'Dresses / Silk Sarees', category: 'Ethnic & Delicates', weightKg: 0.60, baseDryCleanRate: 280 },
  { id: 'bedsheet', name: 'Bedsheet / Quilt Cover', category: 'Household', weightKg: 0.80, baseDryCleanRate: 200 },
  { id: 'towel_linens', name: 'Bath Towels & Linens', category: 'Household', weightKg: 0.40, baseDryCleanRate: 80 },
  { id: 'jacket_coat', name: 'Winter Jacket / Wool Coat', category: 'Heavywear', weightKg: 1.10, baseDryCleanRate: 320 }
];

export const INITIAL_ORDERS = [
  {
    id: 'FF-8821',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@example.com',
    customerPhone: '+91 98451 98765',
    addressType: 'apartment',
    buildingId: 'bldg-1',
    buildingName: 'Green Glen Palms',
    tower: 'Tower B',
    flatNumber: '402',
    fullAddress: 'Flat 402, Tower B, Green Glen Palms, Bellandur, Bangalore',
    serviceId: 'wash-iron',
    serviceName: 'Wash & Steam Iron',
    pickupDate: '2026-11-05',
    pickupSlot: 'Morning Slot: 07:30 AM - 09:00 AM',
    isGroupedSlot: true,
    status: 'Processing', // 'Booked', 'Pickup Scheduled', 'Collected', 'Processing', 'Ready for Delivery', 'Delivered'
    statusStep: 4, // 1 to 6
    processingSubStage: 'Ironing and Folding', // 'Received at facility', 'Washing', 'Drying', 'Ironing and Folding', 'Quality Check'
    assignedStaff: 'Ramesh Kumar',
    staffPhone: '+91 98200 44556',
    estimatedDelivery: 'Tomorrow, 06:30 PM',
    createdAt: '2026-11-04 14:30',
    totalEstimatedWeightKg: 4.8,
    totalItemsCount: 12,
    subtotal: 619,
    communityDiscount: 62, // 10%
    tax: 28,
    totalAmount: 585,
    paymentStatus: 'Paid Online',
    paymentMethod: 'UPI (Google Pay)',
    specialInstructions: 'Please use extra fabric conditioner on cotton shirts. Hang dry the blue linen shirt.',
    garments: [
      { id: 'g1', type: 'Formal Shirts', count: 4, color: 'White, Light Blue, Striped', condition: 'Slight yellowing on inner collar (Pre-existing)', instructions: 'Medium starch steam press' },
      { id: 'g2', type: 'Trousers / Chinos', count: 3, color: 'Navy Blue, Charcoal, Khaki', condition: 'Good condition, no tears', instructions: 'Sharp crease along leg line' },
      { id: 'g3', type: 'Cotton T-Shirts', count: 3, color: 'Black, Olive, Grey', condition: 'Normal wear', instructions: 'Fold neatly, no hangers' },
      { id: 'g4', type: 'Cotton Bedsheet', count: 2, color: 'Floral Pastel', condition: 'Small coffee spot on hem', instructions: 'Gentle stain spot-wash' }
    ],
    inspectionStatus: 'Verified by Staff',
    inspectionNotes: 'All 12 garments verified at intake desk. Coffee mark on bedsheet noted and pre-treated.',
    ecoMetrics: {
      waterSavedLiters: 42,
      carbonReductionKg: 1.4,
      ecoDetergentUsed: true
    },
    timeline: [
      { step: 'Booked', time: '04 Nov, 02:30 PM', completed: true, note: 'Order placed via Resident Portal with 10% Group Rebate' },
      { step: 'Pickup Scheduled', time: '04 Nov, 03:00 PM', completed: true, note: 'Assigned to Green Glen Palms morning collection route' },
      { step: 'Collected', time: '05 Nov, 08:15 AM', completed: true, note: 'Picked up from Flat 402 by Field Agent Ramesh Kumar' },
      { step: 'Processing', time: '05 Nov, 10:45 AM', completed: true, note: 'Garments verified. Eco wash and steam pressing underway' },
      { step: 'Ready for Delivery', time: 'Pending', completed: false, note: 'Packaging in eco-friendly garment bags' },
      { step: 'Delivered', time: 'Pending', completed: false, note: 'Scheduled handover at apartment lobby' }
    ]
  },
  {
    id: 'FF-8820',
    customerName: 'Rahul Verma',
    customerEmail: 'rahul.verma@example.com',
    customerPhone: '+91 97400 11223',
    addressType: 'apartment',
    buildingId: 'bldg-1',
    buildingName: 'Green Glen Palms',
    tower: 'Tower C',
    flatNumber: '704',
    fullAddress: 'Flat 704, Tower C, Green Glen Palms, Bellandur, Bangalore',
    serviceId: 'wash-fold',
    serviceName: 'Wash & Fold',
    pickupDate: '2026-11-05',
    pickupSlot: 'Morning Slot: 07:30 AM - 09:00 AM',
    isGroupedSlot: true,
    status: 'Collected',
    statusStep: 3,
    processingSubStage: 'Received at facility',
    assignedStaff: 'Ramesh Kumar',
    staffPhone: '+91 98200 44556',
    estimatedDelivery: 'Tomorrow, 08:00 PM',
    createdAt: '2026-11-04 18:10',
    totalEstimatedWeightKg: 6.0,
    totalItemsCount: 16,
    subtotal: 534,
    communityDiscount: 53,
    tax: 24,
    totalAmount: 505,
    paymentStatus: 'Pending On Delivery',
    paymentMethod: 'Cash / UPI on Handover',
    specialInstructions: 'Separate darks and athletic wear.',
    garments: [
      { id: 'g11', type: 'T-Shirts & Polos', count: 8, color: 'Mixed casuals', condition: 'Good', instructions: 'Fold compact' },
      { id: 'g12', type: 'Shorts & Gymwear', count: 5, color: 'Darks', condition: 'Good', instructions: 'Low heat tumble dry' },
      { id: 'g13', type: 'Bath Towels', count: 3, color: 'White, Grey', condition: 'Good', instructions: 'Fluffy dry' }
    ],
    inspectionStatus: 'Awaiting Staff Inspection',
    inspectionNotes: 'Bag sealed with tamper proof tag #TAG-771',
    ecoMetrics: {
      waterSavedLiters: 58,
      carbonReductionKg: 1.8,
      ecoDetergentUsed: true
    },
    timeline: [
      { step: 'Booked', time: '04 Nov, 06:10 PM', completed: true, note: 'Order placed by resident' },
      { step: 'Pickup Scheduled', time: '04 Nov, 06:40 PM', completed: true, note: 'Added to Ramesh Kumar route' },
      { step: 'Collected', time: '05 Nov, 08:40 AM', completed: true, note: 'Picked up from Flat 704' },
      { step: 'Processing', time: 'Pending', completed: false, note: 'In transit to central eco-hub' },
      { step: 'Ready for Delivery', time: 'Pending', completed: false, note: 'Pending' },
      { step: 'Delivered', time: 'Pending', completed: false, note: 'Pending' }
    ]
  },
  {
    id: 'FF-8815',
    customerName: 'Meera Nambiar',
    customerEmail: 'meera.nambiar@example.com',
    customerPhone: '+91 99001 22334',
    addressType: 'independent',
    buildingId: null,
    buildingName: null,
    tower: null,
    flatNumber: null,
    fullAddress: 'Villa 14, Palm Meadows, Ramagondanahalli, Whitefield, Bangalore',
    serviceId: 'dry-cleaning',
    serviceName: 'Eco Dry Cleaning',
    pickupDate: '2026-11-04',
    pickupSlot: 'Evening Slot: 05:00 PM - 07:00 PM',
    isGroupedSlot: false,
    status: 'Ready for Delivery',
    statusStep: 5,
    processingSubStage: 'Quality Check Passed',
    assignedStaff: 'Suresh Gowda',
    staffPhone: '+91 98112 33445',
    estimatedDelivery: 'Today, 07:30 PM',
    createdAt: '2026-11-03 11:00',
    totalEstimatedWeightKg: 2.5,
    totalItemsCount: 4,
    subtotal: 960,
    communityDiscount: 0,
    tax: 48,
    totalAmount: 1008,
    paymentStatus: 'Paid Online',
    paymentMethod: 'Credit Card',
    specialInstructions: 'Pure Kanjeevaram silk saree requires specialized hydrocarbon cycle only.',
    garments: [
      { id: 'g21', type: 'Silk Saree & Blouse', count: 1, color: 'Crimson & Gold Zari', condition: 'Zari in good condition, faint perfume mark', instructions: 'Hand steam finish, acid-free butter paper packaging' },
      { id: 'g22', type: 'Men Woolen Blazer', count: 1, color: 'Midnight Navy', condition: 'No tears', instructions: 'Wooden shoulder contour hanger' },
      { id: 'g23', type: 'Evening Gown', count: 2, color: 'Emerald Satin, Black Crepe', condition: 'Beadwork intact', instructions: 'Delicate mesh pouch drying' }
    ],
    inspectionStatus: 'Verified by Staff',
    inspectionNotes: 'All 4 delicate items checked. Beadwork inspected, zero loss. Saree packed in breathable garment pouch.',
    ecoMetrics: {
      waterSavedLiters: 35,
      carbonReductionKg: 2.1,
      ecoDetergentUsed: true
    },
    timeline: [
      { step: 'Booked', time: '03 Nov, 11:00 AM', completed: true, note: 'Express dry clean booked' },
      { step: 'Pickup Scheduled', time: '03 Nov, 12:00 PM', completed: true, note: 'Pickup assigned to Suresh Gowda' },
      { step: 'Collected', time: '03 Nov, 05:30 PM', completed: true, note: 'Securely collected in Freshfold garment bag' },
      { step: 'Processing', time: '04 Nov, 10:00 AM', completed: true, note: 'Eco hydrocarbon dry cleaning completed' },
      { step: 'Ready for Delivery', time: '04 Nov, 04:30 PM', completed: true, note: 'Out on delivery vehicle' },
      { step: 'Delivered', time: 'Pending', completed: false, note: 'Driver approaching Whitefield' }
    ]
  },
  {
    id: 'FF-8802',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@example.com',
    customerPhone: '+91 98451 98765',
    addressType: 'apartment',
    buildingId: 'bldg-1',
    buildingName: 'Green Glen Palms',
    tower: 'Tower B',
    flatNumber: '402',
    fullAddress: 'Flat 402, Tower B, Green Glen Palms, Bellandur, Bangalore',
    serviceId: 'wash-fold',
    serviceName: 'Wash & Fold',
    pickupDate: '2026-10-28',
    pickupSlot: 'Morning Slot: 07:30 AM - 09:00 AM',
    isGroupedSlot: true,
    status: 'Delivered',
    statusStep: 6,
    processingSubStage: 'Completed',
    assignedStaff: 'Ramesh Kumar',
    staffPhone: '+91 98200 44556',
    estimatedDelivery: '29 Oct, 06:00 PM',
    createdAt: '2026-10-28 08:00',
    totalEstimatedWeightKg: 5.2,
    totalItemsCount: 14,
    subtotal: 462,
    communityDiscount: 46,
    tax: 21,
    totalAmount: 437,
    paymentStatus: 'Paid Online',
    paymentMethod: 'UPI',
    specialInstructions: 'Regular wash, mild fragrance.',
    garments: [
      { id: 'g31', type: 'Daily Wear', count: 14, color: 'Multi', condition: 'Good', instructions: 'Folded' }
    ],
    inspectionStatus: 'Verified by Staff',
    inspectionNotes: 'All 14 items verified and successfully returned.',
    ecoMetrics: {
      waterSavedLiters: 48,
      carbonReductionKg: 1.5,
      ecoDetergentUsed: true
    },
    timeline: [
      { step: 'Booked', time: '28 Oct, 08:00 AM', completed: true, note: 'Booked' },
      { step: 'Pickup Scheduled', time: '28 Oct, 08:15 AM', completed: true, note: 'Scheduled' },
      { step: 'Collected', time: '28 Oct, 08:45 AM', completed: true, note: 'Collected' },
      { step: 'Processing', time: '28 Oct, 02:00 PM', completed: true, note: 'Processed' },
      { step: 'Ready for Delivery', time: '29 Oct, 11:00 AM', completed: true, note: 'Ready' },
      { step: 'Delivered', time: '29 Oct, 05:40 PM', completed: true, note: 'Delivered to resident at door' }
    ]
  }
];

export const INITIAL_STAFF = [
  {
    id: 'staff-1',
    name: 'Ramesh Kumar',
    role: 'Senior Route Executive & Logistics Lead',
    phone: '+91 98200 44556',
    vehicleNo: 'KA-01-MJ-9921 (Electric Van)',
    assignedZone: 'Bellandur & Outer Ring Road Cluster',
    activePickups: 6,
    activeDeliveries: 4,
    rating: 4.9,
    status: 'On Duty'
  },
  {
    id: 'staff-2',
    name: 'Suresh Gowda',
    role: 'Logistics Specialist & Delicate Garment Handler',
    phone: '+91 98112 33445',
    vehicleNo: 'KA-03-EK-1204 (Electric Van)',
    assignedZone: 'Whitefield & Varthur Hub',
    activePickups: 4,
    activeDeliveries: 5,
    rating: 4.8,
    status: 'On Duty'
  },
  {
    id: 'staff-3',
    name: 'Kavita Nair',
    role: 'Chief Garment Inspector & Fabric Care Lead',
    phone: '+91 98450 77889',
    vehicleNo: 'Facility Central Hub',
    assignedZone: 'Bellandur Central Eco-Hub',
    activePickups: 0,
    activeDeliveries: 0,
    rating: 5.0,
    status: 'In Facility'
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    buildingId: 'bldg-1',
    buildingName: 'Green Glen Palms',
    title: 'Monsoon Curtain & Duvet Deep Clean Week',
    date: '2026-11-03',
    author: 'Apartment Management & Freshfold Team',
    category: 'Special Drive',
    content: 'All residents of Green Glen Palms get an extra 15% discount on blankets, comforters, and curtains picked up during the Tuesday morning grouped slot. Use code RAINREADY at booking!',
    priority: 'High'
  },
  {
    id: 'ann-2',
    buildingId: 'all',
    buildingName: 'All Partner Communities',
    title: 'New Electric Van Fleet Introduced',
    date: '2026-10-30',
    author: 'Freshfold Operations',
    category: 'Sustainability',
    content: 'Freshfold has transitioned 100% of community collection vans to zero-emission EVs, saving an additional 250kg of CO2 per residential complex monthly.',
    priority: 'Normal'
  },
  {
    id: 'ann-3',
    buildingId: 'bldg-2',
    buildingName: 'Prestige Lakeside Habitat',
    title: 'Extended Evening Pickup Slot Launched',
    date: '2026-10-25',
    author: 'Society RWA Committee',
    category: 'Schedule',
    content: 'Following resident requests, a 07:00 PM to 08:30 PM grouped slot is now live every weekday for working professionals.',
    priority: 'Normal'
  }
];

export const INITIAL_COMPLAINTS = [
  {
    id: 'TKT-1042',
    orderId: 'FF-8821',
    customerName: 'Priya Sharma',
    customerPhone: '+91 98451 98765',
    buildingName: 'Green Glen Palms (Flat 402)',
    category: 'Garment Instruction Query',
    subject: 'Request to ensure cold rinse for linen shirt',
    description: 'I noticed on my passport that I added a linen shirt. Please confirm the wash team uses cold water cycle so there is zero shrinkage.',
    status: 'Resolved',
    priority: 'Medium',
    createdAt: '2026-11-04 15:00',
    assignedTo: 'Kavita Nair (Fabric Care Lead)',
    resolutionNote: 'Confirmed with intake desk. The blue linen shirt has been tagged for separate 20°C wool/linen cold soak.',
    photoUrl: null
  },
  {
    id: 'TKT-1039',
    orderId: 'FF-8790',
    customerName: 'Arun Iyer',
    customerPhone: '+91 99123 44556',
    buildingName: 'Sobha Dream Acres (Flat 312)',
    category: 'Missing Garment Notice',
    subject: 'One grey gym sock missing from pack',
    description: 'Received bag yesterday evening, one athletic sock from pair missing.',
    status: 'Investigating',
    priority: 'Low',
    createdAt: '2026-11-03 19:30',
    assignedTo: 'Ramesh Kumar',
    resolutionNote: 'Checking intake photos and dryer lint separator drum.',
    photoUrl: null
  }
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'individual-lite',
    name: 'Single Professional',
    tier: 'Essential Care',
    price: 999,
    period: 'month',
    quotaKg: 12,
    freePickups: 4,
    ironingIncluded: '10 Pieces',
    turnaround: '24 Hours',
    features: [
      '12 kg Wash & Fold quota per month',
      '4 Free home doorstep pickups',
      '10 Complimentary steam pressed shirts',
      'Digital Garment Passport tracking',
      'Carry forward unused kg (up to 3kg)'
    ],
    highlight: false,
    badge: 'Popular for Singles'
  },
  {
    id: 'family-plus',
    name: 'Family Complete',
    tier: 'Most Popular',
    price: 1999,
    period: 'month',
    quotaKg: 30,
    freePickups: 8,
    ironingIncluded: '25 Pieces',
    turnaround: '24 Hours',
    features: [
      '30 kg Wash & Fold / Steam Iron quota',
      '8 Priority doorstep pickups',
      '25 Complimentary steam ironed formals',
      '1 Bedsheet / Quilt wash free per month',
      'Free antimicrobial sanitize treatment',
      'Zero cancellation charge'
    ],
    highlight: true,
    badge: 'Best Family Value'
  },
  {
    id: 'apartment-community',
    name: 'Apartment Group Pass',
    tier: 'Community Exclusive',
    price: 1499,
    period: 'month',
    quotaKg: 25,
    freePickups: 'Unlimited Group Slots',
    ironingIncluded: '20 Pieces',
    turnaround: 'Same Day / 24 Hours',
    features: [
      'Special 10% flat rebate on extra kg',
      'Access to daily morning & evening building van slots',
      'Dedicated building locker collection option',
      'Digital passport with concierge priority',
      'Grouped green transit (carbon neutral)'
    ],
    highlight: false,
    badge: 'Apartment Resident Special'
  }
];

