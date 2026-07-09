const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const Review = require('../models/Review');
const Product = require('../models/Product');
const Service = require('../models/Service');
const reviewService = require('../services/reviewService');

const createReview = asyncHandler(async (req, res) => {
  const { targetType, targetId, rating, comment, bookingId } = req.body;

  const Model = targetType === 'Product' ? Product : Service;
  const listing = await Model.findById(targetId);
  if (!listing) throw new ApiError(404, `${targetType} not found`);

  const targetUserId = targetType === 'Product' ? listing.seller : listing.provider;

  const review = await reviewService.createReview({
    reviewerId: req.user._id, targetUserId, targetType, targetId, rating, comment, bookingId,
  });

  return new ApiResponse(201, 'Review submitted', { review }).send(res);
});

const listReviewsForTarget = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.params;
  const reviews = await Review.find({ targetType, targetId }).populate('reviewer', 'name avatar').sort({ createdAt: -1 });
  return new ApiResponse(200, 'Reviews fetched', reviews).send(res);
});

const reportReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) throw new ApiError(404, 'Review not found');
  review.isReported = true;
  review.reportReason = req.body.reason || 'Reported by user';
  await review.save();

  const Report = require('../models/Report');
  await Report.create({
    reporter: req.user._id, targetType: 'Review', targetId: review._id, reason: review.reportReason,
  });

  return new ApiResponse(200, 'Review reported for admin moderation').send(res);
});

module.exports = { createReview, listReviewsForTarget, reportReview };
