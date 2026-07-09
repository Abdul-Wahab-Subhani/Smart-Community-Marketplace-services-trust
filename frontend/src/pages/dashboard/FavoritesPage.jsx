import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import ServiceCard from '../../components/service/ServiceCard';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';
import PageHeader from '../../components/common/PageHeader';
import * as favoriteService from '../../services/favoriteService';

const FavoritesPage = () => {
  const [data, setData] = useState({ products: [], services: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    favoriteService.listMyFavorites().then((r) => setData(r.data)).finally(() => setLoading(false));
  }, []);

  const isEmpty = data.products.length === 0 && data.services.length === 0;

  if (loading) return <Spinner label="Loading favorites…" />;

  return (
    <div>
      <PageHeader title="Favorites" description="Listings you have saved." />

      {isEmpty ? (
        <EmptyState icon={Heart} title="No favorites yet" description="Tap the heart icon on any listing to save it here." />
      ) : (
        <div className="space-y-10">
          {data.services.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-ink/60 dark:text-paper/60 uppercase tracking-wide mb-4">Services</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.services.map((s) => <ServiceCard key={s._id} service={s} isFavorited />)}
              </div>
            </div>
          )}
          {data.products.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-ink/60 dark:text-paper/60 uppercase tracking-wide mb-4">Products</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.products.map((p) => <ProductCard key={p._id} product={p} isFavorited />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
