import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, MessageCircle, Search, Briefcase } from 'lucide-react';
import Hero3D from '../components/Hero3D';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const steps = [
  { title: 'Discover', desc: 'Search local products and services by category, price, and location.', icon: Search },
  { title: 'Connect', desc: 'Message providers directly and book the date and time that works for you.', icon: MessageCircle },
  { title: 'Transact with trust', desc: 'Track bookings, leave reviews, and build reputation in your community.', icon: ShieldCheck },
];

const categories = [
  'Graphic Designing', 'Web Development', 'Photography', 'Home Services',
  'Tutoring', 'Content Writing', 'Digital Marketing', 'Video Editing',
];

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section className="container-app pt-14 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-semibold mb-4">
            Local. Trusted. Connected.
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold leading-[1.1]">
            Your neighborhood&apos;s <span className="text-pine-600 dark:text-pine-300">marketplace</span> for services & goods
          </h1>
          <p className="mt-5 text-base text-ink/60 dark:text-paper/60 max-w-lg">
            Hire trusted local freelancers, book services, and buy or sell within your community — all backed by real reviews and secure bookings.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/services"><Button size="lg" icon={ArrowRight}>Explore Services</Button></Link>
            <Link to="/products"><Button size="lg" variant="outline">Browse Marketplace</Button></Link>
          </div>
          <div className="mt-10 flex gap-8">
            <div>
              <p className="text-2xl font-display font-bold">2,400+</p>
              <p className="text-xs text-ink/50 dark:text-paper/50">Active listings</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold">4.8<span className="text-amber-500">★</span></p>
              <p className="text-xs text-ink/50 dark:text-paper/50">Avg. provider rating</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold">180+</p>
              <p className="text-xs text-ink/50 dark:text-paper/50">Cities served</p>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <Hero3D />
        </motion.div>
      </section>

      {/* How it works */}
      <section className="container-app py-16">
        <h2 className="text-2xl font-display font-bold text-center">How Localio works</h2>
        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <Card key={step.title} className="p-6" hover>
              <div className="w-11 h-11 rounded-xl bg-pine-100 dark:bg-pine-800/50 flex items-center justify-center text-pine-600 dark:text-pine-300 mb-4">
                <step.icon className="w-5 h-5" />
              </div>
              <p className="text-xs font-mono text-amber-500 mb-1">0{idx + 1}</p>
              <h3 className="font-display font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm text-ink/60 dark:text-paper/60">{step.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-app py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-display font-bold">Popular service categories</h2>
          <Link to="/services" className="text-sm font-semibold text-pine-600 dark:text-pine-300 hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link key={cat} to={`/services?category=${encodeURIComponent(cat)}`}>
              <Card className="p-5 text-center" hover>
                <Briefcase className="w-6 h-6 mx-auto text-pine-500 mb-2" />
                <p className="text-sm font-medium">{cat}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-app pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-pine-700 to-pine-900 text-white p-10 sm:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative z-10">
            <h2 className="text-3xl font-display font-bold">Have a skill? Something to sell?</h2>
            <p className="mt-3 text-pine-100/80 max-w-xl mx-auto">List your service or product in minutes and start reaching neighbors in your community today.</p>
            <Link to="/register"><Button size="lg" variant="secondary" className="mt-7">Get Started Free</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
