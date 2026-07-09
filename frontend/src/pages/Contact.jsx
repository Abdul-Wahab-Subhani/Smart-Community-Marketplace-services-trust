import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, Send, MessageSquare, HelpCircle, Building2, CheckCircle2 } from 'lucide-react';
import Input from '../components/common/Input';
import Textarea from '../components/common/Textarea';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    detail: 'hello@localio.app',
    sub: 'We reply within 24 hours',
    gradient: 'from-pine-500 to-pine-700',
  },
  {
    icon: Phone,
    title: 'Call Us',
    detail: '+1 (800) 123-4567',
    sub: 'Mon–Fri, 9 AM – 6 PM EST',
    gradient: 'from-amber-400 to-amber-600',
  },
  {
    icon: MapPin,
    title: 'Our Office',
    detail: '340 Pine Street, Suite 12',
    sub: 'San Francisco, CA 94104',
    gradient: 'from-clay-400 to-clay-600',
  },
  {
    icon: Clock,
    title: 'Support Hours',
    detail: '24 / 7 Chat Support',
    sub: 'Always here for you',
    gradient: 'from-cyan-400 to-blue-600',
  },
];

const topics = [
  { value: 'general', label: 'General Enquiry' },
  { value: 'listing', label: 'Listing / Moderation Issue' },
  { value: 'account', label: 'Account & Billing' },
  { value: 'partnership', label: 'Partnership / Business' },
  { value: 'bug', label: 'Report a Bug' },
  { value: 'other', label: 'Other' },
];

const faqs = [
  {
    q: 'How does listing approval work?',
    a: 'Every new listing is reviewed by our moderation team within 24 hours. We check for quality, accuracy, and compliance with our community guidelines before making it live.',
  },
  {
    q: 'Is Localio free to use?',
    a: 'Creating an account and browsing listings is always free. We charge a small success fee only on completed bookings — no upfront costs for sellers.',
  },
  {
    q: 'How are reviews verified?',
    a: 'Only buyers or clients who have completed a booking can leave a review for that specific listing or provider. This keeps feedback authentic and trustworthy.',
  },
  {
    q: 'How do I report suspicious activity?',
    a: 'Use the "Report" button on any listing, review, or profile. Our trust & safety team investigates every report within 48 hours.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45 },
};

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Your name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.topic) errs.topic = 'Please choose a topic';
    if (!form.message.trim() || form.message.trim().length < 20) errs.message = 'Message must be at least 20 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulate a short network delay — no real backend endpoint for contact form
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    setLoading(false);
  };

  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-pine-700 via-pine-800 to-pine-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="container-app py-20 relative z-10 text-center">
          <motion.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white/90 text-xs font-semibold mb-5 backdrop-blur">
              <MessageSquare className="w-3.5 h-3.5" /> Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl font-display font-bold">How can we help?</h1>
            <p className="mt-4 text-pine-100/80 max-w-xl mx-auto">
              Our team is here for you — whether you have a quick question or need hands-on support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Cards ───────────────────────────────────── */}
      <section className="container-app py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactInfo.map((item, i) => (
            <motion.div key={item.title} {...fadeUp} transition={{ delay: i * 0.07 }}>
              <Card className="p-5" hover>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white mb-3 shadow-sm`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="text-sm text-ink/75 dark:text-paper/75 mt-1">{item.detail}</p>
                <p className="text-xs text-ink/45 dark:text-paper/45 mt-0.5">{item.sub}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Form + FAQ ──────────────────────────────────────── */}
      <section className="container-app pb-20">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">

          {/* Contact Form */}
          <motion.div {...fadeUp}>
            <Card className="p-8" hover={false}>
              {sent ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-14 h-14 text-pine-500 mx-auto mb-4" />
                  <h3 className="text-xl font-display font-bold">Message sent!</h3>
                  <p className="text-ink/60 dark:text-paper/60 mt-2 text-sm max-w-xs mx-auto">
                    Thanks for reaching out. We&apos;ll be in touch within 24 hours.
                  </p>
                  <Button className="mt-6" onClick={() => { setSent(false); setForm({ name: '', email: '', topic: '', message: '' }); }}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-display font-bold mb-6">Send us a message</h2>
                  <form onSubmit={submit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="Full name"
                        value={form.name}
                        error={errors.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Doe"
                      />
                      <Input
                        label="Email address"
                        type="email"
                        value={form.email}
                        error={errors.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                      />
                    </div>
                    <Select
                      label="Topic"
                      value={form.topic}
                      error={errors.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      options={topics}
                      placeholder="Select a topic…"
                    />
                    <Textarea
                      label="Your message"
                      rows={5}
                      value={form.message}
                      error={errors.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us what we can help you with — the more detail, the better…"
                    />
                    <Button type="submit" loading={loading} icon={Send} className="w-full">
                      Send Message
                    </Button>
                  </form>
                </>
              )}
            </Card>
          </motion.div>

          {/* FAQ */}
          <motion.div {...fadeUp} transition={{ delay: 0.12 }}>
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="w-5 h-5 text-pine-500" />
              <h2 className="text-xl font-display font-bold">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <Card key={faq.q} className="p-5" hover={false}>
                  <p className="font-semibold text-sm">{faq.q}</p>
                  <p className="text-sm text-ink/60 dark:text-paper/60 mt-2 leading-relaxed">{faq.a}</p>
                </Card>
              ))}
            </div>

            {/* Office card */}
            <Card className="mt-5 p-5 flex gap-4 items-start" hover={false}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pine-500 to-pine-700 flex items-center justify-center text-white shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Visit our headquarters</p>
                <p className="text-xs text-ink/55 dark:text-paper/55 mt-1">
                  340 Pine Street, Suite 12<br />
                  San Francisco, CA 94104, USA
                </p>
                <p className="text-xs text-ink/45 dark:text-paper/45 mt-1">Mon – Fri · 9:00 AM – 6:00 PM PST</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
