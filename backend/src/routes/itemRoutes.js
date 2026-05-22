const express = require('express');
const {
  getItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
  toggleSaveItem,
  getAIMatches,
} = require('../controllers/itemController');
const { protect, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// ── Public routes ─────────────────────────────────────────────────────────────
router.get('/', optionalAuth, getItems);          // GET /api/items
router.get('/ai-matches', protect, getAIMatches); // GET /api/items/ai-matches?itemId=...
router.get('/:id', optionalAuth, getItem);        // GET /api/items/:id

// ── Protected routes ──────────────────────────────────────────────────────────
router.use(protect);
router.post('/', upload.array('images', 6), createItem); // POST /api/items
router.put('/:id', updateItem);                          // PUT /api/items/:id
router.delete('/:id', deleteItem);                       // DELETE /api/items/:id
router.post('/:id/save', toggleSaveItem);                // POST /api/items/:id/save

module.exports = router;
