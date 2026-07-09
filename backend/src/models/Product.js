const mongoose = require('mongoose');
const { PRODUCT_CATEGORIES, LISTING_STATUS } = require('../config/constants');

const productSchema = new mongoose.Schema(
  {
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, maxlength: 3000 },
    images: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: PRODUCT_CATEGORIES, required: true },
    condition: { type: String, enum: ['new', 'used-like-new', 'used-good', 'used-fair'], default: 'new' },
    location: {
      city: { type: String, default: '' },
      country: { type: String, default: '' },
    },
    status: { type: String, enum: Object.values(LISTING_STATUS), default: LISTING_STATUS.PENDING },
    rejectionReason: { type: String, default: '' },
    favoritesCount: { type: Number, default: 0 },
    viewsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', description: 'text' });
productSchema.index({ category: 1, status: 1, price: 1, createdAt: -1 });

module.exports = mongoose.model('Product', productSchema);
