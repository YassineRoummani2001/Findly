const express = require('express');
const {
  getNotifications,
  markRead,
  markAllRead,
  deleteNotification,
} = require('../controllers/notificationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getNotifications);              // GET    /api/notifications
router.put('/read-all', markAllRead);           // PUT    /api/notifications/read-all
router.put('/:id/read', markRead);              // PUT    /api/notifications/:id/read
router.delete('/:id', deleteNotification);      // DELETE /api/notifications/:id

module.exports = router;
