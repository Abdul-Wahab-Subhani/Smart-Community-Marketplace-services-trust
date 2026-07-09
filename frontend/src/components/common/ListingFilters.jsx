import React from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import Select from './Select';
import Input from './Input';
import Button from './Button';

// Shared filter sidebar used by both the Products and Services listing
// pages. `extra` lets a caller inject one additional field (e.g. minimum
// rating for services) without forking the whole component.
const ListingFilters = ({ categories, filters, setFilters, sortOptions, extra, onReset }) => {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));

  return (
    <div className="space-y-5 p-5 rounded-2xl border border-pine-100 dark:border-pine-800 bg-white/60 dark:bg-pine-800/20 h-fit">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-semibold text-sm"><SlidersHorizontal className="w-4 h-4" /> Filters</span>
        <button onClick={onReset} className="text-xs text-pine-600 dark:text-pine-300 hover:underline flex items-center gap-1">
          <X className="w-3 h-3" /> Reset
        </button>
      </div>

      <Select label="Category" value={filters.category} onChange={(e) => update('category', e.target.value)} options={categories} placeholder="All categories" />

      <div className="grid grid-cols-2 gap-3">
        <Input label="Min price" type="number" min="0" value={filters.minPrice} onChange={(e) => update('minPrice', e.target.value)} placeholder="0" />
        <Input label="Max price" type="number" min="0" value={filters.maxPrice} onChange={(e) => update('maxPrice', e.target.value)} placeholder="Any" />
      </div>

      <Input label="City" value={filters.city} onChange={(e) => update('city', e.target.value)} placeholder="Any city" />

      {extra}

      <Select label="Sort by" value={filters.sort} onChange={(e) => update('sort', e.target.value)} options={sortOptions} placeholder="Latest" />
    </div>
  );
};

export default ListingFilters;
