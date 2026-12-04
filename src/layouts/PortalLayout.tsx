import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  Menu,
  X,
  ArrowLeftRight,
  LogOut,
  User,
  Home,
  LayoutDashboard,
  Building2,
  Anchor,
  ClipboardList,
  ListOrdered,
  CalendarClock,
  MonitorPlay,
  Receipt,
  BarChart3,
  Ship,
  PackagePlus,
  Search,
  CalendarPlus,
  Clock,
  History,
} from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';

interface PortalLayoutProps {
  role: 'terminal' | 'vessel';
}

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
}

const TERMINAL_NAV: NavItem[] = [
  { label: 'Overview', to: '/terminal', icon: LayoutDashboard, end: true },
  { label: 'Terminal Management', to: '/terminal/management', icon: Building2 },
  { label: 'Berth Management', to: '/terminal/berths', icon: Anchor },
  { label: 'Booking Requests', to: '/terminal/bookings', icon: ClipboardList },
  { label: 'Vessel Queue', to: '/terminal/queue', icon: ListOrdered },
  { label: 'Intelligent Scheduling', to: '/terminal/scheduling', icon: CalendarClock },
  { label: 'Virtual Terminal Simulator', to: '/terminal/simulator', icon: MonitorPlay },
  { label: 'Waiting-Cost Ledger', to: '/terminal/cost-ledger', icon: Receipt },
  { label: 'Analytics', to: '/terminal/analytics', icon: BarChart3 },
];

const VESSEL_NAV: NavItem[] = [
  { label: 'Overview', to: '/vessel', icon: LayoutDashboard, end: true },
  { label: 'My Vessels', to: '/vessel/vessels', icon: Ship },
  { label: 'Cargo Registration', to: '/vessel/cargo', icon: PackagePlus },
  { label: 'Find Terminals', to: '/vessel/terminals', icon: Search },
  { label: 'Request Unloading Slot', to: '/vessel/request-slot', icon: CalendarPlus },
  { label: 'My Bookings', to: '/vessel/bookings', icon: ClipboardList },
  { label: 'Waiting-Time Estimates', to: '/vessel/waiting-estimates', icon: Clock },
  { label: 'Operation History', to: '/vessel/history', icon: History },
];

const MOCK_NOTIFICATIONS = {
  terminal: [
    {
      id: 'n1',
      title: 'New Slot Request: MV Jamuna Trader',
      detail: '240 TEU · Requested 14:00 BST today',
      time: '4m ago',
    },
    {
      id: 'n2',
      title: 'Adaptive Rescheduling Alert',
      detail: 'Fictional crane delay on Jetty B-01 (+1.5h)',
      time: '12m ago',
    },
    {
      id: 'n3',
      title: 'Berth B-02 Cleared',
      detail: 'Ready for MV Padma Express arrival',
      time: '28m ago',
    },
  ],
  vessel: [
    {
      id: 'v1',
      title: 'Slot Confirmed: MV Padma Express',
      detail: 'Chattogram Riverine Jetty A · Jetty B-02 at 08:30 BST',
      time: '8m ago',
    },
    {
      id: 'v2',
      title: 'Illustrative Wait Updated',
      detail: 'MV Surma Carrier estimated wait: 3.2 hrs',
      time: '20m ago',
    },
  ],
};

