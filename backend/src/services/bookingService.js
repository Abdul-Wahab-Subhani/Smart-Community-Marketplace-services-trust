const Booking = require('../models/Booking');
const Service = require('../models/Service');
const ApiError = require('../utils/ApiError');
const { BOOKING_STATUS, NOTIFICATION_TYPES, LISTING_STATUS } = require('../config/constants');
const { createNotification } = require('./notificationService');

const createBooking = async ({ serviceId, buyerId, preferredDate, preferredTime, notes }) => {
  const service = await Service.findById(serviceId);
  if (!service || service.status !== LISTING_STATUS.ACTIVE) {
    throw new ApiError(404, 'Service not found or is not currently active');
  }
  if (String(service.provider) === String(buyerId)) {
    throw new ApiError(400, 'You cannot book your own service');
  }

  const booking = await Booking.create({
    service: serviceId,
    buyer: buyerId,
    provider: service.provider,
    preferredDate,
    preferredTime,
    notes,
    priceAtBooking: service.price,
    statusHistory: [{ status: BOOKING_STATUS.PENDING, note: 'Booking requested' }],
  });

  await createNotification({
    userId: service.provider,
    type: NOTIFICATION_TYPES.BOOKING_REQUEST,
    message: `New booking request for "${service.title}"`,
    link: `/bookings/${booking._id}`,
  });

  return booking;
};

const updateBookingStatus = async ({ bookingId, actorId, actorRole, newStatus, note = '' }) => {
  const booking = await Booking.findById(bookingId).populate('service', 'title');
  if (!booking) throw new ApiError(404, 'Booking not found');

  const isProvider = String(booking.provider) === String(actorId);
  const isBuyer = String(booking.buyer) === String(actorId);
  if (!isProvider && !isBuyer && actorRole !== 'admin') {
    throw new ApiError(403, 'You are not authorized to update this booking');
  }

  const allowedTransitions = {
    [BOOKING_STATUS.PENDING]: {
      provider: [BOOKING_STATUS.ACCEPTED, BOOKING_STATUS.REJECTED],
      buyer: [BOOKING_STATUS.CANCELLED],
    },
    [BOOKING_STATUS.ACCEPTED]: {
      provider: [BOOKING_STATUS.COMPLETED],
      buyer: [BOOKING_STATUS.CANCELLED],
    },
  };

  const actingAs = isProvider ? 'provider' : 'buyer';
  const currentTransitions = allowedTransitions[booking.status];
  const allowed = actorRole === 'admin' || (currentTransitions && currentTransitions[actingAs]?.includes(newStatus));

  if (!allowed) {
    throw new ApiError(400, `Cannot move booking from "${booking.status}" to "${newStatus}"`);
  }

  booking.status = newStatus;
  booking.statusHistory.push({ status: newStatus, note });
  await booking.save();

  const notifyUserId = isProvider ? booking.buyer : booking.provider;
  await createNotification({
    userId: notifyUserId,
    type: NOTIFICATION_TYPES.BOOKING_STATUS,
    message: `Booking for "${booking.service.title}" is now "${newStatus}"`,
    link: `/bookings/${booking._id}`,
  });

  return booking;
};

module.exports = { createBooking, updateBookingStatus };
