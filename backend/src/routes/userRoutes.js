const express = require('express');
const {
  getProfile,
  updateProfile,
  getSavedItems,
  getMyItems,
  getUserById,
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/profile', getProfile);         // GET /api/users/profile
router.put('/profile', updateProfile);      // PUT /api/users/profile
router.get('/saved', getSavedItems);        // GET /api/users/saved-items
router.get('/my-items', getMyItems);        // GET /api/users/my-items
router.get('/:id', getUserById);            // GET /api/users/:id (public profile)

module.exports = router;
