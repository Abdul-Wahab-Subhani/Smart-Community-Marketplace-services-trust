const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const Booking = require('../models/Booking');
const bookingService = require('../services/bookingService');

const createBooking = asyncHandler(async (req, res) => {
  const { serviceId, preferredDate, preferredTime, notes } = req.body;
  const booking = await bookingService.createBooking({
    serviceId, buyerId: req.user._id, preferredDate, preferredTime, notes,
  });
  return new ApiResponse(201, 'Booking request sent', { booking }).send(res);
});

const updateStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const booking = await bookingService.updateBookingStatus({
    bookingId: req.params.id, actorId: req.user._id, actorRole: req.user.role, newStatus: status, note,
  });
  return new ApiResponse(200, 'Booking status updated', { booking }).send(res);
});

const getBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('service', 'title price images')
    .populate('buyer', 'name avatar')
    .populate('provider', 'name avatar');
  if (!booking) throw new ApiError(404, 'Booking not found');

  const isParty = [String(booking.buyer._id), String(booking.provider._id)].includes(String(req.user._id));
  if (!isParty && req.user.role !== 'admin') throw new ApiError(403, 'You are not part of this booking');

  return new ApiResponse(200, 'Booking fetched', { booking }).send(res);
});

const listMyBookings = asyncHandler(async (req, res) => {
  const { role = 'buyer', status, page = 1, limit = 10 } = req.query;
  const filter = role === 'provider' ? { provider: req.user._id } : { buyer: req.user._id };
  if (status) filter.status = status;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Number(limit));

  const [items, total] = await Promise.all([
    Booking.find(filter)
      .populate('service', 'title price images')
      .populate('buyer', 'name avatar')
      .populate('provider', 'name avatar')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Booking.countDocuments(filter),
  ]);

  return new ApiResponse(200, 'Bookings fetched', items, {
    total, page: pageNum, pages: Math.ceil(total / limitNum) || 1, limit: limitNum,
  }).send(res);
});

module.exports = { createBooking, updateStatus, getBooking, listMyBookings };
