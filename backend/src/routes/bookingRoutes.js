const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/bookingController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { createBookingRules, updateBookingStatusRules } = require('../validators/bookingValidators');

router.get('/', protect, ctrl.listMyBookings);
router.get('/:id', protect, ctrl.getBooking);
router.post('/', protect, createBookingRules, validate, ctrl.createBooking);
router.patch('/:id/status', protect, updateBookingStatusRules, validate, ctrl.updateStatus);

module.exports = router;
