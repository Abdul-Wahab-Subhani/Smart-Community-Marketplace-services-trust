const { body } = require('express-validator');

const updateProfileRules = [
  body('name').optional().trim().isLength({ min: 2, max: 80 }),
  body('bio').optional().trim().isLength({ max: 600 }),
  body('phone').optional().trim().isLength({ max: 30 }),
  body('skills').optional().isArray().withMessage('Skills must be an array of strings'),
  body('location.city').optional().trim(),
  body('location.country').optional().trim(),
];

module.exports = { updateProfileRules };
