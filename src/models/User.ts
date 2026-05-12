import mongoose, { Schema } from 'mongoose';
import bcryptjs from 'bcryptjs';

const addressSchema = new Schema({
  label: String,
  street: String,
  city: String,
  area: String,
  coordinates: {
    lat: Number,
    lng: Number,
  },
  isDefault: Boolean,
});

const userSchema = new Schema({
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    select: false,
  },
  name: {
    type: String,
    required: [true, 'Please provide a name'],
  },
  phone: {
    type: String,
    required: true,
  },
  address: String,
  city: {
    type: String,
    default: 'Nairobi',
  },
  area: {
    type: String,
    default: 'South C',
  },
  role: {
    type: String,
    enum: ['customer', 'vendor', 'admin'],
    default: 'customer',
  },
  avatar: String,
  dateOfBirth: Date,
  isVerified: {
    type: Boolean,
    default: false,
  },
  savedAddresses: [addressSchema],
  preferredPaymentMethod: {
    type: String,
    enum: ['stripe', 'mpesa', 'cash'],
  },
  totalOrders: {
    type: Number,
    default: 0,
  },
  totalSpent: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcryptjs.genSalt(10);
  this.password = await bcryptjs.hash(this.password, salt);
  next();
});

export default mongoose.models.User || mongoose.model('User', userSchema);
