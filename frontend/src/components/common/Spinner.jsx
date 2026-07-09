import React from 'react';
import { Loader2 } from 'lucide-react';

const Spinner = ({ label = 'Loading...', full = false }) => (
  <div className={`flex flex-col items-center justify-center gap-3 text-pine-600 dark:text-pine-300 ${full ? 'min-h-[60vh]' : 'py-12'}`}>
    <Loader2 className="w-8 h-8 animate-spin" />
    <span className="text-sm text-ink/60 dark:text-paper/60">{label}</span>
  </div>
);

export default Spinner;
