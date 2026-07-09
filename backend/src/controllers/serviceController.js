const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const Service = require('../models/Service');
const Favorite = require('../models/Favorite');
const Review = require('../models/Review');
const { LISTING_STATUS } = require('../config/constants');

const createService = asyncHandler(async (req, res) => {
  const { getFileUrl } = require('../middlewares/upload');
  const portfolioImages = (req.files || []).map(getFileUrl);
  const service = await Service.create({ ...req.body, provider: req.user._id, portfolioImages });
  return new ApiResponse(201, 'Service listing created and pending admin approval', { service }).send(res);
});

const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');
  if (String(service.provider) !== String(req.user._id) && req.user.role !== 'admin') {
    throw new ApiError(403, 'You can only edit your own listings');
  }

  const { getFileUrl: _gfu2 } = require('../middlewares/upload');
  const newImages = (req.files || []).map(_gfu2);
  const fields = ['title', 'description', 'price', 'priceType', 'category', 'deliveryTimeDays', 'availability', 'location'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) service[f] = req.body[f];
  });
  if (newImages.length) service.portfolioImages = [...service.portfolioImages, ...newImages];
  service.status = LISTING_STATUS.PENDING;
  await service.save();

  return new ApiResponse(200, 'Service updated and resubmitted for approval', { service }).send(res);
});

const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');
  if (String(service.provider) !== String(req.user._id) && req.user.role !== 'admin') {
    throw new ApiError(403, 'You can only delete your own listings');
  }
  await service.deleteOne();
  return new ApiResponse(200, 'Service listing deleted').send(res);
});

const getService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id).populate('provider', 'name avatar ratingAvg ratingCount location bio skills');
  if (!service) throw new ApiError(404, 'Service not found');
  service.viewsCount += 1;
  await service.save();

  let isFavorited = false;
  if (req.user) {
    isFavorited = !!(await Favorite.findOne({ user: req.user._id, targetType: 'Service', targetId: service._id }));
  }

  const reviews = await Review.find({ targetType: 'Service', targetId: service._id })
    .populate('reviewer', 'name avatar')
    .sort({ createdAt: -1 });

  return new ApiResponse(200, 'Service fetched', { service, isFavorited, reviews }).send(res);
});

const listServices = asyncHandler(async (req, res) => {
  const {
    keyword, category, minPrice, maxPrice, city, minRating, sort = 'latest', page = 1, limit = 12, mine, status,
  } = req.query;

  const filter = {};

  if (req.user && String(mine) === 'true') {
    filter.provider = req.user._id;
    if (status) filter.status = status;
  } else {
    filter.status = LISTING_STATUS.ACTIVE;
  }

  if (keyword) filter.$text = { $search: keyword };
  if (category) filter.category = category;
  if (city) filter['location.city'] = new RegExp(city, 'i');
  if (minRating) filter.ratingAvg = { $gte: Number(minRating) };
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const sortMap = {
    latest: { createdAt: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating: { ratingAvg: -1 },
  };

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Number(limit));

  const [items, total] = await Promise.all([
    Service.find(filter)
      .populate('provider', 'name avatar ratingAvg')
      .sort(sortMap[sort] || sortMap.latest)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Service.countDocuments(filter),
  ]);

  return new ApiResponse(200, 'Services fetched', items, {
    total, page: pageNum, pages: Math.ceil(total / limitNum) || 1, limit: limitNum,
  }).send(res);
});

module.exports = { createService, updateService, deleteService, getService, listServices };
