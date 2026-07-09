import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(({ label, error, options = [], placeholder = 'Select...', className = '', ...props }, ref) => {
  return (
    <label className="block">
      {label && <span className="block mb-1.5 text-sm font-medium text-ink/80 dark:text-paper/80">{label}</span>}
      <div className="relative">
        <select
          ref={ref}
          className={`w-full appearance-none rounded-xl border bg-white/70 dark:bg-pine-800/40 px-4 py-2.5 pr-9 text-sm
            outline-none transition-colors
            ${error ? 'border-clay-400 focus:border-clay-500' : 'border-pine-200 dark:border-pine-700 focus:border-pine-500'}
            ${className}`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>{opt.label || opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40 dark:text-paper/40 pointer-events-none" />
      </div>
      {error && <span className="mt-1 block text-xs text-clay-500">{error}</span>}
    </label>
  );
});

Select.displayName = 'Select';
export default Select;
