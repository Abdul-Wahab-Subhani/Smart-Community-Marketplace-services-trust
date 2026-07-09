import React from 'react';
import Avatar from './Avatar';
import StarRating from './StarRating';
import { timeAgo } from '../../utils/formatters';
import EmptyState from './EmptyState';
import { MessageSquare } from 'lucide-react';

const ReviewList = ({ reviews = [] }) => {
  if (!reviews.length) {
    return <EmptyState icon={MessageSquare} title="No reviews yet" description="Be the first to share your experience." />;
  }
  return (
    <div className="space-y-5">
      {reviews.map((review) => (
        <div key={review._id} className="flex gap-3 pb-5 border-b border-pine-50 dark:border-pine-800/50 last:border-0">
          <Avatar src={review.reviewer?.avatar} name={review.reviewer?.name} size="sm" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-sm">{review.reviewer?.name}</span>
              <span className="text-xs text-ink/40 dark:text-paper/40">{timeAgo(review.createdAt)}</span>
            </div>
            <StarRating rating={review.rating} showCount={false} size="w-3.5 h-3.5" />
            <p className="mt-1.5 text-sm text-ink/70 dark:text-paper/70">{review.comment}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
