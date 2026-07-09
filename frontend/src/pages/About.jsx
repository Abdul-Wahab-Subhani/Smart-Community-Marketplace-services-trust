import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, Users, Star, Zap, Globe, Heart,
  ArrowRight, CheckCircle2,
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const stats = [
  { value: '12,000+', label: 'Registered Members' },
  { value: '4,800+', label: 'Active Listings' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '180+', label: 'Cities Served' },
];

const values = [
  {
    icon: ShieldCheck,
    title: 'Trust & Safety',
    desc: 'Every provider is verified. Reviews are authentic and listings are moderated before going live.',
    gradient: 'from-pine-500 to-pine-700',
  },
  {
    icon: Users,
    title: 'Community First',
    desc: "We exist to strengthen local communities — not replace them. Real people, real connections, real neighbourhoods.",
    gradient: 'from-amber-400 to-amber-600',
  },
  {
    icon: Star,
    title: 'Quality Over Quantity',
    desc: 'We curate every listing. Our approval process keeps the marketplace clean, credible, and competitive.',
    gradient: 'from-clay-400 to-clay-600',
  },
  {
    icon: Zap,
    title: 'Speed & Simplicity',
    desc: 'List in minutes, book in seconds. No friction, no hidden fees — just instant value for buyers and sellers.',
    gradient: 'from-cyan-400 to-blue-600',
  },
  {
    icon: Globe,
    title: 'Accessible to All',
    desc: 'Whether you are a freelancer, a small business, or a neighbour with something to sell — Localio is for you.',
    gradient: 'from-violet-400 to-purple-600',
  },
  {
    icon: Heart,
    title: 'Built with Care',
    desc: 'Every feature is designed with empathy. We listen to our community and ship improvements continuously.',
    gradient: 'from-rose-400 to-pink-600',
  },
];

const team = [
  { name: 'Alexandra Park', role: 'Co-founder & CEO', initials: 'AP', gradient: 'from-pine-400 to-pine-700' },
  { name: 'Marcus Webb', role: 'Co-founder & CTO', initials: 'MW', gradient: 'from-amber-400 to-amber-600' },
  { name: 'Priya Nair', role: 'Head of Design', initials: 'PN', gradient: 'from-clay-400 to-clay-600' },
  { name: 'Daniel Osei', role: 'Head of Community', initials: 'DO', gradient: 'from-cyan-400 to-blue-600' },
];

const fadeUp = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

const About = () => (
  <div>
    {/* ── Hero ─────────────────────────────────────────────── */}
    <section className="bg-gradient-to-br from-pine-700 via-pine-800 to-pine-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      <div className="container-app py-24 relative z-10 text-center">
        <motion.div {...fadeUp}>
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white/90 text-xs font-semibold mb-5 backdrop-blur">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold leading-tight max-w-3xl mx-auto">
            We believe every community deserves a trusted marketplace
          </h1>
          <p className="mt-5 text-pine-100/80 max-w-xl mx-auto">
            Localio was founded on a simple idea: neighbours should be able to find, hire, and trade with each other easily, safely, and fairly.
          </p>
          <Link to="/register" className="inline-block mt-8">
            <Button variant="secondary" size="lg" icon={ArrowRight}>Join the Community</Button>
          </Link>
        </motion.div>
      </div>
    </section>

    {/* ── Stats ────────────────────────────────────────────── */}
    <section className="border-b border-pine-100 dark:border-pine-800">
      <div className="container-app py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.08, duration: 0.4 }}>
              <p className="text-3xl font-display font-bold text-pine-700 dark:text-pine-300">{s.value}</p>
              <p className="text-sm text-ink/55 dark:text-paper/55 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Mission ──────────────────────────────────────────── */}
    <section className="container-app py-20">
      <div className="grid md:grid-cols-2 gap-14 items-center">
        <motion.div {...fadeUp}>
          <span className="text-xs font-semibold uppercase tracking-widest text-pine-500 dark:text-pine-400">Our Mission</span>
          <h2 className="mt-3 text-3xl font-display font-bold leading-snug">
            Empowering people to build better local economies
          </h2>
          <p className="mt-4 text-ink/65 dark:text-paper/65">
            Traditional job boards and classified platforms are broken. They are cluttered, untrustworthy, and built for scale — not community. Localio fills that gap by putting reputation, transparency, and genuine human connections at the centre of every interaction.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              'No subscription fees for sellers',
              'Every listing reviewed before it goes live',
              'End-to-end booking and payment transparency',
              'Dispute resolution and buyer protection',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink/70 dark:text-paper/70">
                <CheckCircle2 className="w-5 h-5 text-pine-500 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...fadeUp} transition={{ delay: 0.15 }}>
          <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-pine-100 to-amber-50 dark:from-pine-800/50 dark:to-pine-900/50 p-10 text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pine-500 to-pine-700 flex items-center justify-center mx-auto mb-5 shadow-glow">
              <Globe className="w-10 h-10 text-white" />
            </div>
            <p className="font-display font-bold text-xl">Global reach, local feel</p>
            <p className="text-sm text-ink/60 dark:text-paper/60 mt-2 max-w-xs mx-auto">
              Available in 180+ cities, Localio adapts to each community&apos;s unique needs while keeping the experience personal and trusted.
            </p>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ── Values ───────────────────────────────────────────── */}
    <section className="bg-pine-50/60 dark:bg-pine-800/20 py-20">
      <div className="container-app">
        <motion.div {...fadeUp} className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-pine-500 dark:text-pine-400">What We Stand For</span>
          <h2 className="mt-3 text-3xl font-display font-bold">Our Core Values</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div key={v.title} {...fadeUp} transition={{ delay: i * 0.07 }}>
              <Card className="p-6 h-full" hover>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${v.gradient} flex items-center justify-center text-white mb-4 shadow-sm`}>
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-ink/60 dark:text-paper/60 leading-relaxed">{v.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Team ─────────────────────────────────────────────── */}
    <section className="container-app py-20">
      <motion.div {...fadeUp} className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-pine-500 dark:text-pine-400">The People Behind Localio</span>
        <h2 className="mt-3 text-3xl font-display font-bold">Meet Our Team</h2>
        <p className="mt-3 text-ink/60 dark:text-paper/60 max-w-md mx-auto text-sm">
          A small, passionate team united by the belief that technology should bring communities closer together.
        </p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member, i) => (
          <motion.div key={member.name} {...fadeUp} transition={{ delay: i * 0.08 }}>
            <Card className="p-6 text-center" hover>
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-display font-bold text-xl mx-auto mb-4 shadow-soft`}>
                {member.initials}
              </div>
              <p className="font-semibold">{member.name}</p>
              <p className="text-xs text-ink/50 dark:text-paper/50 mt-1">{member.role}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>

    {/* ── CTA ──────────────────────────────────────────────── */}
    <section className="container-app pb-20">
      <div className="rounded-3xl bg-gradient-to-br from-pine-700 to-pine-900 text-white p-10 sm:p-14 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative z-10">
          <h2 className="text-3xl font-display font-bold">Ready to be part of your community?</h2>
          <p className="mt-3 text-pine-100/80 max-w-xl mx-auto">
            Sign up free and start discovering trusted services and products in your neighbourhood today.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <Link to="/register"><Button size="lg" variant="secondary">Create a Free Account</Button></Link>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 dark:border-white/30 dark:text-white dark:hover:bg-white/10">Contact Us</Button></Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
