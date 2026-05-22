const Item = require('../models/Item');
const Notification = require('../models/Notification');
const { uploadToCloudinary } = require('../config/cloudinary');

// ─── GET /api/items ────────────────────────────────────────────────────────────
// Query params: lat, lng, radius (km), type, category, search, page, limit
exports.getItems = async (req, res, next) => {
  try {
    const {
      lat, lng,
      radius = 10,       // km
      type,
      category,
      search,
      status = 'active',
      page = 1,
      limit = 20,
    } = req.query;

    const filter = { status };
    if (type) filter.type = type;
    if (category) filter.category = category;

    // Full-text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Geospatial filter (nearby)
    if (lat && lng) {
      filter['location.coordinates'] = {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseInt(radius) * 1000, // meters
        },
      };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [items, total] = await Promise.all([
      Item.find(filter)
        .populate('owner', 'name avatar communityScore')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Item.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      items,
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/items/:id ────────────────────────────────────────────────────────
exports.getItem = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewsCount: 1 } },
      { new: true }
    ).populate('owner', 'name avatar communityScore isVerified');

    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found.' });
    }

    res.status(200).json({ success: true, item });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/items ───────────────────────────────────────────────────────────
exports.createItem = async (req, res, next) => {
  try {
    const { type, title, description, category, address, lat, lng, date } = req.body;

    // Upload images to Cloudinary
    const images = [];
    if (req.files?.length) {
      for (const file of req.files) {
        const url = await uploadToCloudinary(file.buffer);
        images.push({ url });
      }
    }

    const item = await Item.create({
      type,
      title,
      description,
      category,
      images,
      location: {
        address,
        coordinates: {
          type: 'Point',
          coordinates: [parseFloat(lng), parseFloat(lat)],
        },
      },
      date: date ? new Date(date) : new Date(),
      owner: req.user._id,
    });

    // Increment user postsCount
    await req.user.updateOne({ $inc: { postsCount: 1 } });

    // TODO: Trigger AI matching job

    res.status(201).json({ success: true, item });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/items/:id ────────────────────────────────────────────────────────
exports.updateItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });

    // Only owner can update
    if (item.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this item.' });
    }

    const updated = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, item: updated });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/items/:id ─────────────────────────────────────────────────────
exports.deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });

    if (item.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    await item.deleteOne();
    await req.user.updateOne({ $inc: { postsCount: -1 } });

    res.status(200).json({ success: true, message: 'Item deleted.' });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/items/:id/save ──────────────────────────────────────────────────
exports.toggleSaveItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });

    const userId = req.user._id;
    const isSaved = item.savedBy.includes(userId);

    if (isSaved) {
      item.savedBy.pull(userId);
      await req.user.updateOne({ $pull: { savedItems: item._id } });
    } else {
      item.savedBy.push(userId);
      await req.user.updateOne({ $addToSet: { savedItems: item._id } });
    }
    await item.save();

    res.status(200).json({ success: true, saved: !isSaved });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/items/ai-matches ─────────────────────────────────────────────────
// Returns AI-matched items for a given item ID
exports.getAIMatches = async (req, res, next) => {
  try {
    const { itemId, limit = 5 } = req.query;
    const sourceItem = await Item.findById(itemId);
    if (!sourceItem) return res.status(404).json({ success: false, message: 'Item not found.' });

    // Simple matching: same category, opposite type, nearby
    const oppositeType = sourceItem.type === 'lost' ? 'found' : 'lost';

    const matches = await Item.find({
      status: 'active',
      type: oppositeType,
      category: sourceItem.category,
      'location.coordinates': {
        $near: {
          $geometry: sourceItem.location.coordinates,
          $maxDistance: 20000, // 20km
        },
      },
    })
      .populate('owner', 'name avatar')
      .limit(parseInt(limit))
      .lean();

    // Attach mock AI scores (replace with real ML scoring)
    const scored = matches.map((m, i) => ({
      ...m,
      aiMatchScore: Math.max(95 - i * 10, 50),
      matchReason: 'Same category & nearby location',
    }));

    res.status(200).json({ success: true, matches: scored });
  } catch (error) {
    next(error);
  }
};
