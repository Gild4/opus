import mongoose, { Schema } from 'mongoose';

const productSchema = new Schema({
  storeId: {
    type: Schema.Types.ObjectId,
    ref: 'Store',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
  },
  description: String,
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
  },
  discountPrice: Number,
  category: String,
  imageUrl: String,
  stock: {
    type: Number,
    required: true,
    default: 0,
  },
  isAvailable: {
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
  sku: String,
  expiryDate: Date,
  supplier: String,
  barcode: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Product || mongoose.model('Product', productSchema);
