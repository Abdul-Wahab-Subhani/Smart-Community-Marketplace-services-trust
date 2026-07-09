import React, { useState } from 'react';
import toast from 'react-hot-toast';
import StarRating from './StarRating';
import Textarea from './Textarea';
import Button from './Button';
import * as reviewService from '../../services/reviewService';

const ReviewForm = ({ targetType, targetId, onSubmitted }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return toast.error('Please select a star rating');
    if (!comment.trim()) return toast.error('Please write a short comment');
    setLoading(true);
    try {
      await reviewService.createReview({ targetType, targetId, rating, comment });
      toast.success('Review submitted, thank you!');
      setRating(0);
      setComment('');
      onSubmitted?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 p-4 rounded-2xl border border-pine-100 dark:border-pine-800 bg-pine-50/40 dark:bg-pine-800/20">
      <p className="text-sm font-semibold">Leave a review</p>
      <StarRating rating={rating} onChange={setRating} interactive showCount={false} size="w-6 h-6" />
      <Textarea placeholder="Share details about your experience..." value={comment} onChange={(e) => setComment(e.target.value)} rows={3} />
      <Button type="submit" size="sm" loading={loading}>Submit Review</Button>
    </form>
  );
};

export default ReviewForm;
