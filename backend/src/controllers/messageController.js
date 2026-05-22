const Conversation = require('../models/Conversation');
const Notification = require('../models/Notification');

// ─── GET /api/messages ─────────────────────────────────────────────────────────
// Get all conversations for the current user
exports.getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ participants: req.user._id })
      .populate('participants', 'name avatar')
      .populate('item', 'title category type images')
      .sort({ updatedAt: -1 })
      .lean();

    // Attach unread count for each conversation
    const withUnread = conversations.map((c) => ({
      ...c,
      unread: c.unreadCounts?.[req.user._id.toString()] || 0,
    }));

    res.status(200).json({ success: true, conversations: withUnread });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/messages/:conversationId ────────────────────────────────────────
exports.getMessages = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.conversationId,
      participants: req.user._id,
    })
      .populate('messages.sender', 'name avatar')
      .populate('participants', 'name avatar')
      .populate('item', 'title category type');

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found.' });
    }

    // Mark all messages as read
    conversation.messages.forEach((msg) => {
      // msg.sender is populated, so it is an object
      const senderId = msg.sender._id ? msg.sender._id.toString() : msg.sender.toString();
      if (senderId !== req.user._id.toString() && !msg.read) {
        msg.read = true;
        msg.readAt = new Date();
      }
    });
    conversation.unreadCounts.set(req.user._id.toString(), 0);
    await conversation.save();

    res.status(200).json({ success: true, conversation });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/messages ────────────────────────────────────────────────────────
// Create or get a conversation, then send first message
exports.startConversation = async (req, res, next) => {
  try {
    const { recipientId, itemId, text } = req.body;

    // Find or create conversation
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, recipientId] },
      item: itemId,
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, recipientId],
        item: itemId,
        messages: [],
        unreadCounts: { [recipientId]: 0, [req.user._id]: 0 },
      });
    }

    // Add message
    const message = {
      sender: req.user._id,
      text,
      read: false,
    };
    conversation.messages.push(message);
    conversation.lastMessage = { text, sender: req.user._id, createdAt: new Date() };

    // Increment unread for recipient
    const currentUnread = conversation.unreadCounts.get(recipientId) || 0;
    conversation.unreadCounts.set(recipientId, currentUnread + 1);

    await conversation.save();

    // Create notification for recipient
    await Notification.create({
      recipient: recipientId,
      type: 'contact',
      title: 'Someone contacted you',
      body: `${req.user.name} sent you a message about an item.`,
      data: { conversationId: conversation._id },
    });

    // Prepare message for client with sender details
    const populatedMessage = {
      ...message,
      _id: conversation.messages[conversation.messages.length - 1]._id,
      createdAt: conversation.messages[conversation.messages.length - 1].createdAt,
      sender: {
        _id: req.user._id,
        name: req.user.name,
        avatar: req.user.avatar,
      }
    };

    // Emit via socket.io (handled in server.js)
    req.app.get('io')?.to(recipientId.toString()).emit('new_message', {
      conversationId: conversation._id,
      message: populatedMessage,
    });

    res.status(200).json({ success: true, conversation });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/messages/:conversationId ────────────────────────────────────────
// Send message in existing conversation
exports.sendMessage = async (req, res, next) => {
  try {
    const { text } = req.body;
    const conversation = await Conversation.findOne({
      _id: req.params.conversationId,
      participants: req.user._id,
    });

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found.' });
    }

    const message = { sender: req.user._id, text, read: false };
    conversation.messages.push(message);
    conversation.lastMessage = { text, sender: req.user._id, createdAt: new Date() };

    // Increment unread for the other participant
    const recipientId = conversation.participants
      .find((p) => p.toString() !== req.user._id.toString())
      ?.toString();

    if (recipientId) {
      const currentUnread = conversation.unreadCounts.get(recipientId) || 0;
      conversation.unreadCounts.set(recipientId, currentUnread + 1);
    }

    await conversation.save();

    // Prepare message for client with sender details populated
    const populatedMessage = {
      ...message,
      _id: conversation.messages[conversation.messages.length - 1]._id,
      createdAt: conversation.messages[conversation.messages.length - 1].createdAt,
      sender: {
        _id: req.user._id,
        name: req.user.name,
        avatar: req.user.avatar,
      }
    };

    // Real-time emit
    req.app.get('io')?.to(recipientId).emit('new_message', {
      conversationId: conversation._id,
      message: populatedMessage,
    });

    res.status(200).json({ success: true, message: populatedMessage });
  } catch (error) {
    next(error);
  }
};
