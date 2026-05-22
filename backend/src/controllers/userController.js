const User = require('../models/User');
const Item = require('../models/Item');

// ─── GET /api/users/profile ────────────────────────────────────────────────────
exports.getProfile = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};

// ─── PUT /api/users/profile ────────────────────────────────────────────────────
exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['name', 'avatar', 'location', 'notificationSettings', 'privacySettings', 'pushToken'];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/users/saved-items ───────────────────────────────────────────────
exports.getSavedItems = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'savedItems',
      populate: { path: 'owner', select: 'name avatar' },
    });
    res.status(200).json({ success: true, items: user.savedItems });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/users/my-items ──────────────────────────────────────────────────
exports.getMyItems = async (req, res, next) => {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;
    const filter = { owner: req.user._id };
    if (status) filter.status = status;
    if (type) filter.type = type;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [items, total] = await Promise.all([
      Item.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      Item.countDocuments(filter),
    ]);

    res.status(200).json({ success: true, items, total });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/users/:id ────────────────────────────────────────────────────────
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select(
      'name avatar communityScore postsCount foundCount returnedCount createdAt'
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};
