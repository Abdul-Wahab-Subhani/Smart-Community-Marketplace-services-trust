import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CalendarClock, Clock, CheckCircle2, XCircle, Ban } from 'lucide-react';
import Badge from '../../components/common/Badge';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/formatters';
import * as bookingService from '../../services/bookingService';
import { useAuth } from '../../context/AuthContext';

const BookingDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const load = () => {
    setLoading(true);
    bookingService.getBooking(id).then((res) => setBooking(res.data.booking)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [id]);

  if (loading) return <Spinner full label="Loading booking..." />;
  if (!booking) return null;

  const isProvider = user._id === booking.provider._id;
  const isBuyer = user._id === booking.buyer._id;

  const act = async (status) => {
    setBusy(true);
    try {
      await bookingService.updateBookingStatus(booking._id, status);
      toast.success(`Booking marked as ${status}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update booking');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container-app py-10 max-w-3xl">
      <div className="flex items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold">{booking.service.title}</h1>
          <p className="text-sm text-ink/50 dark:text-paper/50">Booking #{booking._id.slice(-8)}</p>
        </div>
        <Badge status={booking.status}>{booking.status}</Badge>
      </div>

      <div className="rounded-2xl border border-pine-100 dark:border-pine-800 p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <CalendarClock className="w-5 h-5 text-pine-500" />
            <div>
              <p className="text-xs text-ink/50 dark:text-paper/50">Preferred date</p>
              <p className="font-medium">{formatDate(booking.preferredDate)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-pine-500" />
            <div>
              <p className="text-xs text-ink/50 dark:text-paper/50">Preferred time</p>
              <p className="font-medium">{booking.preferredTime}</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-pine-50 dark:border-pine-800/50">
          <div>
            <p className="text-xs text-ink/50 dark:text-paper/50 mb-2">Client</p>
            <div className="flex items-center gap-2">
              <Avatar src={booking.buyer.avatar} name={booking.buyer.name} size="sm" />
              <Link to={`/profile/${booking.buyer._id}`} className="font-medium hover:underline">{booking.buyer.name}</Link>
            </div>
          </div>
          <div>
            <p className="text-xs text-ink/50 dark:text-paper/50 mb-2">Provider</p>
            <div className="flex items-center gap-2">
              <Avatar src={booking.provider.avatar} name={booking.provider.name} size="sm" />
              <Link to={`/profile/${booking.provider._id}`} className="font-medium hover:underline">{booking.provider.name}</Link>
            </div>
          </div>
        </div>

        {booking.notes && (
          <div className="pt-4 border-t border-pine-50 dark:border-pine-800/50">
            <p className="text-xs text-ink/50 dark:text-paper/50 mb-1">Notes</p>
            <p className="text-sm">{booking.notes}</p>
          </div>
        )}

        <div className="pt-4 border-t border-pine-50 dark:border-pine-800/50 flex items-center justify-between">
          <span className="text-sm text-ink/50 dark:text-paper/50">Price at booking</span>
          <span className="font-mono text-xl font-bold text-pine-700 dark:text-pine-300">{formatCurrency(booking.priceAtBooking)}</span>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-pine-100 dark:border-pine-800 p-6">
        <h3 className="font-semibold text-sm mb-4">Status history</h3>
        <div className="space-y-3">
          {booking.statusHistory?.map((h, idx) => (
            <div key={idx} className="flex items-center gap-3 text-sm">
              <Badge status={h.status}>{h.status}</Badge>
              <span className="text-ink/50 dark:text-paper/50">{formatDateTime(h.changedAt)}</span>
              {h.note && <span className="text-ink/60 dark:text-paper/60">— {h.note}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {isProvider && booking.status === 'pending' && (
          <>
            <Button icon={CheckCircle2} loading={busy} onClick={() => act('accepted')}>Accept</Button>
            <Button variant="danger" icon={XCircle} loading={busy} onClick={() => act('rejected')}>Reject</Button>
          </>
        )}
        {isProvider && booking.status === 'accepted' && (
          <Button icon={CheckCircle2} loading={busy} onClick={() => act('completed')}>Mark Completed</Button>
        )}
        {isBuyer && ['pending', 'accepted'].includes(booking.status) && (
          <Button variant="outline" icon={Ban} loading={busy} onClick={() => act('cancelled')}>Cancel Booking</Button>
        )}
      </div>
    </div>
  );
};

export default BookingDetailPage;
