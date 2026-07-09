import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, PlusCircle } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import { SkeletonGrid } from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import PageHeader from '../../components/common/PageHeader';
import * as productService from '../../services/productService';

const MyProductsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.listProducts({ mine: true, limit: 50 }).then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        title="My Products"
        description="Manage your product listings."
        action={
          <Link to="/dashboard/products/new">
            <Button size="sm" icon={PlusCircle}>New Product</Button>
          </Link>
        }
      />
      {loading
        ? <SkeletonGrid count={6} />
        : items.length === 0
          ? <EmptyState icon={Package} title="No product listings yet" description="Create your first listing to start selling." actionLabel="Create Listing" onAction={() => window.location.assign('/dashboard/products/new')} />
          : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((p) => <ProductCard key={p._id} product={p} showStatus />)}
            </div>
          )
      }
    </div>
  );
};

export default MyProductsPage;
