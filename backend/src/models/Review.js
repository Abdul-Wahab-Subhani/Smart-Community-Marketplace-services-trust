const mongoose = require('mongoose');
const { TARGET_TYPES } = require('../config/constants');

const reviewSchema = new mongoose.Schema(
  {
    reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // seller / provider being reviewed
    targetType: { type: String, enum: Object.values(TARGET_TYPES), required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true }, // Product or Service id
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' }, // optional link for service reviews
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, maxlength: 1000 },
    isReported: { type: Boolean, default: false },
    reportReason: { type: String, default: '' },
  },
  { timestamps: true }
);

reviewSchema.index({ targetUser: 1, createdAt: -1 });
reviewSchema.index({ targetType: 1, targetId: 1 });
// A reviewer may only review a specific target (product/service) once.
reviewSchema.index({ reviewer: 1, targetType: 1, targetId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
