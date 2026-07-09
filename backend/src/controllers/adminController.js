const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');
const Product = require('../models/Product');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const Report = require('../models/Report');
const { LISTING_STATUS, NOTIFICATION_TYPES } = require('../config/constants');
const { approveListing, rejectListing } = require('../services/listingService');
const { createNotification } = require('../services/notificationService');

// ---------- Platform statistics ----------
const getStats = asyncHandler(async (req, res) => {
  const [
    totalUsers, totalProducts, totalServices, totalBookings, pendingProducts, pendingServices,
    activeProducts, activeServices, openReports, suspendedUsers,
  ] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Service.countDocuments(),
    Booking.countDocuments(),
    Product.countDocuments({ status: LISTING_STATUS.PENDING }),
    Service.countDocuments({ status: LISTING_STATUS.PENDING }),
    Product.countDocuments({ status: LISTING_STATUS.ACTIVE }),
    Service.countDocuments({ status: LISTING_STATUS.ACTIVE }),
    Report.countDocuments({ status: 'open' }),
    User.countDocuments({ isSuspended: true }),
  ]);

  return new ApiResponse(200, 'Platform stats fetched', {
    totalUsers, totalProducts, totalServices, totalBookings,
    pendingListings: pendingProducts + pendingServices,
    activeListings: activeProducts + activeServices,
    openReports, suspendedUsers,
  }).send(res);
});

// ---------- User management ----------
const listUsers = asyncHandler(async (req, res) => {
  const { keyword, role, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (keyword) filter.$text = { $search: keyword };
  if (role) filter.role = role;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(100, Number(limit));

  const [items, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip((pageNum - 1) * limitNum).limit(limitNum),
    User.countDocuments(filter),
  ]);

  return new ApiResponse(200, 'Users fetched', items, {
    total, page: pageNum, pages: Math.ceil(total / limitNum) || 1,
  }).send(res);
});

const suspendUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  if (user.role === 'admin') throw new ApiError(400, 'Cannot suspend an admin account');

  user.isSuspended = !user.isSuspended;
  await user.save();

  if (user.isSuspended) {
    await createNotification({
      userId: user._id,
      type: NOTIFICATION_TYPES.ACCOUNT_SUSPENDED,
      message: 'Your account has been suspended by an administrator',
    });
  }

  return new ApiResponse(200, `User ${user.isSuspended ? 'suspended' : 'reinstated'}`, { user: user.toSafeObject() }).send(res);
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  if (user.role === 'admin') throw new ApiError(400, 'Cannot delete an admin account');
  await user.deleteOne();
  return new ApiResponse(200, 'User deleted').send(res);
});

// ---------- Listing moderation ----------
const listPendingListings = asyncHandler(async (req, res) => {
  const [products, services] = await Promise.all([
    Product.find({ status: LISTING_STATUS.PENDING }).populate('seller', 'name email').sort({ createdAt: -1 }),
    Service.find({ status: LISTING_STATUS.PENDING }).populate('provider', 'name email').sort({ createdAt: -1 }),
  ]);
  return new ApiResponse(200, 'Pending listings fetched', { products, services }).send(res);
});

const listAllListings = asyncHandler(async (req, res) => {
  const { type = 'product', status, page = 1, limit = 20 } = req.query;
  const Model = type === 'service' ? Service : Product;
  const ownerField = type === 'service' ? 'provider' : 'seller';
  const filter = {};
  if (status) filter.status = status;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(100, Number(limit));

  const [items, total] = await Promise.all([
    Model.find(filter).populate(ownerField, 'name email').sort({ createdAt: -1 }).skip((pageNum - 1) * limitNum).limit(limitNum),
    Model.countDocuments(filter),
  ]);

  return new ApiResponse(200, 'Listings fetched', items, {
    total, page: pageNum, pages: Math.ceil(total / limitNum) || 1,
  }).send(res);
});

const approveListingHandler = asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  const Model = type === 'service' ? Service : Product;
  const ownerField = type === 'service' ? 'provider' : 'seller';
  const listing = await approveListing(Model, id, ownerField);
  if (!listing) throw new ApiError(404, 'Listing not found');
  return new ApiResponse(200, 'Listing approved', listing).send(res);
});

const rejectListingHandler = asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  const Model = type === 'service' ? Service : Product;
  const ownerField = type === 'service' ? 'provider' : 'seller';
  const listing = await rejectListing(Model, id, ownerField, req.body.reason);
  if (!listing) throw new ApiError(404, 'Listing not found');
  return new ApiResponse(200, 'Listing rejected', listing).send(res);
});

const removeListingHandler = asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  const Model = type === 'service' ? Service : Product;
  const listing = await Model.findById(id);
  if (!listing) throw new ApiError(404, 'Listing not found');
  listing.status = LISTING_STATUS.REMOVED;
  await listing.save();
  return new ApiResponse(200, 'Listing removed').send(res);
});

// ---------- Reported content ----------
const listReports = asyncHandler(async (req, res) => {
  const { status = 'open' } = req.query;
  const reports = await Report.find({ status }).populate('reporter', 'name email').sort({ createdAt: -1 });
  return new ApiResponse(200, 'Reports fetched', reports).send(res);
});

const resolveReport = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id);
  if (!report) throw new ApiError(404, 'Report not found');
  report.status = req.body.status || 'resolved';
  report.resolutionNote = req.body.resolutionNote || '';
  await report.save();
  return new ApiResponse(200, 'Report updated', report).send(res);
});

module.exports = {
  getStats, listUsers, suspendUser, deleteUser, listPendingListings, listAllListings,
  approveListingHandler, rejectListingHandler, removeListingHandler, listReports, resolveReport,
};
