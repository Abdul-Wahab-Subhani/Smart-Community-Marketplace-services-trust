const { body } = require('express-validator');
const { BOOKING_STATUS } = require('../config/constants');

const createBookingRules = [
  body('serviceId').isMongoId().withMessage('A valid serviceId is required'),
  body('preferredDate').isISO8601().withMessage('A valid preferredDate is required'),
  body('preferredTime').trim().notEmpty().withMessage('Preferred time is required'),
  body('notes').optional().trim().isLength({ max: 1000 }),
];

const updateBookingStatusRules = [
  body('status').isIn(Object.values(BOOKING_STATUS)).withMessage('Invalid status value'),
];

module.exports = { createBookingRules, updateBookingStatusRules };
