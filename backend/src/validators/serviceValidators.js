const { body } = require('express-validator');
const { SERVICE_CATEGORIES } = require('../config/constants');

const serviceRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 3000 }),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('priceType').optional().isIn(['fixed', 'hourly']),
  body('category').isIn(SERVICE_CATEGORIES).withMessage('Invalid category'),
  body('deliveryTimeDays').isInt({ min: 0 }).withMessage('Delivery time must be a non-negative integer'),
];

module.exports = { serviceRules };
