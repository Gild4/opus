import mongoose, { Schema } from 'mongoose';

const storeSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Please provide a store name'],
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  description: String,
  address: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    default: 'Nairobi',
  },
  area: {
    type: String,
    default: 'South C',
  },
  phone: {
    type: String,
    required: true,
  },
  email: String,
  category: {
    type: String,
    enum: ['grocery', 'food', 'pharmacy', 'electronics', 'clothing', 'other'],
    required: true,
  },
  imageUrl: String,
  isActive: {
    type: Boolean,
    default: true,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  deliveryTime: {
    type: Number,
    default: 30,
  },
  minimumOrder: {
    type: Number,
    default: 0,
  },
  operatingHours: {
    open: { type: String, default: '09:00' },
    close: { type: String, default: '21:00' },
  },
  coordinates: {
    lat: Number,
    lng: Number,
  },
  totalOrders: {
    type: Number,
    default: 0,
  },
  acceptedPayments: [String],
  businessLicense: String,
  verifiedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Store || mongoose.model('Store', storeSchema);
