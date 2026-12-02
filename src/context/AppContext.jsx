import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  INITIAL_SERVICES,
  INITIAL_BUILDINGS,
  INITIAL_ORDERS,
  INITIAL_STAFF,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_COMPLAINTS,
  SUBSCRIPTION_PLANS,
  INITIAL_GARMENT_TYPES
} from './mockData';
import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  loadStringFromStorage,
  saveStringToStorage,
  removeFromStorage,
  clearDomainStorage,
  isAuthorizedAdminSession
} from '../services/storageService';

const AppContext = createContext();

export const INITIAL_CUSTOMERS = [
  {
    id: 'user-priya',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98451 98765',
    password: 'password123',
    role: 'customer',
    status: 'Active',
    addressType: 'apartment',
    buildingId: 'bldg-1',
    buildingName: 'Green Glen Palms',
    tower: 'Tower B',
    flatNumber: '402',
    address: 'Flat 402, Tower B, Green Glen Palms, Bellandur, Bangalore',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    memberSince: 'March 2025',
    plan: 'Apartment Group Pass (Active)',
    ecoSavings: { waterSaved: 380, carbonSaved: 14.5, ordersCount: 8 }
  }
];

export const INITIAL_PROVIDERS = [
  {
    id: 'staff-1',
    businessName: 'Freshfold Express Logistics Hub',
    ownerName: 'Ramesh Kumar',
    name: 'Ramesh Kumar',
    email: 'ramesh.logistics@freshfold.com',
    phone: '+91 98200 44556',
    password: 'provider123',
    role: 'staff',
    title: 'Senior Route Executive & Logistics Lead',
    serviceLocation: 'Bellandur & Outer Ring Road Cluster',
    assignedZone: 'Bellandur & Outer Ring Road Cluster',
    vehicleNo: 'KA-01-MJ-9921 (Electric Van)',
    servicesProvided: ['Wash & Fold', 'Wash & Steam Iron', 'Steam Pressing Only', 'Eco Dry Cleaning', 'Express 6-Hour Service'],
    rating: 4.9,
    status: 'On Duty',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  }
];

export const INITIAL_ADMINS = [
  {
    id: 'admin-root',
    name: 'Operations Director',
    email: 'superadmin@freshfold.com',
    phone: '+91 98000 00000',
    password: 'admin123',
    role: 'admin',
    status: 'Active',
    title: 'Head of Operations & City Logistics',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  }
];

export const INITIAL_SYSTEM_SETTINGS = {
  communityDiscountPct: 10,
  waterSavingRatio: 8.5,
  carbonOffsetRatio: 0.32,
  expressMultiplier: 1.4,
  autoBarcodeScan: true
};

export const DEMO_USERS = {
  customer: INITIAL_CUSTOMERS[0],
  staff: INITIAL_PROVIDERS[0],
  management: {
    id: 'mgr-sunil',
    name: 'Sunil Mehta',
    email: 'rwa.president@greenglen.org',
    phone: '+91 98450 12345',
    password: 'manager123',
    role: 'management',
    buildingId: 'bldg-1',
    buildingName: 'Green Glen Palms',
    title: 'RWA President & Community Liaison',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
  },
  admin: INITIAL_ADMINS[0]
};

