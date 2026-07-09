const mongoose = require('mongoose');
const { SERVICE_CATEGORIES, LISTING_STATUS } = require('../config/constants');

const serviceSchema = new mongoose.Schema(
  {
    provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, maxlength: 3000 },
    category: { type: String, enum: SERVICE_CATEGORIES, required: true },
    price: { type: Number, required: true, min: 0 },
    priceType: { type: String, enum: ['fixed', 'hourly'], default: 'fixed' },
    deliveryTimeDays: { type: Number, required: true, min: 0 },
    availability: { type: String, enum: ['available', 'busy', 'unavailable'], default: 'available' },
    portfolioImages: [{ type: String }],
    location: {
      city: { type: String, default: '' },
      country: { type: String, default: '' },
    },
    status: { type: String, enum: Object.values(LISTING_STATUS), default: LISTING_STATUS.PENDING },
    rejectionReason: { type: String, default: '' },
    favoritesCount: { type: Number, default: 0 },
    viewsCount: { type: Number, default: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

serviceSchema.index({ title: 'text', description: 'text' });
serviceSchema.index({ category: 1, status: 1, price: 1, createdAt: -1 });

module.exports = mongoose.model('Service', serviceSchema);
