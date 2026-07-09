import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import * as authService from '../../services/authService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSent(true);
    } catch (err) {
      toast.error('Something went wrong, please try again');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <h1 className="text-2xl font-display font-bold">Check your email</h1>
        <p className="mt-2 text-sm text-ink/60 dark:text-paper/60">
          If an account exists for <strong>{email}</strong>, we&apos;ve sent a password reset link. It expires in 1 hour.
        </p>
        <p className="mt-3 text-xs text-ink/40 dark:text-paper/40">(In local development without SMTP configured, the link is logged to the backend console.)</p>
        <Link to="/login" className="mt-6 inline-block text-sm font-semibold text-pine-600 dark:text-pine-300 hover:underline">Back to login</Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl font-display font-bold">Forgot your password?</h1>
      <p className="mt-1 text-sm text-ink/60 dark:text-paper/60">Enter your email and we&apos;ll send you a reset link.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <Input label="Email" type="email" icon={Mail} value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
        <Button type="submit" className="w-full" loading={loading}>Send Reset Link</Button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link to="/login" className="font-semibold text-pine-600 dark:text-pine-300 hover:underline">Back to login</Link>
      </p>
    </motion.div>
  );
};

export default ForgotPassword;
