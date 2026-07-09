const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const Product = require('../models/Product');
const Favorite = require('../models/Favorite');
const { LISTING_STATUS } = require('../config/constants');

const createProduct = asyncHandler(async (req, res) => {
  const { getFileUrl } = require('../middlewares/upload');
  const images = (req.files || []).map(getFileUrl);
  const product = await Product.create({ ...req.body, seller: req.user._id, images });
  return new ApiResponse(201, 'Product listing created and pending admin approval', { product }).send(res);
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  if (String(product.seller) !== String(req.user._id) && req.user.role !== 'admin') {
    throw new ApiError(403, 'You can only edit your own listings');
  }

  const { getFileUrl: _getFileUrl2 } = require('../middlewares/upload');
  const newImages = (req.files || []).map(_getFileUrl2);
  const fields = ['title', 'description', 'price', 'category', 'condition', 'location'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) product[f] = req.body[f];
  });
  if (newImages.length) product.images = [...product.images, ...newImages];
  // Editing sends it back to pending review to keep moderation meaningful.
  product.status = LISTING_STATUS.PENDING;
  await product.save();

  return new ApiResponse(200, 'Product updated and resubmitted for approval', { product }).send(res);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  if (String(product.seller) !== String(req.user._id) && req.user.role !== 'admin') {
    throw new ApiError(403, 'You can only delete your own listings');
  }
  await product.deleteOne();
  return new ApiResponse(200, 'Product listing deleted').send(res);
});

const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('seller', 'name avatar ratingAvg ratingCount location');
  if (!product) throw new ApiError(404, 'Product not found');
  product.viewsCount += 1;
  await product.save();

  let isFavorited = false;
  if (req.user) {
    isFavorited = !!(await Favorite.findOne({ user: req.user._id, targetType: 'Product', targetId: product._id }));
  }

  return new ApiResponse(200, 'Product fetched', { product, isFavorited }).send(res);
});

const listProducts = asyncHandler(async (req, res) => {
  const {
    keyword, category, minPrice, maxPrice, city, sort = 'latest', page = 1, limit = 12, mine, status,
  } = req.query;

  const filter = {};

  if (req.user && String(mine) === 'true') {
    filter.seller = req.user._id;
    if (status) filter.status = status;
  } else {
    filter.status = LISTING_STATUS.ACTIVE;
  }

  if (keyword) filter.$text = { $search: keyword };
  if (category) filter.category = category;
  if (city) filter['location.city'] = new RegExp(city, 'i');
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const sortMap = {
    latest: { createdAt: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
  };

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Number(limit));

  const [items, total] = await Promise.all([
    Product.find(filter)
      .populate('seller', 'name avatar ratingAvg')
      .sort(sortMap[sort] || sortMap.latest)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Product.countDocuments(filter),
  ]);

  return new ApiResponse(200, 'Products fetched', items, {
    total, page: pageNum, pages: Math.ceil(total / limitNum) || 1, limit: limitNum,
  }).send(res);
});

module.exports = { createProduct, updateProduct, deleteProduct, getProduct, listProducts };
