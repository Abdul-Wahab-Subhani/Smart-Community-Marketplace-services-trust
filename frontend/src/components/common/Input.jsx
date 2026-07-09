import React, { forwardRef } from 'react';

const Input = forwardRef(({ label, error, hint, icon: Icon, className = '', ...props }, ref) => {
  return (
    <label className="block">
      {label && <span className="block mb-1.5 text-sm font-medium text-ink/80 dark:text-paper/80">{label}</span>}
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40 dark:text-paper/40" />}
        <input
          ref={ref}
          className={`w-full rounded-xl border bg-white/70 dark:bg-pine-800/40 px-4 py-2.5 text-sm
            placeholder:text-ink/40 dark:placeholder:text-paper/30 outline-none transition-colors
            ${Icon ? 'pl-9' : ''}
            ${error ? 'border-clay-400 focus:border-clay-500' : 'border-pine-200 dark:border-pine-700 focus:border-pine-500'}
            ${className}`}
          {...props}
        />
      </div>
      {error && <span className="mt-1 block text-xs text-clay-500">{error}</span>}
      {!error && hint && <span className="mt-1 block text-xs text-ink/50 dark:text-paper/40">{hint}</span>}
    </label>
  );
});

Input.displayName = 'Input';
export default Input;
