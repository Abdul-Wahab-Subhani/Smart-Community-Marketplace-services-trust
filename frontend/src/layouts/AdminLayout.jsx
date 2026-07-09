import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Gauge, Users, ListChecks, Flag, X } from 'lucide-react';
import Navbar from '../components/layout/Navbar';

const links = [
  { to: '/admin',           label: 'Overview',  icon: Gauge,      end: true },
  { to: '/admin/users',     label: 'Users',     icon: Users },
  { to: '/admin/listings',  label: 'Listings',  icon: ListChecks },
  { to: '/admin/reports',   label: 'Reports',   icon: Flag },
];

const SidebarContent = () => (
  <>
    <p className="px-3 pt-2 pb-3 text-[11px] font-semibold uppercase tracking-widest text-text-primary/30 dark:text-background-light/30 select-none">
      Admin Panel
    </p>
    {links.map(({ to, label, icon: Icon, end }) => (
      <NavLink
        key={to}
        to={to}
        end={end}
        className={({ isActive }) =>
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

const AdminLayout = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background-light dark:bg-background-dark">

      <div className="shrink-0">
        <Navbar />
      </div>

      <div className="flex flex-1 overflow-hidden">

        {/* Desktop sidebar */}
        <aside className="
          hidden md:flex flex-col shrink-0
          w-56 h-full overflow-y-auto
          border-r border-neutral-200 dark:border-neutral-800
          bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm
          px-3 py-4 gap-0.5
        ">
          <SidebarContent />
        </aside>

        {/* Main content */}
        <main className="flex-1 h-full overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 lg:px-10 py-8">
            <Outlet />
          </div>
        </main>
      </div>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden" onClick={() => setMobileSidebarOpen(false)}>
          <div className="absolute inset-0 bg-ink/40" />
          <nav
            className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-background-dark px-3 py-5 flex flex-col gap-0.5 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setMobileSidebarOpen(false)} className="self-end p-1.5 rounded-lg hover:bg-primary-50 mb-3">
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </nav>
        </div>
      )}
    </div>
  );
};

export default AdminLayout;
