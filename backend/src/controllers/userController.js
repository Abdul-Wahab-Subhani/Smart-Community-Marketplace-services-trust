const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');
const Product = require('../models/Product');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const Favorite = require('../models/Favorite');
const Review = require('../models/Review');
const { LISTING_STATUS } = require('../config/constants');

const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');

  const [activeProducts, activeServices, reviews] = await Promise.all([
    Product.find({ seller: user._id, status: LISTING_STATUS.ACTIVE }).sort({ createdAt: -1 }),
    Service.find({ provider: user._id, status: LISTING_STATUS.ACTIVE }).sort({ createdAt: -1 }),
    Review.find({ targetUser: user._id }).populate('reviewer', 'name avatar').sort({ createdAt: -1 }).limit(20),
  ]);

  return new ApiResponse(200, 'Profile fetched', {
    user: user.toSafeObject(),
    activeProducts,
    activeServices,
    reviews,
  }).send(res);
});

const updateMyProfile = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'bio', 'phone', 'skills', 'location', 'avatar'];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  return new ApiResponse(200, 'Profile updated', { user: user.toSafeObject() }).send(res);
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) throw new ApiError(401, 'Current password is incorrect');

  user.password = newPassword;
  await user.save();
  return new ApiResponse(200, 'Password changed successfully').send(res);
});

const getMyDashboard = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [activeProducts, activeServices, myBookingsAsBuyer, myBookingsAsProvider, favorites, notificationsUnread] =
    await Promise.all([
      Product.find({ seller: userId }).sort({ createdAt: -1 }),
      Service.find({ provider: userId }).sort({ createdAt: -1 }),
      Booking.find({ buyer: userId }).populate('service', 'title price').sort({ createdAt: -1 }).limit(10),
      Booking.find({ provider: userId }).populate('service', 'title price').sort({ createdAt: -1 }).limit(10),
      Favorite.find({ user: userId }).sort({ createdAt: -1 }),
      require('../models/Notification').countDocuments({ user: userId, isRead: false }),
    ]);

  const completedAsProvider = await Booking.countDocuments({ provider: userId, status: 'completed' });
  // Earnings figure is illustrative (dummy) as explicitly permitted by the task brief.
  const estimatedEarnings = completedAsProvider * (activeServices[0]?.price || 50);

  return new ApiResponse(200, 'Dashboard data fetched', {
    activeListingsCount: activeProducts.length + activeServices.length,
    products: activeProducts,
    services: activeServices,
    bookingsAsBuyer: myBookingsAsBuyer,
    bookingsAsProvider: myBookingsAsProvider,
    favoritesCount: favorites.length,
    unreadNotifications: notificationsUnread,
    earnings: estimatedEarnings,
    completedOrders: completedAsProvider,
  }).send(res);
});

module.exports = { getUserProfile, updateMyProfile, changePassword, getMyDashboard };
