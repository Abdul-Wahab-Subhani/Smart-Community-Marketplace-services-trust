import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  const pageNumbers = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === pages || Math.abs(p - page) <= 1
  );

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="p-2 rounded-lg border border-pine-200 dark:border-pine-700 disabled:opacity-40 hover:bg-pine-50 dark:hover:bg-pine-800"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      {pageNumbers.map((p, idx) => (
        <React.Fragment key={p}>
          {idx > 0 && pageNumbers[idx - 1] !== p - 1 && <span className="px-1 text-ink/40">…</span>}
          <button
            onClick={() => onPageChange(p)}
            className={`min-w-[36px] h-9 rounded-lg text-sm font-medium ${
              p === page ? 'bg-pine-600 text-white' : 'border border-pine-200 dark:border-pine-700 hover:bg-pine-50 dark:hover:bg-pine-800'
            }`}
          >
            {p}
          </button>
        </React.Fragment>
      ))}
      <button
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        className="p-2 rounded-lg border border-pine-200 dark:border-pine-700 disabled:opacity-40 hover:bg-pine-50 dark:hover:bg-pine-800"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Pagination;
