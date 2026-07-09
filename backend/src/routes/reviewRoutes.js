const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reviewController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { createReviewRules } = require('../validators/reviewValidators');

router.get('/:targetType/:targetId', ctrl.listReviewsForTarget);
router.post('/', protect, createReviewRules, validate, ctrl.createReview);
router.post('/:id/report', protect, ctrl.reportReview);

module.exports = router;
