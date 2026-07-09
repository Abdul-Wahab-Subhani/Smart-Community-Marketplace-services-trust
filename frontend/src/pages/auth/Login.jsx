import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!form.password) errs.password = 'Password is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back!');
      navigate(location.state?.from?.pathname || '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl font-display font-bold">Welcome back</h1>
      <p className="mt-1 text-sm text-ink/60 dark:text-paper/60">Log in to manage your listings and bookings.</p>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <Input label="Email" type="email" icon={Mail} value={form.email} error={errors.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        <Input label="Password" type="password" icon={Lock} value={form.password} error={errors.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs font-medium text-pine-600 dark:text-pine-300 hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" className="w-full" loading={loading}>Log In</Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink/60 dark:text-paper/60">
        Don&apos;t have an account? <Link to="/register" className="font-semibold text-pine-600 dark:text-pine-300 hover:underline">Sign up</Link>
      </p>

      <div className="mt-6 p-3 rounded-xl bg-pine-50 dark:bg-pine-800/30 text-xs text-ink/60 dark:text-paper/60">
        <p className="font-semibold mb-1">Demo accounts (seeded):</p>
        <p>admin@smartcommunity.local / Admin@123</p>
        <p>amelia@example.com / Password@123</p>
      </div>
    </motion.div>
  );
};

export default Login;
