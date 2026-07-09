import React from 'react';

/**
 * Consistent page header used by every dashboard and admin page.
 * Keeps title size, description colour, and action button placement
 * uniform across all inner screens.
 */
const PageHeader = ({ title, description, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
    <div>
      <h1 className="text-xl font-display font-bold text-ink dark:text-paper leading-tight">
        {title}
      </h1>
      {description && (
        <p className="mt-1 text-sm text-ink/50 dark:text-paper/50">{description}</p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export default PageHeader;
