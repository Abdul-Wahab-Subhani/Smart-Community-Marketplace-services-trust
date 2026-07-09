import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating = 0, count, size = 'w-4 h-4', showCount = true, interactive = false, onChange }) => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="inline-flex items-center gap-1">
      {stars.map((s) => (
        <Star
          key={s}
          onClick={() => interactive && onChange?.(s)}
          className={`${size} ${interactive ? 'cursor-pointer' : ''} ${s <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-ink/20 dark:text-paper/20'}`}
        />
      ))}
      {showCount && (
        <span className="ml-1 text-xs text-ink/50 dark:text-paper/50">
          {rating > 0 ? rating.toFixed(1) : 'New'} {count !== undefined && `(${count})`}
        </span>
      )}
    </div>
  );
};

export default StarRating;
