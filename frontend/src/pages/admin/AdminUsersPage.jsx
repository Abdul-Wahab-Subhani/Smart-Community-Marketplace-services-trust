import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Ban, ShieldCheck, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import PageHeader from '../../components/common/PageHeader';
import { useDebounce } from '../../hooks/useDebounce';
import { timeAgo } from '../../utils/formatters';
import * as adminService from '../../services/adminService';

const AdminUsersPage = () => {
  const [keyword, setKeyword] = useState('');
  const debouncedKeyword = useDebounce(keyword, 400);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminService.listUsers({ keyword: debouncedKeyword || undefined, limit: 50 })
      .then((r) => setUsers(r.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [debouncedKeyword]);

  const handleSuspend = async (user) => {
    try {
      await adminService.suspendUser(user._id);
      toast.success(user.isSuspended ? 'User reinstated' : 'User suspended');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    }
  };

  const handleDelete = async (user) => {
    if (!confirm(`Delete ${user.name}'s account? This cannot be undone.`)) return;
    try {
      await adminService.deleteUser(user._id);
      toast.success('User deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete user');
    }
  };

  return (
    <div>
      <PageHeader
        title="Manage Users"
        description="Search, suspend, or remove community members."
      />

      <SearchBar value={keyword} onChange={setKeyword} placeholder="Search by name or email…" className="mb-5 max-w-sm" />

      {loading ? <Spinner label="Loading users…" /> : users.length === 0 ? (
        <EmptyState icon={Users} title="No users found" />
      ) : (
        <div className="rounded-2xl border border-pine-100 dark:border-pine-800 overflow-hidden">
          {users.map((user, idx) => (
            <div
              key={user._id}
              className={`flex items-center gap-4 px-5 py-3.5 ${idx !== users.length - 1 ? 'border-b border-pine-50 dark:border-pine-800/50' : ''}`}
            >
              <Avatar src={user.avatar} name={user.name} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Link to={`/profile/${user._id}`} className="font-semibold text-sm hover:underline">{user.name}</Link>
                  {user.role === 'admin' && <Badge status="active">Admin</Badge>}
                  {user.isSuspended && <Badge status="rejected">Suspended</Badge>}
                </div>
                <p className="text-xs text-ink/45 dark:text-paper/45 mt-0.5 truncate">{user.email} · joined {timeAgo(user.createdAt)}</p>
              </div>
              {user.role !== 'admin' && (
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant={user.isSuspended ? 'outline' : 'danger'}
                    icon={user.isSuspended ? ShieldCheck : Ban}
                    onClick={() => handleSuspend(user)}
                  >
                    {user.isSuspended ? 'Reinstate' : 'Suspend'}
                  </Button>
                  <Button size="sm" variant="ghost" icon={Trash2} onClick={() => handleDelete(user)} aria-label="Delete user" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminUsersPage;
