const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const { createNotification } = require('../services/notificationService');
const { NOTIFICATION_TYPES } = require('../config/constants');

let ioInstance = null;
const attachIO = (io) => { ioInstance = io; };

const listMyConversations = asyncHandler(async (req, res) => {
  const conversations = await Conversation.find({ participants: req.user._id })
    .populate('participants', 'name avatar')
    .sort({ lastMessageAt: -1 });
  return new ApiResponse(200, 'Conversations fetched', conversations).send(res);
});

// Finds or creates the 1:1 conversation between the current user and recipientId.
const startConversation = asyncHandler(async (req, res) => {
  const { recipientId, relatedType, relatedId } = req.body;
  if (String(recipientId) === String(req.user._id)) throw new ApiError(400, 'Cannot start a conversation with yourself');

  let conversation = await Conversation.findOne({
    participants: { $all: [req.user._id, recipientId], $size: 2 },
  });

  if (!conversation) {
    conversation = await Conversation.create({
      participants: [req.user._id, recipientId],
      relatedType: relatedType || null,
      relatedId: relatedId || null,
    });
  }

  conversation = await conversation.populate('participants', 'name avatar');
  return new ApiResponse(200, 'Conversation ready', conversation).send(res);
});

const getMessages = asyncHandler(async (req, res) => {
  const { conversationId } = req.params;
  const conversation = await Conversation.findById(conversationId);
  if (!conversation) throw new ApiError(404, 'Conversation not found');
  if (!conversation.participants.map(String).includes(String(req.user._id))) {
    throw new ApiError(403, 'You are not part of this conversation');
  }

  const messages = await Message.find({ conversation: conversationId }).populate('sender', 'name avatar').sort({ createdAt: 1 });

  await Message.updateMany(
    { conversation: conversationId, sender: { $ne: req.user._id }, readBy: { $ne: req.user._id } },
    { $push: { readBy: req.user._id } }
  );

  return new ApiResponse(200, 'Messages fetched', messages).send(res);
});

const sendMessage = asyncHandler(async (req, res) => {
  const { conversationId, text } = req.body;
  const { getFileUrl } = require('../middlewares/upload');
  const image = getFileUrl(req.file);

  if (!text && !image) throw new ApiError(400, 'Message must include text or an image');

  const conversation = await Conversation.findById(conversationId);
  if (!conversation) throw new ApiError(404, 'Conversation not found');
  if (!conversation.participants.map(String).includes(String(req.user._id))) {
    throw new ApiError(403, 'You are not part of this conversation');
  }

  const message = await Message.create({
    conversation: conversationId, sender: req.user._id, text: text || '', image, readBy: [req.user._id],
  });
  const populated = await message.populate('sender', 'name avatar');

  conversation.lastMessage = text || '📷 Image';
  conversation.lastMessageAt = new Date();
  await conversation.save();

  const recipientId = conversation.participants.find((p) => String(p) !== String(req.user._id));

  if (ioInstance) {
    ioInstance.to(`conversation:${conversationId}`).emit('message:new', populated);
  }

  await createNotification({
    userId: recipientId,
    type: NOTIFICATION_TYPES.NEW_MESSAGE,
    message: `New message from ${req.user.name}`,
    link: `/messages/${conversationId}`,
  });

  return new ApiResponse(201, 'Message sent', populated).send(res);
});

module.exports = { listMyConversations, startConversation, getMessages, sendMessage, attachIO };
