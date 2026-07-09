import React, { useEffect, useState } from 'react';
import { ListChecks, Check, X, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Select from '../../components/common/Select';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import Textarea from '../../components/common/Textarea';
import PageHeader from '../../components/common/PageHeader';
import { formatCurrency, timeAgo } from '../../utils/formatters';
import * as adminService from '../../services/adminService';

const typeOptions    = [{ value: 'product', label: 'Products' }, { value: 'service', label: 'Services' }];
const statusOptions  = ['pending', 'active', 'rejected', 'removed'];

const AdminListingsPage = () => {
  const [type, setType]             = useState('product');
  const [status, setStatus]         = useState('pending');
  const [items, setItems]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [reason, setReason]         = useState('');

  const load = () => {
    setLoading(true);
    adminService.listAllListings({ type, status: status || undefined, limit: 50 })
      .then((r) => setItems(r.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [type, status]);

  const approve = async (item) => {
    try { await adminService.approveListing(type, item._id); toast.success('Listing approved'); load(); }
    catch { toast.error('Could not approve listing'); }
  };

  const reject = async () => {
    try { await adminService.rejectListing(type, rejectTarget._id, reason); toast.success('Listing rejected'); setRejectTarget(null); setReason(''); load(); }
    catch { toast.error('Could not reject listing'); }
  };

  const remove = async (item) => {
    if (!confirm('Remove this listing from the platform?')) return;
    try { await adminService.removeListing(type, item._id); toast.success('Listing removed'); load(); }
    catch { toast.error('Could not remove listing'); }
  };

  return (
    <div>
      <PageHeader
        title="Manage Listings"
        description="Approve, reject, or remove product and service listings."
        action={
          <div className="flex gap-2">
            <Select value={type} onChange={(e) => setType(e.target.value)} options={typeOptions} className="w-36 text-sm" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} options={statusOptions} placeholder="All statuses" className="w-36 text-sm" />
          </div>
        }
      />

      {loading ? <Spinner label="Loading listings…" /> : items.length === 0 ? (
        <EmptyState icon={ListChecks} title="No listings found" description="Try a different type or status filter." />
      ) : (
        <div className="rounded-2xl border border-pine-100 dark:border-pine-800 overflow-hidden">
          {items.map((item, idx) => {
            const thumb = (item.images || item.portfolioImages || [])[0];
            const owner = item.seller || item.provider;
            return (
              <div
                key={item._id}
                className={`flex items-center gap-4 px-5 py-3.5 ${idx !== items.length - 1 ? 'border-b border-pine-50 dark:border-pine-800/50' : ''}`}
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-pine-50 dark:bg-pine-800/40 shrink-0">
                  {thumb
                    ? <img src={thumb} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-pine-300 font-display text-lg">{item.title?.[0]}</div>
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{item.title}</p>
                  <p className="text-xs text-ink/45 dark:text-paper/45 mt-0.5">
                    {formatCurrency(item.price)} · {owner?.name} · {timeAgo(item.createdAt)}
                  </p>
                </div>
                <Badge status={item.status}>{item.status}</Badge>
                <div className="flex gap-2 shrink-0">
                  {item.status === 'pending' && (
                    <>
                      <Button size="sm" icon={Check} onClick={() => approve(item)}>Approve</Button>
                      <Button size="sm" variant="danger" icon={X} onClick={() => setRejectTarget(item)}>Reject</Button>
                    </>
                  )}
                  {item.status !== 'removed' && (
                    <Button size="sm" variant="ghost" icon={Trash2} onClick={() => remove(item)} aria-label="Remove" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!rejectTarget} onClose={() => setRejectTarget(null)} title="Reject listing">
        <Textarea
          label="Reason for rejection"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Explain why this listing doesn't meet our guidelines…"
          rows={4}
        />
        <Button className="w-full mt-4" variant="danger" onClick={reject}>Confirm Rejection</Button>
      </Modal>
    </div>
  );
};

export default AdminListingsPage;
