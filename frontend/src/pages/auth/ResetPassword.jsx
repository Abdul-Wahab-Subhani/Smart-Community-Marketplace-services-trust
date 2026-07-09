import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import * as authService from '../../services/authService';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (password.length < 6) return toast.error('Password must be at least 6 characters');
    if (password !== confirm) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      const res = await authService.resetPassword(token, password);
      localStorage.setItem('sc_token', res.data.token);
      localStorage.setItem('sc_user', JSON.stringify(res.data.user));
      toast.success('Password reset! You are now logged in.');
      navigate('/dashboard');
      window.location.reload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset link is invalid or expired');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl font-display font-bold">Set a new password</h1>
      <p className="mt-1 text-sm text-ink/60 dark:text-paper/60">Choose a strong new password for your account.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <Input label="New password" type="password" icon={Lock} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />
        <Input label="Confirm password" type="password" icon={Lock} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat password" />
        <Button type="submit" className="w-full" loading={loading}>Reset Password</Button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link to="/login" className="font-semibold text-pine-600 dark:text-pine-300 hover:underline">Back to login</Link>
      </p>
    </motion.div>
  );
};

export default ResetPassword;
