import React, { forwardRef } from 'react';

const Textarea = forwardRef(({ label, error, rows = 4, className = '', ...props }, ref) => {
  return (
    <label className="block">
      {label && <span className="block mb-1.5 text-sm font-medium text-ink/80 dark:text-paper/80">{label}</span>}
      <textarea
        ref={ref}
        rows={rows}
        className={`w-full rounded-xl border bg-white/70 dark:bg-pine-800/40 px-4 py-2.5 text-sm resize-none
          placeholder:text-ink/40 dark:placeholder:text-paper/30 outline-none transition-colors
          ${error ? 'border-clay-400 focus:border-clay-500' : 'border-pine-200 dark:border-pine-700 focus:border-pine-500'}
          ${className}`}
        {...props}
      />
      {error && <span className="mt-1 block text-xs text-clay-500">{error}</span>}
    </label>
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;
