import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageSearch } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import ListingFilters from '../../components/common/ListingFilters';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import { SkeletonGrid } from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';
import { PRODUCT_CATEGORIES } from '../../constants/categories';
import { useDebounce } from '../../hooks/useDebounce';
import * as productService from '../../services/productService';

const sortOptions = [
  { value: 'latest', label: 'Latest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState('');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '', minPrice: '', maxPrice: '', city: '', sort: 'latest', page: 1,
  });
  const [data, setData] = useState({ items: [], meta: {} });
  const [loading, setLoading] = useState(true);
  const debouncedKeyword = useDebounce(keyword, 400);

  useEffect(() => {
    setLoading(true);
    productService
      .listProducts({ ...filters, keyword: debouncedKeyword || undefined, minPrice: filters.minPrice || undefined, maxPrice: filters.maxPrice || undefined, category: filters.category || undefined, city: filters.city || undefined })
      .then((res) => setData({ items: res.data, meta: res.meta }))
      .finally(() => setLoading(false));
  }, [filters, debouncedKeyword]);

  const reset = () => {
    setKeyword('');
    setFilters({ category: '', minPrice: '', maxPrice: '', city: '', sort: 'latest', page: 1 });
  };

  return (
    <div className="container-app py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Local Marketplace</h1>
        <p className="mt-1.5 text-ink/60 dark:text-paper/60">Buy and sell products within your community.</p>
      </div>

      <div className="grid md:grid-cols-[260px_1fr] gap-8">
        <ListingFilters
          categories={PRODUCT_CATEGORIES}
          filters={filters}
          setFilters={setFilters}
          sortOptions={sortOptions}
          onReset={reset}
        />

        <div>
          <SearchBar value={keyword} onChange={setKeyword} placeholder="Search products..." className="mb-6" />

          {loading ? (
            <SkeletonGrid count={9} />
          ) : data.items.length === 0 ? (
            <EmptyState icon={PackageSearch} title="No products found" description="Try adjusting your filters or search keyword." actionLabel="Reset filters" onAction={reset} />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.items.map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
              <Pagination page={data.meta.page} pages={data.meta.pages} onPageChange={(p) => setFilters((f) => ({ ...f, page: p }))} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
