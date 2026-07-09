import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Enter your full name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Welcome to Localio.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl font-display font-bold">Create your account</h1>
      <p className="mt-1 text-sm text-ink/60 dark:text-paper/60">Join your local community marketplace in seconds.</p>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <Input label="Full name" icon={User} value={form.name} error={errors.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" />
        <Input label="Email" type="email" icon={Mail} value={form.email} error={errors.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        <Input label="Password" type="password" icon={Lock} value={form.password} error={errors.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" />
        <Button type="submit" className="w-full" loading={loading}>Create Account</Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink/60 dark:text-paper/60">
        Already have an account? <Link to="/login" className="font-semibold text-pine-600 dark:text-pine-300 hover:underline">Log in</Link>
      </p>
    </motion.div>
  );
};

export default Register;
