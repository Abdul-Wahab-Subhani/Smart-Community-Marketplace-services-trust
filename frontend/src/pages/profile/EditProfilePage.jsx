import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Camera, Lock, User } from 'lucide-react';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Button from '../../components/common/Button';
import Avatar from '../../components/common/Avatar';
import PageHeader from '../../components/common/PageHeader';
import { useAuth } from '../../context/AuthContext';
import * as userService from '../../services/userService';
import * as uploadService from '../../services/uploadService';

const Section = ({ icon: Icon, title, children }) => (
  <div className="rounded-2xl border border-pine-100 dark:border-pine-800 p-6">
    <h2 className="flex items-center gap-2 text-sm font-semibold text-ink/70 dark:text-paper/70 uppercase tracking-wide mb-5">
      <Icon className="w-4 h-4" />{title}
    </h2>
    {children}
  </div>
);

const EditProfilePage = () => {
  const { user, updateUserInPlace } = useAuth();
  const [form, setForm] = useState({
    name: user.name,
    bio: user.bio || '',
    phone: user.phone || '',
    skills: (user.skills || []).join(', '),
    city: user.location?.city || '',
    country: user.location?.country || '',
  });
  const [avatar, setAvatar] = useState(user.avatar);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [pwSaving, setPwSaving] = useState(false);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const res = await uploadService.uploadFile(file);
      setAvatar(res.data.url);
      toast.success('Photo updated');
    } catch {
      toast.error('Could not upload photo');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await userService.updateMyProfile({
        name: form.name,
        bio: form.bio,
        phone: form.phone,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        location: { city: form.city, country: form.country },
        avatar,
      });
      updateUserInPlace(res.data.user);
      toast.success('Profile saved');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save profile');
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword.length < 6) return toast.error('New password must be at least 6 characters');
    setPwSaving(true);
    try {
      await userService.changePassword(pwForm);
      toast.success('Password updated');
      setPwForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not change password');
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Edit Profile" description="Update your personal information and preferences." />

      {/* Avatar */}
      <Section icon={User} title="Profile Photo">
        <div className="flex items-center gap-5">
          <Avatar src={avatar} name={user.name} size="xl" />
          <label className="cursor-pointer">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-pine-200 dark:border-pine-700 text-sm font-medium hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors">
              <Camera className="w-4 h-4" />
              {uploadingAvatar ? 'Uploading…' : 'Change photo'}
            </span>
            <input type="file" accept="image/*" hidden onChange={handleAvatarChange} disabled={uploadingAvatar} />
          </label>
        </div>
      </Section>

      {/* Profile info */}
      <Section icon={User} title="Personal Information">
        <form onSubmit={submit} className="space-y-4">
          <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Textarea label="Bio" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Tell the community about yourself…" />
          <Input label="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 000 0000" />
          <Input label="Skills (comma-separated)" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Web Development, Photography, Design" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <Input label="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
          </div>
          <Button type="submit" loading={saving}>Save Changes</Button>
        </form>
      </Section>

      {/* Password */}
      <Section icon={Lock} title="Change Password">
        <form onSubmit={changePassword} className="space-y-4">
          <Input label="Current password" type="password" value={pwForm.currentPassword} onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })} />
          <Input label="New password" type="password" value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} hint="Minimum 6 characters." />
          <Button type="submit" variant="outline" loading={pwSaving}>Update Password</Button>
        </form>
      </Section>
    </div>
  );
};

export default EditProfilePage;
