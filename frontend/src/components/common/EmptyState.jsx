import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';

const EmptyState = ({ icon: Icon = Inbox, title, description, actionLabel, onAction }) => (
  <div className="flex flex-col items-center justify-center text-center py-16 px-6">
    <div className="w-16 h-16 rounded-2xl bg-pine-50 dark:bg-pine-800/40 flex items-center justify-center mb-4">
      <Icon className="w-8 h-8 text-pine-400" />
    </div>
    <h3 className="text-lg font-semibold font-display">{title}</h3>
    {description && <p className="mt-1.5 text-sm text-ink/60 dark:text-paper/60 max-w-sm">{description}</p>}
    {actionLabel && (
      <Button className="mt-5" onClick={onAction}>{actionLabel}</Button>
    )}
  </div>
);

export default EmptyState;
