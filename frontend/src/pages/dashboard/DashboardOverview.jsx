import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Heart, Bell, DollarSign, CheckCircle2, PlusCircle } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import PageHeader from '../../components/common/PageHeader';
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';
import BookingCard from '../../components/booking/BookingCard';
import EmptyState from '../../components/common/EmptyState';
import { formatCurrency } from '../../utils/formatters';
import * as userService from '../../services/userService';
import { useAuth } from '../../context/AuthContext';

const DashboardOverview = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userService.getMyDashboard().then((r) => setData(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full label="Loading dashboard…" />;

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user.name.split(' ')[0]}`}
        description="Here's a summary of your activity."
        action={
          <Link to="/dashboard/listings/new">
            <Button size="sm" icon={PlusCircle}>New Listing</Button>
          </Link>
        }
      />

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Active Listings"     value={data.activeListingsCount} icon={Package}      accent="pine" />
        <StatCard label="Favorites"           value={data.favoritesCount}       icon={Heart}        accent="clay" />
        <StatCard label="Notifications"       value={data.unreadNotifications}  icon={Bell}         accent="amber" />
        <StatCard label="Est. Earnings"       value={formatCurrency(data.earnings)} icon={DollarSign} accent="pine" />
      </div>

      {/* Booking columns */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-ink/70 dark:text-paper/70 uppercase tracking-wide">
              As Client
            </h2>
            <Link to="/dashboard/bookings" className="text-xs font-medium text-pine-600 dark:text-pine-300 hover:underline">
              View all
            </Link>
          </div>
          {data.bookingsAsBuyer.length === 0
            ? <EmptyState icon={Package} title="No bookings yet" description="Book a service to see it here." />
            : <div className="space-y-3">{data.bookingsAsBuyer.slice(0, 3).map((b) => <BookingCard key={b._id} booking={b} perspective="buyer" />)}</div>
          }
        </div>
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-ink/70 dark:text-paper/70 uppercase tracking-wide">
              As Provider
            </h2>
            <Link to="/dashboard/bookings?role=provider" className="text-xs font-medium text-pine-600 dark:text-pine-300 hover:underline">
              View all
            </Link>
          </div>
          {data.bookingsAsProvider.length === 0
            ? <EmptyState icon={CheckCircle2} title="No requests yet" description="List a service to start receiving bookings." />
            : <div className="space-y-3">{data.bookingsAsProvider.slice(0, 3).map((b) => <BookingCard key={b._id} booking={b} perspective="provider" />)}</div>
          }
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
