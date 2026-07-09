const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/userController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { updateProfileRules } = require('../validators/userValidators');

router.get('/dashboard', protect, ctrl.getMyDashboard);
router.put('/me', protect, updateProfileRules, validate, ctrl.updateMyProfile);
router.put('/me/password', protect, ctrl.changePassword);
router.get('/:id', ctrl.getUserProfile);

module.exports = router;
