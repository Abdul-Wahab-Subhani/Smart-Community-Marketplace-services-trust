import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AuthLayout = () => (
  <div className="min-h-screen grid md:grid-cols-2 bg-background-light dark:bg-background-dark">
    <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-pine-700 to-pine-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <Link to="/" className="relative flex items-center gap-2 font-display font-bold text-lg z-10">
        <span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-sm">L</span>
        Localio
      </Link>
      <div className="relative z-10 space-y-3">
        <h2 className="text-3xl font-display font-bold leading-tight">Your neighborhood,<br />now online.</h2>
        <p className="text-primary-100/80 max-w-sm">
          Find trusted local services, list what you no longer need, and manage bookings — all in one place.
        </p>
      </div>
      <p className="relative z-10 text-xs text-primary-100/50">Teyzix Core Internship — FSWD-3</p>
    </div>
    <div className="flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  </div>
);

export default AuthLayout;
