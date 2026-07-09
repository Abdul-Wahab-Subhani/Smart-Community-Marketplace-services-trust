import React, { useEffect, useState } from 'react';
import { Users, Package, CalendarClock, ListChecks, Flag, UserX, CheckCircle2, Clock } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import PageHeader from '../../components/common/PageHeader';
import Spinner from '../../components/common/Spinner';
import * as adminService from '../../services/adminService';

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getStats().then((r) => setStats(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full label="Loading platform stats…" />;

  const cards = [
    { label: 'Total Users',      value: stats.totalUsers,       icon: Users,        accent: 'pine' },
    { label: 'Suspended',        value: stats.suspendedUsers,   icon: UserX,        accent: 'clay' },
    { label: 'Total Products',   value: stats.totalProducts,    icon: Package,      accent: 'amber' },
    { label: 'Total Services',   value: stats.totalServices,    icon: ListChecks,   accent: 'amber' },
    { label: 'Total Bookings',   value: stats.totalBookings,    icon: CalendarClock,accent: 'pine' },
    { label: 'Active Listings',  value: stats.activeListings,   icon: CheckCircle2, accent: 'pine' },
    { label: 'Pending Review',   value: stats.pendingListings,  icon: Clock,        accent: 'amber' },
    { label: 'Open Reports',     value: stats.openReports,      icon: Flag,         accent: 'clay' },
  ];

  return (
    <div>
      <PageHeader title="Platform Overview" description="Real-time metrics across the marketplace." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <StatCard key={c.label} label={c.label} value={c.value} icon={c.icon} accent={c.accent} />
        ))}
      </div>
    </div>
  );
};

export default AdminOverview;
