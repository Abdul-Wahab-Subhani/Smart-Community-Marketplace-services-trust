import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';
import PageHeader from '../../components/common/PageHeader';
import { timeAgo } from '../../utils/formatters';
import * as notificationService from '../../services/notificationService';

const NotificationsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    notificationService.listMyNotifications({ limit: 50 }).then((r) => setItems(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const markAll = async () => { await notificationService.markAllAsRead(); load(); };

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Your recent activity updates."
        action={<Button variant="outline" size="sm" onClick={markAll}>Mark all as read</Button>}
      />

      {loading
        ? <Spinner label="Loading…" />
        : items.length === 0
          ? <EmptyState icon={Bell} title="All caught up" description="Booking requests, messages and reviews will appear here." />
          : (
            <div className="space-y-2">
              {items.map((n) => (
                <Link
                  key={n._id}
                  to={n.link || '#'}
                  onClick={() => notificationService.markAsRead(n._id)}
                  className={`flex items-start gap-3 p-4 rounded-xl border transition-colors
                    ${!n.isRead
                      ? 'border-amber-200 dark:border-amber-800/50 bg-amber-50/60 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20'
                      : 'border-pine-100 dark:border-pine-800 hover:bg-pine-50/60 dark:hover:bg-pine-800/30'
                    }`}
                >
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${!n.isRead ? 'bg-amber-400' : 'bg-transparent'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{n.message}</p>
                    <span className="text-xs text-ink/40 dark:text-paper/40 mt-0.5 block">{timeAgo(n.createdAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )
      }
    </div>
  );
};

export default NotificationsPage;
