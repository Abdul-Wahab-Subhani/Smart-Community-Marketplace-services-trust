import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarClock } from 'lucide-react';
import BookingCard from '../../components/booking/BookingCard';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';
import Select from '../../components/common/Select';
import PageHeader from '../../components/common/PageHeader';
import { BOOKING_STATUSES } from '../../constants/categories';
import * as bookingService from '../../services/bookingService';

const MyBookingsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const role = searchParams.get('role') === 'provider' ? 'provider' : 'buyer';
  const [status, setStatus] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    bookingService.listMyBookings({ role, status: status || undefined, limit: 50 })
      .then((r) => setItems(r.data))
      .finally(() => setLoading(false));
  }, [role, status]);

  return (
    <div>
      <PageHeader
        title="Bookings"
        description={`Your bookings ${role === 'buyer' ? 'as a client' : 'as a provider'}.`}
        action={
          <div className="flex items-center gap-2">
            {/* Role toggle */}
            <div className="flex rounded-lg border border-pine-200 dark:border-pine-700 overflow-hidden text-sm">
              {['buyer', 'provider'].map((r) => (
                <button
                  key={r}
                  onClick={() => setSearchParams({ role: r })}
                  className={`px-3.5 py-2 font-medium transition-colors ${
                    role === r ? 'bg-pine-600 text-white' : 'hover:bg-pine-50 dark:hover:bg-pine-800 text-ink/70 dark:text-paper/70'
                  }`}
                >
                  {r === 'buyer' ? 'As Client' : 'As Provider'}
                </button>
              ))}
            </div>
            <Select value={status} onChange={(e) => setStatus(e.target.value)} options={BOOKING_STATUSES} placeholder="All statuses" className="w-36 text-sm" />
          </div>
        }
      />

      {loading
        ? <Spinner label="Loading bookings…" />
        : items.length === 0
          ? <EmptyState icon={CalendarClock} title="No bookings found" description="Bookings you make or receive will appear here." />
          : <div className="space-y-3">{items.map((b) => <BookingCard key={b._id} booking={b} perspective={role} />)}</div>
      }
    </div>
  );
};

export default MyBookingsPage;