export const PortalLayout: React.FC<PortalLayoutProps> = ({ role }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = role === 'terminal' ? TERMINAL_NAV : VESSEL_NAV;
  const roleLabel = role === 'terminal' ? 'Terminal Operator Portal' : 'Vessel Operator Portal';
  const personaName =
    role === 'terminal' ? 'Tariqul Hasan (Demo Terminal Ops)' : 'Capt. Rafiq Ahmed (Delta Maritime)';
  const notifications = MOCK_NOTIFICATIONS[role];

  const handleSwitchRole = () => {
    setSidebarOpen(false);
    navigate(role === 'terminal' ? '/vessel' : '/terminal');
  };

  return (
    <div className="min-h-screen bg-light-surface-container-low text-light-on-surface flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-deep-ocean-navy/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-deep-ocean-navy text-industrial-white border-r border-dark-outline-variant flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 border-b border-dark-outline-variant flex items-center justify-between">
          <Link to="/" className="focus:outline-none">
            <BrandLogo size="sm" showTagline />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded text-slate-grey hover:text-turquoise-accent"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Context Badge */}
        <div className="px-4 py-3 border-b border-dark-outline-variant/70 bg-dark-surface-container-low">
          <span className="font-label text-[11px] uppercase tracking-wider text-slate-grey block">
            Active Workspace
          </span>
          <span className="font-headline text-label-lg text-turquoise-accent">
            {roleLabel}
          </span>
        </div>

        {/* Navigation Links */}
        <nav aria-label={`${roleLabel} Navigation`} className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-md font-label text-label-lg transition-colors ${
                    isActive
                      ? 'bg-maritime-blue text-turquoise-accent border border-ocean-teal/50'
                      : 'text-slate-grey hover:bg-dark-surface-container-low hover:text-industrial-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Role Switcher Footer in Sidebar */}
        <div className="p-3 border-t border-dark-outline-variant space-y-2 bg-dark-surface-container-lowest">
          <button
            type="button"
            onClick={handleSwitchRole}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-md border border-ocean-teal/50 bg-dark-surface-container-low text-turquoise-accent hover:bg-maritime-blue transition-colors font-label text-label-sm"
          >
            <span className="flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4" />
              <span>Switch to {role === 'terminal' ? 'Vessel Portal' : 'Terminal Portal'}</span>
            </span>
          </button>
          <Link
            to="/"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-slate-grey hover:text-industrial-white hover:bg-dark-surface-container-low font-label text-label-sm transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Public Landing</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="lg:hidden p-2 rounded border border-light-outline-variant text-light-on-surface hover:border-ocean-teal"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-sm bg-deep-ocean-navy text-turquoise-accent font-label text-label-sm">
                DEMO MODE
              </span>
              <span className="text-body-sm text-light-on-surface-variant truncate">
                Preliminary UI Prototype · Illustrative Mock Data
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Role Switcher Pill */}
            <button
              type="button"
              onClick={handleSwitchRole}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low hover:border-ocean-teal text-light-on-surface font-label text-label-sm transition-colors"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-light-primary" />
              <span>Switch Role</span>
            </button>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setProfileOpen(false);
                }}
                aria-label="View notifications"
                className="relative p-2 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal text-light-on-surface transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-turquoise-accent" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-2.5 bg-deep-ocean-navy text-industrial-white flex items-center justify-between">
                    <span className="font-label text-label-sm uppercase">Mock Notifications</span>
                    <span className="text-[11px] text-turquoise-accent">Illustrative</span>
                  </div>
                  <div className="divide-y divide-light-outline-variant">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-3 hover:bg-light-surface-container-low">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-body-sm text-light-on-surface">
                            {n.title}
                          </span>
                          <span className="text-[11px] text-light-outline shrink-0">{n.time}</span>
                        </div>
                        <p className="text-body-sm text-light-on-surface-variant mt-0.5">
                          {n.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-maritime-blue text-turquoise-accent flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <span className="hidden sm:inline text-body-sm font-medium text-light-on-surface max-w-[180px] truncate">
                  {personaName}
                </span>
                <ChevronDown className="w-4 h-4 text-light-outline" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-light-outline-variant bg-light-surface-container-low">
                    <p className="text-body-sm font-semibold text-light-on-surface truncate">
                      {personaName}
                    </p>
                    <p className="text-[11px] text-light-outline">{roleLabel} (Demo)</p>
                  </div>
                  <div className="p-1.5 space-y-1">
                    <Link
                      to="/roles"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded text-body-sm text-light-on-surface hover:bg-light-surface-container-low"
                    >
                      <ArrowLeftRight className="w-4 h-4 text-light-primary" />
                      <span>Role Selection Page</span>
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded text-body-sm text-light-on-surface hover:bg-light-surface-container-low"
                    >
                      <LogOut className="w-4 h-4 text-light-outline" />
                      <span>Exit Demo Workspace</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
