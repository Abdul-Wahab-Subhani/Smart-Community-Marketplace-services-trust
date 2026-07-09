const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');
const validate = require('../middlewares/validate');
const { protect } = require('../middlewares/auth');
const {
  registerRules, loginRules, forgotPasswordRules, resetPasswordRules,
} = require('../validators/authValidators');

router.post('/register', registerRules, validate, ctrl.register);
router.post('/login', loginRules, validate, ctrl.login);
router.post('/logout', protect, ctrl.logout);
router.get('/me', protect, ctrl.getMe);
router.post('/forgot-password', forgotPasswordRules, validate, ctrl.forgotPassword);
router.post('/reset-password/:token', resetPasswordRules, validate, ctrl.resetPassword);

module.exports = router;
