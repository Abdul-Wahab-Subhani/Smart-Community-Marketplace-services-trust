const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/messageController');
const { protect } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.get('/conversations', protect, ctrl.listMyConversations);
router.post('/conversations', protect, ctrl.startConversation);
router.get('/conversations/:conversationId/messages', protect, ctrl.getMessages);
router.post('/messages', protect, upload.single('image'), ctrl.sendMessage);

module.exports = router;
