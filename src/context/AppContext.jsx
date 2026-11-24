import React, { createContext, useContext, useState, useEffect } from 'react';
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

const AppContext = createContext();

export const INITIAL_CUSTOMERS = [
  {
    id: 'user-priya',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98451 98765',
    password: 'password123',
    role: 'customer',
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
  admin: {
    id: 'admin-root',
    name: 'Operations Director',
    email: 'superadmin@freshfold.com',
    phone: '+91 98000 00000',
    password: 'admin123',
    role: 'admin',
    title: 'Head of Operations & City Logistics',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  }
};

export const AppProvider = ({ children }) => {
  // Theme state: 'light' or 'dark'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('freshfold_theme');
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
    localStorage.setItem('freshfold_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setThemeMode = (mode) => {
    if (mode === 'dark' || mode === 'light') {
      setTheme(mode);
    }
  };

  // Load user session: strictly default to unauthenticated 'guest' unless a user is logged in
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('freshfold_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [currentRole, setCurrentRole] = useState(() => {
    const savedUser = localStorage.getItem('freshfold_user');
    if (savedUser) {
      return localStorage.getItem('freshfold_role') || 'guest';
    }
    return 'guest';
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('freshfold_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [providers, setProviders] = useState(() => {
    const saved = localStorage.getItem('freshfold_providers');
    return saved ? JSON.parse(saved) : INITIAL_PROVIDERS;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('freshfold_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('freshfold_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [buildings, setBuildings] = useState(() => {
    const saved = localStorage.getItem('freshfold_buildings');
    return saved ? JSON.parse(saved) : INITIAL_BUILDINGS;
  });

  const [staffList, setStaffList] = useState(() => {
    const saved = localStorage.getItem('freshfold_staff');
    return saved ? JSON.parse(saved) : INITIAL_STAFF;
  });

  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem('freshfold_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem('freshfold_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [toast, setToast] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('freshfold_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('freshfold_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('freshfold_providers', JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem('freshfold_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('freshfold_staff', JSON.stringify(staffList));
  }, [staffList]);

  useEffect(() => {
    localStorage.setItem('freshfold_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('freshfold_announcements', JSON.stringify(announcements));
  }, [announcements]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const logout = () => {
    setCurrentRole('guest');
    setCurrentUser(null);
    localStorage.setItem('freshfold_role', 'guest');
    localStorage.removeItem('freshfold_user');
    showToast('Signed out successfully.', 'info');
  };

  const switchRole = (newRole) => {
    setCurrentRole(newRole);
    localStorage.setItem('freshfold_role', newRole);
    if (newRole === 'guest') {
      setCurrentUser(null);
      localStorage.removeItem('freshfold_user');
      showToast('Switched to Public Website view', 'info');
    } else {
      const user = DEMO_USERS[newRole] || (newRole === 'customer' ? customers[0] : providers[0]);
      setCurrentUser(user);
      localStorage.setItem('freshfold_user', JSON.stringify(user));
      showToast(`Switched view to ${user.name || user.businessName} (${newRole.toUpperCase()})`, 'success');
    }
  };

  // Dedicated Login Function with Role Separation
  const loginAuth = async ({ role, identifier, password, rememberMe }) => {
    const cleanId = (identifier || '').trim().toLowerCase();
    const cleanPhone = (identifier || '').trim().replace(/[\s+-]/g, '');

    if (role === 'customer') {
      // Cross-role separation guard: Check if this identifier is a service provider account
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

      setCurrentUser(matched);
      setCurrentRole('customer');
      localStorage.setItem('freshfold_role', 'customer');
      localStorage.setItem('freshfold_user', JSON.stringify(matched));

      if (rememberMe) {
        localStorage.setItem('freshfold_remember_customer', JSON.stringify({ identifier: matched.email }));
      } else {
        localStorage.removeItem('freshfold_remember_customer');
      }

      showToast(`Welcome back, ${matched.name}!`, 'success');
      return { success: true, redirect: '/customer', user: matched };
    } else {
      // Service Provider Login
      // Cross-role separation guard: Customer cannot enter service provider portal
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

      setCurrentUser(matched);
      setCurrentRole('staff');
      localStorage.setItem('freshfold_role', 'staff');
      localStorage.setItem('freshfold_user', JSON.stringify(matched));

      if (rememberMe) {
        localStorage.setItem('freshfold_remember_provider', JSON.stringify({ identifier: matched.email }));
      } else {
        localStorage.removeItem('freshfold_remember_provider');
      }

      showToast(`Welcome, ${matched.businessName || matched.name}! Provider Console opened.`, 'success');
      return { success: true, redirect: '/staff', user: matched };
    }
  };

  // Customer Registration
  const registerCustomer = async (data) => {
    const cleanEmail = (data.email || '').trim().toLowerCase();
    const cleanPhone = (data.phone || '').trim().replace(/[\s+-]/g, '');

    // Check conflict
    const exists = customers.some(
      (c) => c.email.toLowerCase() === cleanEmail || c.phone.replace(/[\s+-]/g, '') === cleanPhone
    );
    if (exists) {
      return { success: false, error: 'A customer account with this email or mobile number already exists.' };
    }

    const isProvider = providers.some((p) => p.email.toLowerCase() === cleanEmail);
    if (isProvider) {
      return { success: false, error: 'This email is already registered as a Service Provider account.' };
    }

    const newCustomer = {
      id: `cust-${Date.now()}`,
      name: data.name,
      email: cleanEmail,
      phone: data.phone,
      password: data.password,
      role: 'customer',
      addressType: data.addressType || 'apartment',
      buildingId: data.buildingId || 'bldg-1',
      buildingName: data.buildingName || 'Green Glen Palms',
      tower: data.tower || 'Tower B',
      flatNumber: data.flatNumber || '',
      address: data.address || `${data.tower ? data.tower + ', ' : ''}${data.flatNumber ? 'Flat ' + data.flatNumber + ', ' : ''}${data.buildingName || data.street || 'Bangalore'}`,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      memberSince: 'Today',
      plan: 'Freshfold Resident Account',
      ecoSavings: { waterSaved: 0, carbonSaved: 0, ordersCount: 0 }
    };

    const updated = [newCustomer, ...customers];
    setCustomers(updated);
    localStorage.setItem('freshfold_customers', JSON.stringify(updated));

    // Sign in the newly registered customer
    setCurrentUser(newCustomer);
    setCurrentRole('customer');
    localStorage.setItem('freshfold_role', 'customer');
    localStorage.setItem('freshfold_user', JSON.stringify(newCustomer));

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

    const isCustomer = customers.some((c) => c.email.toLowerCase() === cleanEmail);
    if (isCustomer) {
      return { success: false, error: 'This email is already registered as a Customer. Please use a distinct business email.' };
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
      servicesProvided: data.servicesProvided && data.servicesProvided.length > 0
        ? data.servicesProvided
        : ['Wash & Fold', 'Wash & Steam Iron'],
      rating: 5.0,
      status: 'On Duty',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    };

    const updatedProviders = [newProvider, ...providers];
    setProviders(updatedProviders);
    localStorage.setItem('freshfold_providers', JSON.stringify(updatedProviders));

    const updatedStaff = [newProvider, ...staffList];
    setStaffList(updatedStaff);
    localStorage.setItem('freshfold_staff', JSON.stringify(updatedStaff));

    // Sign in the newly registered provider
    setCurrentUser(newProvider);
    setCurrentRole('staff');
    localStorage.setItem('freshfold_role', 'staff');
    localStorage.setItem('freshfold_user', JSON.stringify(newProvider));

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
          note: `Scheduled for route collection`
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
      'Booked': 1,
      'Pickup Scheduled': 2,
      'Collected': 3,
      'Processing': 4,
      'Ready for Delivery': 5,
      'Delivered': 6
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

  // Resolve complaint
  const resolveComplaint = (complaintId, resolutionNote) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, status: 'Resolved', resolutionNote } : c))
    );
    showToast(`Ticket #${complaintId} marked as Resolved.`, 'success');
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

  // Admin update service price
  const updateServicePrice = (serviceId, newPrice) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, price: Number(newPrice) } : s))
    );
    showToast('Service price updated successfully', 'success');
  };

  // Reset to initial mock data
  const resetData = () => {
    localStorage.removeItem('freshfold_orders');
    localStorage.removeItem('freshfold_services');
    localStorage.removeItem('freshfold_customers');
    localStorage.removeItem('freshfold_providers');
    localStorage.removeItem('freshfold_staff');
    localStorage.removeItem('freshfold_complaints');
    localStorage.removeItem('freshfold_announcements');
    setOrders(INITIAL_ORDERS);
    setServices(INITIAL_SERVICES);
    setCustomers(INITIAL_CUSTOMERS);
    setProviders(INITIAL_PROVIDERS);
    setStaffList(INITIAL_STAFF);
    setComplaints(INITIAL_COMPLAINTS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    showToast('Reset sample data to factory demo state', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        setThemeMode,
        currentRole,
        currentUser,
        switchRole,
        logout,
        loginAuth,
        registerCustomer,
        registerServiceProvider,
        customers,
        providers,
        orders,
        addOrder,
        updateOrderStatus,
        updateGarmentInspection,
        services,
        updateServicePrice,
        buildings,
        staffList,
        complaints,
        addComplaint,
        resolveComplaint,
        announcements,
        addAnnouncement,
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
