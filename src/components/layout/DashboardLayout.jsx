import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ThemeToggle from '../common/ThemeToggle';
import { 
  Sparkles, 
  Home, 
  CalendarPlus, 
  Package, 
  CheckSquare, 
  MapPin, 
  CreditCard, 
  Receipt, 
  HelpCircle, 
  Settings, 
  Truck, 
  Search, 
  ClipboardCheck, 
  History, 
  Building2, 
  Users, 
  BellRing, 
  BarChart3, 
  Layers, 
  ShieldCheck, 
  Menu, 
  X, 
  LogOut, 
  ChevronRight,
  ArrowUpRight,
  UserCheck,
  Tag
} from 'lucide-react';

export default function DashboardLayout({ role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentRole, currentUser, isAdminAuthorized, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Authentication & Role-Protection Guard (defense-in-depth alongside ProtectedRoute):
  if (!currentUser || currentRole === 'guest' || currentUser.role !== currentRole) {
    if (role === 'admin') {
      return <Navigate to="/admin/login" replace />;
    }
    return <Navigate to={`/login?role=${role === 'staff' ? 'provider' : 'customer'}`} replace />;
  }

  // Strict Cross-Role Isolation across all 4 portals
  if (role === 'admin' && !isAdminAuthorized) {
    const safeHome = currentRole === 'customer' ? '/customer' : currentRole === 'staff' ? '/staff' : currentRole === 'management' ? '/management' : '/';
    return <Navigate to={safeHome} replace />;
  }

  if (currentRole !== role) {
    const safeHome =
      currentRole === 'admin'
        ? '/admin'
        : currentRole === 'staff'
        ? '/staff'
        : currentRole === 'management'
        ? '/management'
        : '/customer';
    return <Navigate to={safeHome} replace />;
  }

  // Navigation configs per role
  const navConfigs = {
    customer: [
      { label: 'Overview', path: '/customer', icon: Home, end: true },
      { label: 'Book Laundry', path: '/customer/book', icon: CalendarPlus, badge: 'New' },
      { label: 'My Orders', path: '/customer/orders', icon: Package },
      { label: 'Garment Checklist', path: '/customer/garment-checklist', icon: CheckSquare },
      { label: 'Saved Addresses', path: '/customer/addresses', icon: MapPin },
      { label: 'Community Plans', path: '/customer/subscriptions', icon: CreditCard },
      { label: 'Invoices & Receipts', path: '/customer/invoices', icon: Receipt },
      { label: 'Support & Tickets', path: '/customer/complaints', icon: HelpCircle },
      { label: 'Profile & Settings', path: '/customer/profile', icon: Settings },
    ],
    staff: [
      { label: 'Staff Dashboard', path: '/staff', icon: Home, end: true },
      { label: 'Assigned Pickups', path: '/staff/pickups', icon: Truck, badge: 'Active' },
      { label: 'Order Processing', path: '/staff/processing', icon: Layers },
      { label: 'Garment Inspection Desk', path: '/staff/inspection', icon: ClipboardCheck },
      { label: 'Assigned Deliveries', path: '/staff/deliveries', icon: Package },
      { label: 'Task History', path: '/staff/history', icon: History },
    ],
    management: [
      { label: 'Community Dashboard', path: '/management', icon: Home, end: true },
      { label: 'Buildings & Flats', path: '/management/flats', icon: Building2 },
      { label: 'Community Orders', path: '/management/orders', icon: Package },
      { label: 'Grouped Scheduler', path: '/management/scheduler', icon: CalendarPlus, badge: 'Batch' },
      { label: 'Announcements', path: '/management/announcements', icon: BellRing },
      { label: 'Complaints Monitor', path: '/management/complaints', icon: HelpCircle },
      { label: 'Usage Reports', path: '/management/reports', icon: BarChart3 },
    ],
    admin: [
      { label: 'Admin Command', path: '/admin', icon: Home, end: true },
      { label: 'Master Orders', path: '/admin/orders', icon: Package },
      { label: 'Users & Residents', path: '/admin/users', icon: Users },
      { label: 'Services & Pricing', path: '/admin/services', icon: Tag },
      { label: 'Staff & Fleets', path: '/admin/staff', icon: Truck },
      { label: 'Complaints & Escalate', path: '/admin/complaints', icon: HelpCircle },
      { label: 'System Settings', path: '/admin/settings', icon: Settings },
    ]
  };

  const navItems = navConfigs[role] || navConfigs.customer;

  const roleTitleMap = {
    customer: 'Customer Portal',
    staff: 'Field & Facility Staff Console',
    management: 'Apartment Management Portal',
    admin: 'Freshfold Operations Admin'
  };

  const roleColorMap = {
    customer: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    staff: 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    management: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    admin: 'bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800'
  };

  return (
    <div className="min-h-screen bg-[#FAFCFB] dark:bg-[#070D13] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen z-40 w-64 bg-[#172B3A] text-white flex flex-col justify-between transition-transform duration-200 ease-in-out shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand header */}
          <div className="h-20 px-6 flex items-center justify-between border-b border-slate-700/80">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#42B895] flex items-center justify-center text-[#172B3A] font-bold shadow-sm">
                <Sparkles className="w-5 h-5 text-[#172B3A]" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white">Freshfold</span>
                <span className="block text-[10px] tracking-wider text-slate-400 font-semibold uppercase">
                  {role.toUpperCase()} CONSOLE
                </span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current User Snapshot in Sidebar */}
          {currentUser && (
            <div className="mx-4 my-4 p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover border border-[#42B895]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate">{currentUser.name}</p>
                <p className="text-xs text-slate-400 truncate">
                  {currentUser.flatNumber ? `Flat ${currentUser.flatNumber}, ${currentUser.buildingName}` : currentUser.title || currentUser.role}
                </p>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="px-3 py-2 space-y-1 overflow-y-auto max-h-[calc(100vh-270px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#42B895] text-[#172B3A] font-bold shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`
                  }
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white/20 text-[#172B3A]">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-700/80 space-y-2">
          <Link
            to="/"
            className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <span>Back to Public Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex items-center gap-2 w-full px-3 py-2 text-xs font-semibold text-red-300 hover:text-red-200 hover:bg-red-950/40 rounded-lg transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#FAFCFB] dark:bg-[#070D13] text-[#263238] dark:text-[#E2E8F0] transition-colors duration-300">
        
        {/* Dashboard Top Header */}
        <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-20 shadow-2xs transition-colors duration-300">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open sidebar"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-[#172B3A] dark:text-white transition-colors">{roleTitleMap[role]}</h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                {role === 'customer' && 'Apartment Resident Self-Care & Garment Passport'}
                {role === 'staff' && 'Collection route updates & facility processing'}
                {role === 'management' && 'Green Glen Palms Resident Batch Logistics'}
                {role === 'admin' && 'System-wide control & service configuration'}
              </p>
            </div>
          </div>

          {/* Quick Header CTA */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle (Dark & Light Mode) */}
            <ThemeToggle />

            <span className={`text-xs px-3 py-1 rounded-full border font-semibold hidden md:inline-flex items-center gap-1.5 ${roleColorMap[role]}`}>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              Role: {role.toUpperCase()}
            </span>

            {role === 'customer' && (
              <Link
                to="/customer/book"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#172B3A] hover:bg-[#223c50] dark:bg-[#42B895] dark:text-[#0B131B] dark:hover:bg-[#38a081] shadow-sm transition"
              >
                <CalendarPlus className="w-3.5 h-3.5 text-[#42B895] dark:text-[#0B131B]" />
                <span>Book Pickup</span>
              </Link>
            )}

            {role === 'staff' && (
              <Link
                to="/staff/inspection"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Verify Intake</span>
              </Link>
            )}

            {role === 'management' && (
              <Link
                to="/management/scheduler"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 shadow-sm transition"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Grouped Schedule</span>
              </Link>
            )}
          </div>
        </header>

        {/* Nested Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

