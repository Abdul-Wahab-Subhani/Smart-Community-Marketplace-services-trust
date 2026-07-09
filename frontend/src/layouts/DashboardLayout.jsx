import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, Briefcase, CalendarClock,
  Heart, Bell, Menu, X,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';

const links = [
  { to: '/dashboard',               label: 'Overview',        icon: LayoutDashboard, end: true },
  { to: '/dashboard/products',      label: 'My Products',     icon: Package },
  { to: '/dashboard/services',      label: 'My Services',     icon: Briefcase },
  { to: '/dashboard/bookings',      label: 'Bookings',        icon: CalendarClock },
  { to: '/dashboard/favorites',     label: 'Favorites',       icon: Heart },
  { to: '/dashboard/notifications', label: 'Notifications',   icon: Bell },
];

const SidebarContent = () => (
  <>
    <p className="px-3 pt-2 pb-3 text-[11px] font-semibold uppercase tracking-widest text-text-primary/30 dark:text-background-light/30 select-none">
      My Account
    </p>
    {links.map(({ to, label, icon: Icon, end }) => (
      <NavLink
        key={to}
        to={to}
        end={end}
        className={({ isActive }) =>
          /* font-medium on ALL states — prevents layout shift when the
             active indicator changes (only bg/colour swap, not font-weight) */
          `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
           transition-colors duration-150 select-none ${
            isActive
              ? 'bg-primary-500 text-white'
              : 'text-text-primary/60 dark:text-background-light/60 hover:bg-primary-50 dark:hover:bg-primary-900/60 hover:text-text-primary dark:hover:text-background-light'
          }`
        }
      >
        <Icon className="w-[18px] h-[18px] shrink-0" />
        <span>{label}</span>
      </NavLink>
    ))}
  </>
);

const DashboardLayout = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    /*
      "App shell" pattern: the root fills exactly the viewport height and
      holds its overflow. The navbar, sidebar, and main content each
      scroll (or not) completely independently — the sidebar can never
      "get stuck in the middle" because it is in its own scroll context.
    */
    <div className="h-screen flex flex-col overflow-hidden bg-background-light dark:bg-background-dark">

      {/* ── Navbar (shrink-0 so it never compresses) ─────────────── */}
      <div className="shrink-0">
        <Navbar />
      </div>

      {/* ── Below navbar: sidebar + main fill the remaining height ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Desktop sidebar — full height, scrolls its own content */}
        <aside className="
          hidden md:flex flex-col shrink-0
          w-56 h-full overflow-y-auto
          border-r border-neutral-200 dark:border-neutral-800
          bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm
          px-3 py-4 gap-0.5
        ">
          <SidebarContent />
        </aside>

        {/* Main content — fills remaining width, scrolls independently */}
        <main className="flex-1 h-full overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 lg:px-10 py-8">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile bottom sheet sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden" onClick={() => setMobileSidebarOpen(false)}>
          <div className="absolute inset-0 bg-ink/40" />
          <nav
            className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-pine-900 px-3 py-5 flex flex-col gap-0.5 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="self-end p-1.5 rounded-lg hover:bg-pine-50 dark:hover:bg-pine-800 mb-3"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </nav>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
