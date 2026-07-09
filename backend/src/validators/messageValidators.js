const { body } = require('express-validator');

const sendMessageRules = [
  body('conversationId').optional().isMongoId(),
  body('recipientId').optional().isMongoId(),
  body('text').optional().trim().isLength({ max: 3000 }),
];

module.exports = { sendMessageRules };
