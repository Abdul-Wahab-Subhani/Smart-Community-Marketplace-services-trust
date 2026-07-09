const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const Notification = require('../models/Notification');

const listMyNotifications = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Number(limit));

  const [items, total, unreadCount] = await Promise.all([
    Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).skip((pageNum - 1) * limitNum).limit(limitNum),
    Notification.countDocuments({ user: req.user._id }),
    Notification.countDocuments({ user: req.user._id, isRead: false }),
  ]);

  return new ApiResponse(200, 'Notifications fetched', items, {
    total, page: pageNum, pages: Math.ceil(total / limitNum) || 1, unreadCount,
  }).send(res);
});

const markAsRead = asyncHandler(async (req, res) => {
  await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { isRead: true });
  return new ApiResponse(200, 'Notification marked as read').send(res);
});

const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
  return new ApiResponse(200, 'All notifications marked as read').send(res);
});

module.exports = { listMyNotifications, markAsRead, markAllAsRead };
