import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Common Components
import NotificationToast from './components/common/NotificationToast';
import ProtectedRoute from './components/common/ProtectedRoute';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import ServicesPage from './pages/public/ServicesPage';
import PricingPage from './pages/public/PricingPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import FAQPage from './pages/public/FAQPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import AdminLoginPage from './pages/public/AdminLoginPage';

// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import BookLaundryPage from './pages/customer/BookLaundryPage';
import MyOrdersPage from './pages/customer/MyOrdersPage';
import OrderTrackingPage from './pages/customer/OrderTrackingPage';
import GarmentChecklistPage from './pages/customer/GarmentChecklistPage';
import SavedAddressesPage from './pages/customer/SavedAddressesPage';
import SubscriptionPlansPage from './pages/customer/SubscriptionPlansPage';
import PaymentInvoicesPage from './pages/customer/PaymentInvoicesPage';
import ComplaintsSupportPage from './pages/customer/ComplaintsSupportPage';
import ProfileSettingsPage from './pages/customer/ProfileSettingsPage';

// Staff Pages
import StaffDashboard from './pages/staff/StaffDashboard';
import AssignedPickupsPage from './pages/staff/AssignedPickupsPage';
import AssignedDeliveriesPage from './pages/staff/AssignedDeliveriesPage';
import OrderProcessingPage from './pages/staff/OrderProcessingPage';
import GarmentInspectionPage from './pages/staff/GarmentInspectionPage';
import TaskHistoryPage from './pages/staff/TaskHistoryPage';

// Management Pages
import ManagementDashboard from './pages/management/ManagementDashboard';
import BuildingsFlatsPage from './pages/management/BuildingsFlatsPage';
import CommunityOrdersPage from './pages/management/CommunityOrdersPage';
import GroupedSchedulerPage from './pages/management/GroupedSchedulerPage';
import ServiceAnnouncementsPage from './pages/management/ServiceAnnouncementsPage';
import ComplaintsOverviewPage from './pages/management/ComplaintsOverviewPage';
import UsageReportsPage from './pages/management/UsageReportsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagementPage from './pages/admin/UserManagementPage';
import ServicePricingPage from './pages/admin/ServicePricingPage';
import StaffManagementPage from './pages/admin/StaffManagementPage';
import MasterOrdersPage from './pages/admin/MasterOrdersPage';
import AdminComplaintsPage from './pages/admin/AdminComplaintsPage';
import SystemSettingsPage from './pages/admin/SystemSettingsPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
          </Route>

          {/* Dedicated Clean Auth Pages (Standalone without duplicate Navbar/Footer/Sandbox) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Customer Portal (Protected) */}
          <Route element={<ProtectedRoute allowedRoles={['customer']} redirectUnauthTo="/login?role=customer" />}>
            <Route path="/customer" element={<DashboardLayout role="customer" />}>
              <Route index element={<CustomerDashboard />} />
              <Route path="book" element={<BookLaundryPage />} />
              <Route path="orders" element={<MyOrdersPage />} />
              <Route path="orders/:orderId" element={<OrderTrackingPage />} />
              <Route path="garment-checklist" element={<GarmentChecklistPage />} />
              <Route path="addresses" element={<SavedAddressesPage />} />
              <Route path="subscriptions" element={<SubscriptionPlansPage />} />
              <Route path="invoices" element={<PaymentInvoicesPage />} />
              <Route path="complaints" element={<ComplaintsSupportPage />} />
              <Route path="profile" element={<ProfileSettingsPage />} />
            </Route>
          </Route>

          {/* Laundry Staff Portal (Protected) */}
          <Route element={<ProtectedRoute allowedRoles={['staff']} redirectUnauthTo="/login?role=provider" />}>
            <Route path="/staff" element={<DashboardLayout role="staff" />}>
              <Route index element={<StaffDashboard />} />
              <Route path="pickups" element={<AssignedPickupsPage />} />
              <Route path="deliveries" element={<AssignedDeliveriesPage />} />
              <Route path="processing" element={<OrderProcessingPage />} />
              <Route path="inspection" element={<GarmentInspectionPage />} />
              <Route path="history" element={<TaskHistoryPage />} />
            </Route>
          </Route>

          {/* Apartment Management Portal (Protected) */}
          <Route element={<ProtectedRoute allowedRoles={['management']} redirectUnauthTo="/login" />}>
            <Route path="/management" element={<DashboardLayout role="management" />}>
              <Route index element={<ManagementDashboard />} />
              <Route path="flats" element={<BuildingsFlatsPage />} />
              <Route path="orders" element={<CommunityOrdersPage />} />
              <Route path="scheduler" element={<GroupedSchedulerPage />} />
              <Route path="announcements" element={<ServiceAnnouncementsPage />} />
              <Route path="complaints" element={<ComplaintsOverviewPage />} />
              <Route path="reports" element={<UsageReportsPage />} />
            </Route>
          </Route>

          {/* Operations Admin Portal (Protected — Authorized Admin Only) */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} redirectUnauthTo="/admin/login" />}>
            <Route path="/admin" element={<DashboardLayout role="admin" />}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserManagementPage />} />
              <Route path="services" element={<ServicePricingPage />} />
              <Route path="staff" element={<StaffManagementPage />} />
              <Route path="orders" element={<MasterOrdersPage />} />
              <Route path="complaints" element={<AdminComplaintsPage />} />
              <Route path="settings" element={<SystemSettingsPage />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Global Toast Notification */}
        <NotificationToast />
      </BrowserRouter>
    </AppProvider>
  );
}
