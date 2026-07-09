import React, { useEffect, useState } from 'react';
import { Flag } from 'lucide-react';
import toast from 'react-hot-toast';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import PageHeader from '../../components/common/PageHeader';
import { timeAgo } from '../../utils/formatters';
import * as adminService from '../../services/adminService';

const AdminReportsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminService.listReports({ status: 'open' }).then((r) => setItems(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const resolve = async (report, status) => {
    try { await adminService.resolveReport(report._id, status); toast.success(`Report ${status}`); load(); }
    catch { toast.error('Could not update report'); }
  };

  return (
    <div>
      <PageHeader
        title="Reported Content"
        description="Open reports from the community requiring moderation."
      />

      {loading ? <Spinner label="Loading reports…" /> : items.length === 0 ? (
        <EmptyState icon={Flag} title="No open reports" description="Reported reviews and listings will appear here for review." />
      ) : (
        <div className="space-y-3">
          {items.map((report) => (
            <div key={report._id} className="rounded-xl border border-pine-100 dark:border-pine-800 px-5 py-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Badge status="default">{report.targetType}</Badge>
                    <span className="text-xs text-ink/40 dark:text-paper/40">{timeAgo(report.createdAt)}</span>
                  </div>
                  <p className="text-sm text-ink/80 dark:text-paper/80">{report.reason}</p>
                  <p className="text-xs text-ink/40 dark:text-paper/40 mt-1">
                    Reported by <span className="font-medium">{report.reporter?.name}</span>
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" onClick={() => resolve(report, 'resolved')}>Resolve</Button>
                  <Button size="sm" variant="outline" onClick={() => resolve(report, 'dismissed')}>Dismiss</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminReportsPage;
