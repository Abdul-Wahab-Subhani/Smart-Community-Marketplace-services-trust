import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, PlusCircle, LayoutDashboard, LogOut, User, ShieldCheck, MessageCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';
import Avatar from '../common/Avatar';
import NotificationBell from './NotificationBell';
import Button from '../common/Button';

const navLinks = [
  { to: '/products', label: 'Marketplace' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    /* Bottom border acts as the visual "end of header" separator */
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-pine-900/80 backdrop-blur-xl border-b border-pine-200/70 dark:border-pine-800/70 shadow-sm">
      <nav className="container-app flex items-center justify-between h-16">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg text-pine-700 dark:text-pine-200 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-pine-500 to-pine-700 flex items-center justify-center text-white text-sm font-bold shadow-glow">
            L
          </span>
          Localio
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-pine-700 dark:text-pine-200 bg-pine-50 dark:bg-pine-800/50'
                    : 'text-ink/70 dark:text-paper/70 hover:text-pine-700 dark:hover:text-pine-200 hover:bg-pine-50/60 dark:hover:bg-pine-800/40'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop right-side actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <>
              <Link
                to="/messages"
                className="p-2 rounded-lg hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors"
                aria-label="Messages"
              >
                <MessageCircle className="w-5 h-5 text-ink/70 dark:text-paper/70" />
              </Link>
              <NotificationBell />
              <Button size="sm" icon={PlusCircle} onClick={() => navigate('/dashboard/listings/new')}>
                Create Listing
              </Button>
              {/* Avatar dropdown */}
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((o) => !o)}
                  className="flex items-center gap-1.5 rounded-xl pl-1 pr-2 py-1 hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors"
                >
                  <Avatar src={user.avatar} name={user.name} size="sm" />
                  <ChevronDown className="w-3.5 h-3.5 text-ink/50 dark:text-paper/50" />
                </button>
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-58 rounded-2xl border border-pine-100 dark:border-pine-800 bg-white dark:bg-pine-900 shadow-2xl overflow-hidden z-50"
                      style={{ minWidth: '220px' }}
                    >
                      <div className="px-4 py-3 border-b border-pine-100 dark:border-pine-800 bg-pine-50/50 dark:bg-pine-800/30">
                        <p className="text-sm font-semibold truncate">{user.name}</p>
                        <p className="text-xs text-ink/50 dark:text-paper/50 truncate">{user.email}</p>
                      </div>
                      <Link
                        onClick={() => setMenuOpen(false)}
                        to="/dashboard"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-pine-50 dark:hover:bg-pine-800/50 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-pine-500" /> Dashboard
                      </Link>
                      <Link
                        onClick={() => setMenuOpen(false)}
                        to={`/profile/${user._id}`}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-pine-50 dark:hover:bg-pine-800/50 transition-colors"
                      >
                        <User className="w-4 h-4 text-pine-500" /> My Profile
                      </Link>
                      {isAdmin && (
                        <Link
                          onClick={() => setMenuOpen(false)}
                          to="/admin"
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-pine-50 dark:hover:bg-pine-800/50 transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-pine-500" /> Admin Panel
                        </Link>
                      )}
                      <div className="border-t border-pine-100 dark:border-pine-800 mt-1">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-clay-500 hover:bg-clay-50 dark:hover:bg-clay-900/20 transition-colors"
                        >
                          <LogOut className="w-4 h-4" /> Log out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3.5 py-2 text-sm font-medium text-ink/70 dark:text-paper/70 hover:text-pine-700 dark:hover:text-pine-200 transition-colors"
              >
                Log in
              </Link>
              <Button size="sm" onClick={() => navigate('/register')}>Get Started</Button>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-pine-100 dark:border-pine-800 overflow-hidden bg-white dark:bg-pine-900"
          >
            <div className="container-app py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center justify-between py-2.5 px-3 border-t border-pine-100 dark:border-pine-800 mt-1">
                <span className="text-sm font-medium">Dark mode</span>
                <ThemeToggle />
              </div>
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors">Dashboard</Link>
                  <Link to="/messages" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors">Messages</Link>
                  <Link to={`/profile/${user._id}`} onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors">My Profile</Link>
                  {isAdmin && <Link to="/admin" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors">Admin Panel</Link>}
                  <button onClick={handleLogout} className="text-left py-2.5 px-3 rounded-lg text-sm font-medium text-clay-500 hover:bg-clay-50 dark:hover:bg-clay-900/20 transition-colors">Log out</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-pine-50 dark:hover:bg-pine-800">Log in</Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg text-sm font-medium text-pine-600 dark:text-pine-300">Get Started →</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
