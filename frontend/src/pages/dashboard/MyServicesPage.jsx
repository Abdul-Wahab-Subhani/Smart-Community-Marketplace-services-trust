import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, PlusCircle } from 'lucide-react';
import ServiceCard from '../../components/service/ServiceCard';
import { SkeletonGrid } from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import PageHeader from '../../components/common/PageHeader';
import * as serviceService from '../../services/serviceService';

const MyServicesPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    serviceService.listServices({ mine: true, limit: 50 }).then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        title="My Services"
        description="Manage your service listings."
        action={
          <Link to="/dashboard/services/new">
            <Button size="sm" icon={PlusCircle}>New Service</Button>
          </Link>
        }
      />
      {loading
        ? <SkeletonGrid count={6} />
        : items.length === 0
          ? <EmptyState icon={Briefcase} title="No service listings yet" description="Offer your first service to the community." actionLabel="Create Service" onAction={() => window.location.assign('/dashboard/services/new')} />
          : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((s) => <ServiceCard key={s._id} service={s} showStatus />)}
            </div>
          )
      }
    </div>
  );
};

export default MyServicesPage;
