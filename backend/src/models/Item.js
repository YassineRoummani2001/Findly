const mongoose = require('mongoose');

const CATEGORIES = [
  'phone',
  'wallet',
  'keys',
  'bag',
  'electronics',
  'jewelry',
  'documents',
  'clothing',
  'pet',
  'other',
];

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['lost', 'found'],
      required: [true, 'Item type (lost/found) is required'],
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      enum: CATEGORIES,
      required: [true, 'Category is required'],
    },
    images: [
      {
        url: { type: String, required: true },
        publicId: String, // Cloudinary public_id for deletion
      },
    ],
    location: {
      address: { type: String, required: [true, 'Location address is required'] },
      city: String,
      country: String,
      coordinates: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], required: true }, // [lng, lat]
      },
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['active', 'resolved', 'expired'],
      default: 'active',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // AI matching
    aiEmbedding: {
      type: [Number], // Vector embedding from AI model
      select: false,  // Don't return in regular queries
    },
    aiMatchScore: { type: Number, default: 0 },
    matchedWith: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },

    // Engagement
    viewsCount: { type: Number, default: 0 },
    savedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

    // Expiry (auto-expire after 30 days)
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  },
  { timestamps: true }
);

// Geospatial index for nearby searches
itemSchema.index({ 'location.coordinates': '2dsphere' });
// Text search index
itemSchema.index({ title: 'text', description: 'text' });
// Status + date composite index
itemSchema.index({ status: 1, createdAt: -1 });
// TTL index for auto-expiry
itemSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Item', itemSchema);
