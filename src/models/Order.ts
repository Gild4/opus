import mongoose, { Schema } from 'mongoose';

const orderSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  storeId: {
    type: Schema.Types.ObjectId,
    ref: 'Store',
    required: true,
  },
  items: [
    {
      productId: Schema.Types.ObjectId,
      storeName: String,
      name: String,
      quantity: Number,
      price: Number,
    },
  ],
  subtotal: {
    type: Number,
    required: true,
  },
  deliveryFee: {
    type: Number,
    default: 0,
  },
  discount: Number,
  total: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'on-way', 'delivered', 'cancelled'],
    default: 'pending',
  },
  deliveryAddress: {
    street: String,
    city: String,
    area: String,
    coordinates: {
      lat: Number,
      lng: Number,
    },
  },
  paymentMethod: {
    type: String,
    enum: ['stripe', 'mpesa', 'cash'],
    required: true,
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  estimatedDelivery: Date,
  actualDelivery: Date,
  driverId: Schema.Types.ObjectId,
  notes: String,
  tip: {
    type: Number,
    default: 0,
  },
  rating: Number,
  reviewText: String,
  trackingUrl: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Order || mongoose.model('Order', orderSchema);