export const AppProvider = ({ children }) => {
  // Theme state: 'light' or 'dark'
  const [theme, setTheme] = useState(() => {
    const savedTheme = loadStringFromStorage(STORAGE_KEYS.THEME, '');
    if (savedTheme) return savedTheme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    saveStringToStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setThemeMode = (mode) => {
    if (mode === 'dark' || mode === 'light') {
      setTheme(mode);
    }
  };

  // Authorized Admin Directory
  const [admins, setAdmins] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ADMINS, INITIAL_ADMINS)
  );

  // Load user session: strictly default to unauthenticated 'guest' unless a valid user is logged in
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.USER, null)
  );

  const [currentRole, setCurrentRole] = useState(() => {
    const savedUser = loadFromStorage(STORAGE_KEYS.USER, null);
    if (savedUser && savedUser.role) {
      const savedRole = loadStringFromStorage(STORAGE_KEYS.ROLE, 'guest');
      return savedUser.role === savedRole ? savedRole : 'guest';
    }
    return 'guest';
  });

  // Strict session integrity verification (guards against role tampering in localStorage)
  const isAdminAuthorized = useMemo(
    () => isAuthorizedAdminSession(currentUser, currentRole, admins),
    [currentUser, currentRole, admins]
  );

  useEffect(() => {
    if (currentRole === 'admin' && !isAdminAuthorized) {
      setCurrentRole('guest');
      setCurrentUser(null);
      saveStringToStorage(STORAGE_KEYS.ROLE, 'guest');
      removeFromStorage(STORAGE_KEYS.USER);
    }
  }, [currentRole, isAdminAuthorized]);

  const [customers, setCustomers] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS)
  );

  const [providers, setProviders] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROVIDERS, INITIAL_PROVIDERS)
  );

  const [orders, setOrders] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );

  const [services, setServices] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SERVICES, INITIAL_SERVICES)
  );

  const [buildings, setBuildings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.BUILDINGS, INITIAL_BUILDINGS)
  );

  const [staffList, setStaffList] = useState(() =>
    loadFromStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF)
  );

  const [complaints, setComplaints] = useState(() =>
    loadFromStorage(STORAGE_KEYS.COMPLAINTS, INITIAL_COMPLAINTS)
  );

  const [announcements, setAnnouncements] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS)
  );

  const [systemSettings, setSystemSettings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SYSTEM_SETTINGS, INITIAL_SYSTEM_SETTINGS)
  );

  const [toast, setToast] = useState(null);

  // Sync domain state via storage adapter
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ADMINS, admins);
  }, [admins]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CUSTOMERS, customers);
  }, [customers]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROVIDERS, providers);
  }, [providers]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SERVICES, services);
  }, [services]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BUILDINGS, buildings);
  }, [buildings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.STAFF, staffList);
  }, [staffList]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.COMPLAINTS, complaints);
  }, [complaints]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
  }, [announcements]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SYSTEM_SETTINGS, systemSettings);
  }, [systemSettings]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const requireAdminAccess = () => {
    if (!isAdminAuthorized) {
      showToast('Access Denied: Administrator privileges are required for this action.', 'error');
      return false;
    }
    return true;
  };

  const logout = () => {
    setCurrentRole('guest');
    setCurrentUser(null);
    saveStringToStorage(STORAGE_KEYS.ROLE, 'guest');
    removeFromStorage(STORAGE_KEYS.USER);
    showToast('Signed out successfully.', 'info');
  };

  const switchRole = (newRole) => {
    setCurrentRole(newRole);
    saveStringToStorage(STORAGE_KEYS.ROLE, newRole);
    if (newRole === 'guest') {
      setCurrentUser(null);
      removeFromStorage(STORAGE_KEYS.USER);
      showToast('Switched to Public Website view', 'info');
    } else {
      const user = DEMO_USERS[newRole] || (newRole === 'customer' ? customers[0] : providers[0]);
      setCurrentUser(user);
      saveToStorage(STORAGE_KEYS.USER, user);
      showToast(`Switched view to ${user.name || user.businessName} (${newRole.toUpperCase()})`, 'success');
    }
  };

  // Dedicated Login Function with strict Role Separation (Customer & Service Provider)
  const loginAuth = async ({ role, identifier, password, rememberMe }) => {
    const cleanId = (identifier || '').trim().toLowerCase();
    const cleanPhone = (identifier || '').trim().replace(/[\s+-]/g, '');

    // Prevent admin accounts from logging in via standard login tabs
    const isAdminAccount = admins.find(
      (a) => a.email.toLowerCase() === cleanId || a.phone.replace(/[\s+-]/g, '') === cleanPhone
    );
    if (isAdminAccount) {
      return {
        success: false,
        error: 'Admin accounts must authenticate through the dedicated Admin Portal.'
      };
    }

    if (role === 'customer') {
      const isProvider = providers.find(
        (p) => p.email.toLowerCase() === cleanId || p.phone.replace(/[\s+-]/g, '') === cleanPhone
      );
      if (isProvider) {
        return {
          success: false,
          error: 'This account is registered as a Service Provider. Please switch to the "Service Provider Login" tab to access your dashboard.'
        };
      }

      const matched = customers.find(
        (c) =>
          (c.email.toLowerCase() === cleanId || c.phone.replace(/[\s+-]/g, '') === cleanPhone) &&
          c.password === password
      );

      if (!matched) {
        return {
          success: false,
          error: 'Invalid customer email or password. (Demo: priya.sharma@example.com / password123)'
        };
      }

      if (matched.status === 'Suspended') {
        return {
          success: false,
          error: 'This customer account is currently suspended. Please contact Freshfold Operations Support.'
        };
      }

      setCurrentUser(matched);
      setCurrentRole('customer');
      saveStringToStorage(STORAGE_KEYS.ROLE, 'customer');
      saveToStorage(STORAGE_KEYS.USER, matched);

      if (rememberMe) {
        saveToStorage(STORAGE_KEYS.REMEMBER_CUSTOMER, { identifier: matched.email });
      } else {
        removeFromStorage(STORAGE_KEYS.REMEMBER_CUSTOMER);
      }

      showToast(`Welcome back, ${matched.name}!`, 'success');
      return { success: true, redirect: '/customer', user: matched };
    } else {
      const isCustomer = customers.find(
        (c) => c.email.toLowerCase() === cleanId || c.phone.replace(/[\s+-]/g, '') === cleanPhone
      );
      if (isCustomer) {
        return {
          success: false,
          error: 'Access Denied: This is a Customer account. Customers are strictly restricted from the Service Provider Portal. Please switch to "Customer Login".'
        };
      }

      const matched = providers.find(
        (p) =>
          (p.email.toLowerCase() === cleanId || p.phone.replace(/[\s+-]/g, '') === cleanPhone) &&
          p.password === password
      );

      if (!matched) {
        return {
          success: false,
          error: 'Invalid service provider credentials. (Demo: ramesh.logistics@freshfold.com / provider123)'
        };
      }

      if (matched.status === 'Suspended') {
        return {
          success: false,
          error: 'This service provider account has been suspended by Operations Admin.'
        };
      }

      setCurrentUser(matched);
      setCurrentRole('staff');
      saveStringToStorage(STORAGE_KEYS.ROLE, 'staff');
      saveToStorage(STORAGE_KEYS.USER, matched);

      if (rememberMe) {
        saveToStorage(STORAGE_KEYS.REMEMBER_PROVIDER, { identifier: matched.email });
      } else {
        removeFromStorage(STORAGE_KEYS.REMEMBER_PROVIDER);
      }

      showToast(`Welcome, ${matched.businessName || matched.name}! Provider Console opened.`, 'success');
      return { success: true, redirect: '/staff', user: matched };
    }
  };

  // Dedicated Admin Authentication (Separate from Customer & Service Provider portals)
  const loginAdmin = async ({ identifier, password, rememberMe }) => {
    const cleanId = (identifier || '').trim().toLowerCase();
    const cleanPhone = (identifier || '').trim().replace(/[\s+-]/g, '');

    const isCustomer = customers.find(
      (c) => c.email.toLowerCase() === cleanId || c.phone.replace(/[\s+-]/g, '') === cleanPhone
    );
    if (isCustomer) {
      return {
        success: false,
        error: 'Access Denied: Customer accounts are not authorized to access the Admin Portal.'
      };
    }

    const isProvider = providers.find(
      (p) => p.email.toLowerCase() === cleanId || p.phone.replace(/[\s+-]/g, '') === cleanPhone
    );
    if (isProvider) {
      return {
        success: false,
        error: 'Access Denied: Service Provider accounts are not authorized to access the Admin Portal.'
      };
    }

    const matched = admins.find(
      (a) =>
        (a.email.toLowerCase() === cleanId || a.phone.replace(/[\s+-]/g, '') === cleanPhone) &&
        a.password === password
    );

    if (!matched) {
      return {
        success: false,
        error: 'Invalid administrator credentials. Only authorized Freshfold Admin accounts may sign in here.'
      };
    }

    if (matched.status === 'Suspended') {
      return {
        success: false,
        error: 'This administrator account is currently disabled.'
      };
    }

    setCurrentUser(matched);
    setCurrentRole('admin');
    saveStringToStorage(STORAGE_KEYS.ROLE, 'admin');
    saveToStorage(STORAGE_KEYS.USER, matched);

    if (rememberMe) {
      saveToStorage(STORAGE_KEYS.REMEMBER_ADMIN, { identifier: matched.email });
    } else {
      removeFromStorage(STORAGE_KEYS.REMEMBER_ADMIN);
    }

    showToast(`Admin session verified. Welcome, ${matched.name}.`, 'success');
    return { success: true, redirect: '/admin', user: matched };
  };

  // Customer Registration
  const registerCustomer = async (data) => {
    const cleanEmail = (data.email || '').trim().toLowerCase();
    const cleanPhone = (data.phone || '').trim().replace(/[\s+-]/g, '');

    const exists = customers.some(
      (c) => c.email.toLowerCase() === cleanEmail || c.phone.replace(/[\s+-]/g, '') === cleanPhone
    );
    if (exists) {
      return { success: false, error: 'A customer account with this email or mobile number already exists.' };
    }

    const isProviderOrAdmin =
      providers.some((p) => p.email.toLowerCase() === cleanEmail) ||
      admins.some((a) => a.email.toLowerCase() === cleanEmail);
    if (isProviderOrAdmin) {
      return { success: false, error: 'This email is already registered under an operational account.' };
    }

    const newCustomer = {
      id: `cust-${Date.now()}`,
      name: data.name,
      email: cleanEmail,
      phone: data.phone,
      password: data.password,
      role: 'customer',
      status: 'Active',
      addressType: data.addressType || 'apartment',
      buildingId: data.buildingId || 'bldg-1',
      buildingName: data.buildingName || 'Green Glen Palms',
      tower: data.tower || 'Tower B',
      flatNumber: data.flatNumber || '',
      address:
        data.address ||
        `${data.tower ? data.tower + ', ' : ''}${data.flatNumber ? 'Flat ' + data.flatNumber + ', ' : ''}${data.buildingName || data.street || 'Bangalore'}`,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      memberSince: 'Today',
      plan: 'Freshfold Resident Account',
      ecoSavings: { waterSaved: 0, carbonSaved: 0, ordersCount: 0 }
    };

    const updated = [newCustomer, ...customers];
    setCustomers(updated);
    saveToStorage(STORAGE_KEYS.CUSTOMERS, updated);

    setCurrentUser(newCustomer);
    setCurrentRole('customer');
    saveStringToStorage(STORAGE_KEYS.ROLE, 'customer');
    saveToStorage(STORAGE_KEYS.USER, newCustomer);

    showToast(`Account created for ${newCustomer.name}! Welcome to Freshfold.`, 'success');
    return { success: true, redirect: '/customer', user: newCustomer };
  };

  // Service Provider Registration
  const registerServiceProvider = async (data) => {
    const cleanEmail = (data.email || '').trim().toLowerCase();
    const cleanPhone = (data.phone || '').trim().replace(/[\s+-]/g, '');

    const exists = providers.some(
      (p) => p.email.toLowerCase() === cleanEmail || p.phone.replace(/[\s+-]/g, '') === cleanPhone
    );
    if (exists) {
      return { success: false, error: 'A Service Provider with this email or phone is already registered.' };
    }

    const isConflict =
      customers.some((c) => c.email.toLowerCase() === cleanEmail) ||
      admins.some((a) => a.email.toLowerCase() === cleanEmail);
    if (isConflict) {
      return { success: false, error: 'This email is already registered under another account type. Please use a distinct business email.' };
    }

    const newProvider = {
      id: `prov-${Date.now()}`,
      businessName: data.businessName,
      ownerName: data.ownerName,
      name: data.ownerName,
      email: cleanEmail,
      phone: data.phone,
      password: data.password,
      role: 'staff',
      title: `Authorized Provider • ${data.businessName}`,
      serviceLocation: data.serviceLocation || 'Central Zone',
      assignedZone: data.serviceLocation || 'Central Zone',
      vehicleNo: data.vehicleNo || 'EV Fleet Authorized',
      servicesProvided:
        data.servicesProvided && data.servicesProvided.length > 0
          ? data.servicesProvided
          : ['Wash & Fold', 'Wash & Steam Iron'],
      rating: 5.0,
      status: 'On Duty',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    };

    const updatedProviders = [newProvider, ...providers];
    setProviders(updatedProviders);
    saveToStorage(STORAGE_KEYS.PROVIDERS, updatedProviders);

    const updatedStaff = [newProvider, ...staffList];
    setStaffList(updatedStaff);
    saveToStorage(STORAGE_KEYS.STAFF, updatedStaff);

    setCurrentUser(newProvider);
    setCurrentRole('staff');
    saveStringToStorage(STORAGE_KEYS.ROLE, 'staff');
    saveToStorage(STORAGE_KEYS.USER, newProvider);

    showToast(`Provider account registered for ${newProvider.businessName}! Welcome to the Partner Network.`, 'success');
    return { success: true, redirect: '/staff', user: newProvider };
  };

  // Add a new order
  const addOrder = (orderData) => {
    const newId = `FF-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      ...orderData,
      id: newId,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Booked',
      statusStep: 1,
      processingSubStage: 'Order Received',
      inspectionStatus: 'Pending Intake Verification',
      inspectionNotes: 'Awaiting courier collection and intake check.',
      assignedStaff: 'Ramesh Kumar',
      staffPhone: '+91 98200 44556',
      timeline: [
        {
          step: 'Booked',
          time: 'Just now',
          completed: true,
          note: `Booking confirmed via ${orderData.addressType === 'apartment' ? 'Apartment Portal' : 'Standard Web'}`
        },
        {
          step: 'Pickup Scheduled',
          time: `${orderData.pickupDate} (${orderData.pickupSlot})`,
          completed: false,
          note: 'Scheduled for route collection'
        },
        { step: 'Collected', time: 'Pending', completed: false, note: 'Field driver collection' },
        { step: 'Processing', time: 'Pending', completed: false, note: 'Eco wash and steam press at central facility' },
        { step: 'Ready for Delivery', time: 'Pending', completed: false, note: 'Quality check passed, bagged' },
        { step: 'Delivered', time: 'Pending', completed: false, note: 'Return handover' }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Order #${newId} placed successfully!`, 'success');
    return newOrder;
  };

  // Update order status (used by Staff or Admin)
  const updateOrderStatus = (orderId, newStatus, subStage = '', note = '') => {
    const statusStepMap = {
      Booked: 1,
      'Pickup Scheduled': 2,
      Collected: 3,
      Processing: 4,
      'Ready for Delivery': 5,
      Delivered: 6
    };

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        const newStep = statusStepMap[newStatus] || order.statusStep;
        const now =
          new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) +
          ', ' +
          new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

        const updatedTimeline = order.timeline.map((item, idx) => {
          if (idx + 1 < newStep) {
            return { ...item, completed: true };
          }
          if (idx + 1 === newStep) {
            return {
              ...item,
              completed: true,
              time: now,
              note: note || `Status progressed to ${newStatus}`
            };
          }
          return { ...item, completed: false };
        });

        return {
          ...order,
          status: newStatus,
          statusStep: newStep,
          processingSubStage: subStage || order.processingSubStage,
          timeline: updatedTimeline
        };
      })
    );

    showToast(`Order #${orderId} updated to ${newStatus}`, 'success');
  };

  // Admin: Assign or reassign courier/staff member to an order
  const assignOrderStaff = (orderId, staffId) => {
    if (!requireAdminAccess()) return false;
    const targetStaff = staffList.find((s) => s.id === staffId) || providers.find((p) => p.id === staffId);
    if (!targetStaff) return false;

    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              assignedStaff: targetStaff.name,
              staffPhone: targetStaff.phone || order.staffPhone
            }
          : order
      )
    );
    showToast(`Assigned ${targetStaff.name} to Order #${orderId}`, 'success');
    return true;
  };

  // Update digital garment inspection verification
  const updateGarmentInspection = (orderId, inspectionNotes, verifiedGarments) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        return {
          ...order,
          inspectionStatus: 'Verified by Staff',
          inspectionNotes: inspectionNotes || 'All items counted and checked at intake desk.',
          garments: verifiedGarments || order.garments
        };
      })
    );
    showToast(`Garment Passport for Order #${orderId} verified!`, 'success');
  };

  // Add complaint / ticket
  const addComplaint = (complaintData) => {
    const newTicketId = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newComplaint = {
      ...complaintData,
      id: newTicketId,
      status: 'Investigating',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      assignedTo: 'Kavita Nair (Fabric Care Lead)',
      resolutionNote: 'Support team has acknowledged this issue and notified the facility manager.'
    };
    setComplaints((prev) => [newComplaint, ...prev]);
    showToast(`Support Ticket #${newTicketId} submitted. Support team notified.`, 'success');
    return newComplaint;
  };

  // Admin: Resolve complaint
  const resolveComplaint = (complaintId, resolutionNote) => {
    if (!requireAdminAccess()) return false;
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, status: 'Resolved', resolutionNote } : c))
    );
    showToast(`Ticket #${complaintId} marked as Resolved.`, 'success');
    return true;
  };

  // Add announcement
  const addAnnouncement = (announcementData) => {
    const newAnn = {
      ...announcementData,
      id: `ann-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    showToast(`Announcement "${newAnn.title}" published!`, 'success');
  };

  // Admin: Update service price
  const updateServicePrice = (serviceId, newPrice) => {
    if (!requireAdminAccess()) return false;
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, price: Number(newPrice) } : s))
    );
    showToast('Service price updated successfully', 'success');
    return true;
  };

  // Admin: Update full service details
  const updateService = (serviceId, updates) => {
    if (!requireAdminAccess()) return false;
    setServices((prev) =>
      prev.map((s) =>
        s.id === serviceId
          ? { ...s, ...updates, price: updates.price !== undefined ? Number(updates.price) : s.price }
          : s
      )
    );
    showToast('Service details updated successfully', 'success');
    return true;
  };

  // Admin: Add new laundry service
  const addService = (serviceData) => {
    if (!requireAdminAccess()) return null;
    const slug = (serviceData.name || 'custom-service')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newService = {
      id: `${slug}-${Date.now().toString().slice(-4)}`,
      name: serviceData.name,
      tagline: serviceData.tagline || 'Custom curated garment care',
      icon: serviceData.icon || 'Sparkles',
      price: Number(serviceData.price) || 99,
      unit: serviceData.unit || 'per kg',
      turnaround: serviceData.turnaround || '24 Hours',
      popular: Boolean(serviceData.popular),
      description: serviceData.description || 'Managed and quality checked at Freshfold Central Eco-Hub.',
      included:
        serviceData.included && serviceData.included.length > 0
          ? serviceData.included
          : ['Bio-enzyme detergent wash', 'Temperature-controlled finish', 'Garment Passport tracking'],
      image:
        serviceData.image ||
        'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=600&q=80',
      minOrder: serviceData.minOrder || '3 kg'
    };
    setServices((prev) => [newService, ...prev]);
    showToast(`Added service "${newService.name}" to catalog`, 'success');
    return newService;
  };

  // Admin: Toggle customer or provider account status (Active / Suspended)
  const toggleUserStatus = (userId, accountType) => {
    if (!requireAdminAccess()) return false;
    if (accountType === 'customer') {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === userId ? { ...c, status: c.status === 'Suspended' ? 'Active' : 'Suspended' } : c
        )
      );
      showToast('Customer account status updated.', 'info');
      return true;
    }
    if (accountType === 'provider' || accountType === 'staff') {
      setProviders((prev) =>
        prev.map((p) =>
          p.id === userId ? { ...p, status: p.status === 'Suspended' ? 'On Duty' : 'Suspended' } : p
        )
      );
      setStaffList((prev) =>
        prev.map((s) =>
          s.id === userId ? { ...s, status: s.status === 'Suspended' ? 'On Duty' : 'Suspended' } : s
        )
      );
      showToast('Staff / provider account status updated.', 'info');
      return true;
    }
    return false;
  };

  // Admin: Add new staff member or fleet driver
  const addStaffMember = (staffData) => {
    if (!requireAdminAccess()) return null;
    const newStaff = {
      id: `staff-${Date.now().toString().slice(-4)}`,
      name: staffData.name,
      role: staffData.role || 'Pickup & Delivery Executive',
      phone: staffData.phone,
      email: staffData.email || `${staffData.name.toLowerCase().replace(/\s+/g, '.')}@freshfold.com`,
      vehicleNo: staffData.vehicleNo || 'EV Fleet Assigned',
      assignedZone: staffData.assignedZone || 'Bellandur Cluster',
      rating: 5.0,
      status: 'On Duty'
    };
    setStaffList((prev) => [newStaff, ...prev]);
    showToast(`Added ${newStaff.name} to field & facility roster`, 'success');
    return newStaff;
  };

  // Admin: Update staff duty status or zone
  const updateStaffStatus = (staffId, updates) => {
    if (!requireAdminAccess()) return false;
    setStaffList((prev) =>
      prev.map((s) => (s.id === staffId ? { ...s, ...updates } : s))
    );
    setProviders((prev) =>
      prev.map((p) => (p.id === staffId ? { ...p, ...updates } : p))
    );
    showToast('Staff roster details updated', 'success');
    return true;
  };

  // Admin: Update persisted system settings
  const updateSystemSettings = (nextSettings) => {
    if (!requireAdminAccess()) return false;
    setSystemSettings((prev) => ({ ...prev, ...nextSettings }));
    showToast('System configuration saved and persisted!', 'success');
    return true;
  };

  // Admin: Reset sample domain data to factory demo state
  const resetData = () => {
    if (!requireAdminAccess()) return false;
    clearDomainStorage();
    setOrders(INITIAL_ORDERS);
    setServices(INITIAL_SERVICES);
    setBuildings(INITIAL_BUILDINGS);
    setCustomers(INITIAL_CUSTOMERS);
    setProviders(INITIAL_PROVIDERS);
    setStaffList(INITIAL_STAFF);
    setComplaints(INITIAL_COMPLAINTS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setSystemSettings(INITIAL_SYSTEM_SETTINGS);
    showToast('Reset sample data to factory demo state', 'info');
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        setThemeMode,
        currentRole,
        currentUser,
        isAdminAuthorized,
        switchRole,
        logout,
        loginAuth,
        loginAdmin,
        registerCustomer,
        registerServiceProvider,
        admins,
        customers,
        providers,
        orders,
        addOrder,
        updateOrderStatus,
        assignOrderStaff,
        updateGarmentInspection,
        services,
        updateServicePrice,
        updateService,
        addService,
        buildings,
        staffList,
        addStaffMember,
        updateStaffStatus,
        toggleUserStatus,
        complaints,
        addComplaint,
        resolveComplaint,
        announcements,
        addAnnouncement,
        systemSettings,
        updateSystemSettings,
        toast,
        showToast,
        resetData,
        garmentTypes: INITIAL_GARMENT_TYPES,
        subscriptionPlans: SUBSCRIPTION_PLANS
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
