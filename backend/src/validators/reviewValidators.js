const { body } = require('express-validator');
const { TARGET_TYPES } = require('../config/constants');

const createReviewRules = [
  body('targetType').isIn(Object.values(TARGET_TYPES)).withMessage('Invalid target type'),
  body('targetId').isMongoId().withMessage('A valid targetId is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().notEmpty().withMessage('Comment is required').isLength({ max: 1000 }),
];

module.exports = { createReviewRules };
