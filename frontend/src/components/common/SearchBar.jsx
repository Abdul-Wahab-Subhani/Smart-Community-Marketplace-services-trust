import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder = 'Search...', className = '' }) => (
  <div className={`relative ${className}`}>
    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40 dark:text-paper/40" />
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl border border-pine-200 dark:border-pine-700 bg-white/70 dark:bg-pine-800/40
        pl-10 pr-4 py-3 text-sm outline-none focus:border-pine-500 placeholder:text-ink/40 dark:placeholder:text-paper/30"
    />
  </div>
);

export default SearchBar;
