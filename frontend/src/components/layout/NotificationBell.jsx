import React, { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as notificationService from '../../services/notificationService';
import { useClickOutside } from '../../hooks/useClickOutside';
import { timeAgo } from '../../utils/formatters';
import { useSocket } from '../../context/SocketContext';

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const ref = useRef();
  const { socket } = useSocket();
  useClickOutside(ref, () => setOpen(false));

  const load = async () => {
    try {
      const res = await notificationService.listMyNotifications({ limit: 8 });
      setItems(res.data);
      setUnreadCount(res.meta?.unreadCount || 0);
    } catch (err) {
      // silent — bell just stays at previous state
    }
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (!socket) return;
    const handler = () => load();
    socket.on('notification:new', handler);
    return () => socket.off('notification:new', handler);
  }, [socket]);

  const handleMarkAll = async () => {
    await notificationService.markAllAsRead();
    load();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="relative p-2 rounded-lg hover:bg-pine-50 dark:hover:bg-pine-800 transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-clay-500 text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 min-w-[18px] h-[18px] flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
            className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto rounded-2xl border border-pine-100 dark:border-pine-800 bg-white dark:bg-pine-900 shadow-2xl z-50"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-pine-100 dark:border-pine-800">
              <span className="font-semibold text-sm">Notifications</span>
              <button onClick={handleMarkAll} className="text-xs text-pine-600 dark:text-pine-300 hover:underline">Mark all read</button>
            </div>
            {items.length === 0 ? (
              <p className="text-sm text-ink/50 dark:text-paper/50 text-center py-8">No notifications yet</p>
            ) : (
              items.map((n) => (
                <Link
                  to={n.link || '#'}
                  key={n._id}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 border-b border-pine-50 dark:border-pine-800/50 hover:bg-pine-50/60 dark:hover:bg-pine-800/40 ${!n.isRead ? 'bg-amber-50/60 dark:bg-amber-900/10' : ''}`}
                >
                  <p className="text-sm">{n.message}</p>
                  <span className="text-xs text-ink/40 dark:text-paper/40">{timeAgo(n.createdAt)}</span>
                </Link>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
