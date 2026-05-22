const express = require('express');
const {
  getConversations,
  getMessages,
  startConversation,
  sendMessage,
} = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All message routes require auth

router.get('/', getConversations);                         // GET  /api/messages
router.post('/', startConversation);                       // POST /api/messages
router.get('/:conversationId', getMessages);               // GET  /api/messages/:id
router.post('/:conversationId', sendMessage);              // POST /api/messages/:id

module.exports = router;
