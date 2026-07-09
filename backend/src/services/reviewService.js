const Review = require('../models/Review');
const Service = require('../models/Service');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { NOTIFICATION_TYPES } = require('../config/constants');
const { createNotification } = require('./notificationService');

// Recalculates and persists the aggregate rating for a target user (seller/provider)
// and, when relevant, for the specific service being reviewed.
const recalculateRatings = async (targetUserId, targetType, targetId) => {
  const userReviews = await Review.find({ targetUser: targetUserId });
  const userAvg = userReviews.length
    ? userReviews.reduce((sum, r) => sum + r.rating, 0) / userReviews.length
    : 0;
  await User.findByIdAndUpdate(targetUserId, {
    ratingAvg: Math.round(userAvg * 10) / 10,
    ratingCount: userReviews.length,
  });

  if (targetType === 'Service') {
    const serviceReviews = await Review.find({ targetType: 'Service', targetId });
    const serviceAvg = serviceReviews.length
      ? serviceReviews.reduce((sum, r) => sum + r.rating, 0) / serviceReviews.length
      : 0;
    await Service.findByIdAndUpdate(targetId, {
      ratingAvg: Math.round(serviceAvg * 10) / 10,
      ratingCount: serviceReviews.length,
    });
  }
};

const createReview = async ({ reviewerId, targetUserId, targetType, targetId, rating, comment, bookingId }) => {
  if (String(reviewerId) === String(targetUserId)) {
    throw new ApiError(400, 'You cannot review yourself');
  }

  const existing = await Review.findOne({ reviewer: reviewerId, targetType, targetId });
  if (existing) throw new ApiError(409, 'You have already reviewed this listing');

  const review = await Review.create({
    reviewer: reviewerId,
    targetUser: targetUserId,
    targetType,
    targetId,
    rating,
    comment,
    booking: bookingId,
  });

  await recalculateRatings(targetUserId, targetType, targetId);

  await createNotification({
    userId: targetUserId,
    type: NOTIFICATION_TYPES.NEW_REVIEW,
    message: `You received a new ${rating}-star review`,
    link: `/profile/${targetUserId}`,
  });

  return review;
};

module.exports = { createReview, recalculateRatings };
