import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import ServiceCard from '../../components/service/ServiceCard';
import ListingFilters from '../../components/common/ListingFilters';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import { SkeletonGrid } from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';
import Select from '../../components/common/Select';
import { SERVICE_CATEGORIES } from '../../constants/categories';
import { useDebounce } from '../../hooks/useDebounce';
import * as serviceService from '../../services/serviceService';

const sortOptions = [
  { value: 'latest', label: 'Latest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

const ratingOptions = [
  { value: '4', label: '4 stars & up' },
  { value: '3', label: '3 stars & up' },
];

const ServicesPage = () => {
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState('');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '', minPrice: '', maxPrice: '', city: '', minRating: '', sort: 'latest', page: 1,
  });
  const [data, setData] = useState({ items: [], meta: {} });
  const [loading, setLoading] = useState(true);
  const debouncedKeyword = useDebounce(keyword, 400);

  useEffect(() => {
    setLoading(true);
    serviceService
      .listServices({
        ...filters, keyword: debouncedKeyword || undefined,
        minPrice: filters.minPrice || undefined, maxPrice: filters.maxPrice || undefined,
        category: filters.category || undefined, city: filters.city || undefined, minRating: filters.minRating || undefined,
      })
      .then((res) => setData({ items: res.data, meta: res.meta }))
      .finally(() => setLoading(false));
  }, [filters, debouncedKeyword]);

  const reset = () => {
    setKeyword('');
    setFilters({ category: '', minPrice: '', maxPrice: '', city: '', minRating: '', sort: 'latest', page: 1 });
  };

  return (
    <div className="container-app py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Service Marketplace</h1>
        <p className="mt-1.5 text-ink/60 dark:text-paper/60">Find trusted local freelancers and professionals.</p>
      </div>

      <div className="grid md:grid-cols-[260px_1fr] gap-8">
        <ListingFilters
          categories={SERVICE_CATEGORIES}
          filters={filters}
          setFilters={setFilters}
          sortOptions={sortOptions}
          onReset={reset}
          extra={
            <Select label="Minimum rating" value={filters.minRating} onChange={(e) => setFilters((f) => ({ ...f, minRating: e.target.value, page: 1 }))} options={ratingOptions} placeholder="Any rating" />
          }
        />

        <div>
          <SearchBar value={keyword} onChange={setKeyword} placeholder="Search services..." className="mb-6" />

          {loading ? (
            <SkeletonGrid count={9} />
          ) : data.items.length === 0 ? (
            <EmptyState icon={Briefcase} title="No services found" description="Try adjusting your filters or search keyword." actionLabel="Reset filters" onAction={reset} />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.items.map((service) => <ServiceCard key={service._id} service={service} />)}
              </div>
              <Pagination page={data.meta.page} pages={data.meta.pages} onPageChange={(p) => setFilters((f) => ({ ...f, page: p }))} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
