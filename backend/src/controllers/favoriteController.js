const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const Favorite = require('../models/Favorite');
const Product = require('../models/Product');
const Service = require('../models/Service');

const toggleFavorite = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.body;
  const Model = targetType === 'Product' ? Product : Service;
  const listing = await Model.findById(targetId);
  if (!listing) throw new ApiError(404, `${targetType} not found`);

  const existing = await Favorite.findOne({ user: req.user._id, targetType, targetId });

  if (existing) {
    await existing.deleteOne();
    listing.favoritesCount = Math.max(0, listing.favoritesCount - 1);
    await listing.save();
    return new ApiResponse(200, 'Removed from favorites', { favorited: false }).send(res);
  }

  await Favorite.create({ user: req.user._id, targetType, targetId });
  listing.favoritesCount += 1;
  await listing.save();
  return new ApiResponse(200, 'Added to favorites', { favorited: true }).send(res);
});

const listMyFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ user: req.user._id }).sort({ createdAt: -1 });

  const productIds = favorites.filter((f) => f.targetType === 'Product').map((f) => f.targetId);
  const serviceIds = favorites.filter((f) => f.targetType === 'Service').map((f) => f.targetId);

  const [products, services] = await Promise.all([
    Product.find({ _id: { $in: productIds } }).populate('seller', 'name avatar'),
    Service.find({ _id: { $in: serviceIds } }).populate('provider', 'name avatar'),
  ]);

  return new ApiResponse(200, 'Favorites fetched', { products, services }).send(res);
});

module.exports = { toggleFavorite, listMyFavorites };
