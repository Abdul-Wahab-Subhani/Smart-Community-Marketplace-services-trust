const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/notificationController');
const { protect } = require('../middlewares/auth');

router.get('/', protect, ctrl.listMyNotifications);
router.patch('/:id/read', protect, ctrl.markAsRead);
router.patch('/read-all', protect, ctrl.markAllAsRead);

module.exports = router;
