const Notification = require('../models/Notification');

let ioInstance = null;
// Called once from server.js after the socket.io server is created so this
// service can push realtime events without a circular import at load time.
const attachIO = (io) => { ioInstance = io; };

const createNotification = async ({ userId, type, message, link = '' }) => {
  const notification = await Notification.create({ user: userId, type, message, link });
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('notification:new', notification);
  }
  return notification;
};

module.exports = { createNotification, attachIO };
