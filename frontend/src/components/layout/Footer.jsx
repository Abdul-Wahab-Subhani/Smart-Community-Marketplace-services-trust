import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-pine-200/70 dark:border-pine-800/70 bg-white/70 dark:bg-pine-900/70 backdrop-blur-sm">
    <div className="container-app py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-pine-700 dark:text-pine-200 mb-3">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-pine-500 to-pine-700 flex items-center justify-center text-white text-sm font-bold shadow-glow">
              L
            </span>
            Localio
          </Link>
          <p className="text-xs text-ink/50 dark:text-paper/50 leading-relaxed max-w-[200px]">
            Your neighbourhood marketplace for trusted services and local goods.
          </p>
          <div className="flex gap-3 mt-4">
            {[
              { icon: Twitter, href: '#', label: 'Twitter' },
              { icon: Github, href: '#', label: 'GitHub' },
              { icon: Linkedin, href: '#', label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 rounded-lg border border-pine-200 dark:border-pine-700 flex items-center justify-center text-ink/50 dark:text-paper/50 hover:text-pine-600 dark:hover:text-pine-300 hover:border-pine-400 transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Marketplace */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-ink/40 dark:text-paper/40 mb-3">Marketplace</p>
          <ul className="space-y-2">
            {[
              { to: '/products', label: 'Browse Products' },
              { to: '/services', label: 'Find Services' },
              { to: '/dashboard/listings/new', label: 'List an Item' },
              { to: '/register', label: 'Join Free' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-sm text-ink/60 dark:text-paper/60 hover:text-pine-600 dark:hover:text-pine-300 transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-ink/40 dark:text-paper/40 mb-3">Company</p>
          <ul className="space-y-2">
            {[
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Contact' },
              { to: '/services', label: 'How It Works' },
              { to: '/login', label: 'Sign In' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-sm text-ink/60 dark:text-paper/60 hover:text-pine-600 dark:hover:text-pine-300 transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-ink/40 dark:text-paper/40 mb-3">Get in Touch</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-ink/60 dark:text-paper/60">
              <Mail className="w-4 h-4 mt-0.5 shrink-0 text-pine-400" />
              <span>hello@localio.app</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-ink/60 dark:text-paper/60">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-pine-400" />
              <span>Serving communities worldwide</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 pt-6 border-t border-pine-100 dark:border-pine-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-ink/40 dark:text-paper/40">
          © {new Date().getFullYear()} Localio. All rights reserved.
        </p>
        <div className="flex gap-5 text-xs text-ink/40 dark:text-paper/40">
          <Link to="/#" className="hover:text-pine-600 transition-colors">Privacy Policy</Link>
          <Link to="/#" className="hover:text-pine-600 transition-colors">Terms of Service</Link>
          <Link to="/#" className="hover:text-pine-600 transition-colors">Cookie Policy</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
