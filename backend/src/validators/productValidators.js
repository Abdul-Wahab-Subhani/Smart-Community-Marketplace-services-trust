const { body } = require('express-validator');
const { PRODUCT_CATEGORIES } = require('../config/constants');

const productRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 3000 }),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').isIn(PRODUCT_CATEGORIES).withMessage('Invalid category'),
  body('condition').optional().isIn(['new', 'used-like-new', 'used-good', 'used-fair']),
];

module.exports = { productRules };
