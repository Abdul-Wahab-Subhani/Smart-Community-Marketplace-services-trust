import React from 'react';

const styles = {
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  active: 'bg-pine-100 text-pine-700 dark:bg-pine-800/50 dark:text-pine-200',
  accepted: 'bg-pine-100 text-pine-700 dark:bg-pine-800/50 dark:text-pine-200',
  completed: 'bg-pine-100 text-pine-700 dark:bg-pine-800/50 dark:text-pine-200',
  rejected: 'bg-clay-100 text-clay-700 dark:bg-clay-900/40 dark:text-clay-300',
  removed: 'bg-clay-100 text-clay-700 dark:bg-clay-900/40 dark:text-clay-300',
  cancelled: 'bg-ink/10 text-ink/60 dark:bg-paper/10 dark:text-paper/60',
  default: 'bg-pine-100 text-pine-700 dark:bg-pine-800/50 dark:text-pine-200',
};

const Badge = ({ children, status = 'default', className = '' }) => (
  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${styles[status] || styles.default} ${className}`}>
    {children || status}
  </span>
);

export default Badge;
