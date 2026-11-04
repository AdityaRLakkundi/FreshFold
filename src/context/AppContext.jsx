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

export const DEMO_USERS = {
  customer: {
    id: 'user-priya',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98451 98765',
    role: 'customer',
    addressType: 'apartment',
    buildingId: 'bldg-1',
    buildingName: 'Green Glen Palms',
    tower: 'Tower B',
    flatNumber: '402',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    memberSince: 'March 2025',
    plan: 'Apartment Group Pass (Active)',
    ecoSavings: { waterSaved: 380, carbonSaved: 14.5, ordersCount: 8 }
  },
  staff: {
    id: 'staff-1',
    name: 'Ramesh Kumar',
    email: 'ramesh.logistics@freshfold.com',
    phone: '+91 98200 44556',
    role: 'staff',
    title: 'Senior Route Executive & Logistics Lead',
    assignedZone: 'Bellandur & Outer Ring Road Cluster',
    vehicleNo: 'KA-01-MJ-9921 (Electric Van)',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  management: {
    id: 'mgr-sunil',
    name: 'Sunil Mehta',
    email: 'rwa.president@greenglen.org',
    phone: '+91 98450 12345',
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
    role: 'admin',
    title: 'Head of Operations & City Logistics',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  }
};

export const AppProvider = ({ children }) => {
  // Load state from localStorage or initial mock data
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('freshfold_role') || 'guest';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedRole = localStorage.getItem('freshfold_role') || 'guest';
    return DEMO_USERS[savedRole] || null;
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
    localStorage.setItem('freshfold_services', JSON.stringify(services));
  }, [services]);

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

  const switchRole = (newRole) => {
    setCurrentRole(newRole);
    localStorage.setItem('freshfold_role', newRole);
    if (newRole === 'guest') {
      setCurrentUser(null);
      showToast('Switched to Public Website view', 'info');
    } else {
      const user = DEMO_USERS[newRole];
      setCurrentUser(user);
      showToast(`Switched view to ${user.name} (${newRole.toUpperCase()})`, 'success');
    }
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
        const now = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ', ' +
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

  // Update digital garment inspection verification (used by Staff Garment Inspection)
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
    localStorage.removeItem('freshfold_complaints');
    localStorage.removeItem('freshfold_announcements');
    setOrders(INITIAL_ORDERS);
    setServices(INITIAL_SERVICES);
    setComplaints(INITIAL_COMPLAINTS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    showToast('Reset sample data to factory demo state', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        currentUser,
        switchRole,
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
