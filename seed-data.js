process.stdout.write('seed script starting\n');
const fs = require('fs');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const envPath = './.env.local';
let MONGODB_URI;

if (fs.existsSync(envPath)) {
  const env = fs.readFileSync(envPath, 'utf8');
  env.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const [key, ...rest] = trimmed.split('=');
    const value = rest.join('=').trim();
    if (key === 'MONGODB_URI') {
      MONGODB_URI = value;
    }
  });
}

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI in .env.local');
  process.exit(1);
}

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  address: String,
  role: { type: String, enum: ['customer', 'vendor', 'admin'], default: 'customer' },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  description: String,
  address: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  category: { type: String, enum: ['grocery', 'food', 'pharmacy', 'electronics', 'clothing', 'other'], required: true },
  imageUrl: String,
  isActive: { type: Boolean, default: true },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  deliveryTime: Number,
  minimumOrder: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const productSchema = new mongoose.Schema({
  storeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true },
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  discountPrice: Number,
  category: String,
  imageUrl: String,
  stock: { type: Number, required: true, default: 0 },
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('SeedUser', userSchema);
const Store = mongoose.model('SeedStore', storeSchema);
const Product = mongoose.model('SeedProduct', productSchema);

async function seed() {
  await mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const vendorEmail = 'vendor@deliveryhub.test';
  const vendorPassword = 'VendorPass123!';
  const hashedPassword = await bcrypt.hash(vendorPassword, 10);

  const vendor = await User.findOneAndUpdate(
    { email: vendorEmail },
    {
      email: vendorEmail,
      password: hashedPassword,
      name: 'DeliveryHub Vendor',
      phone: '+1234567890',
      address: '123 Market Lane',
      role: 'vendor',
      isVerified: true,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const stores = [
    {
      name: 'Green Valley Grocery',
      description: 'Fresh produce, pantry staples, and local favorites.',
      address: '45 Green St, South C',
      phone: '+254700111222',
      email: 'info@greenvalleygroceries.co.ke',
      category: 'grocery',
      imageUrl: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80',
      isActive: true,
      rating: 4.8,
      deliveryTime: 25,
      minimumOrder: 200,
    },
    {
      name: "Mama's Kitchen", 
      description: 'Homestyle meals and quick eats made fresh daily.',
      address: '91 Umoja Road, South B',
      phone: '+254700333444',
      email: 'orders@mamakitchen.co.ke',
      category: 'food',
      imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
      isActive: true,
      rating: 4.9,
      deliveryTime: 30,
      minimumOrder: 300,
    },
    {
      name: 'City Care Pharmacy',
      description: 'Health essentials, wellness products, and over-the-counter care.',
      address: '11 Health Avenue, South C',
      phone: '+254700555666',
      email: 'support@citycarepharmacy.co.ke',
      category: 'pharmacy',
      imageUrl: 'https://images.unsplash.com/photo-1580281657521-1f0db2c61112?auto=format&fit=crop&w=900&q=80',
      isActive: true,
      rating: 4.7,
      deliveryTime: 20,
      minimumOrder: 150,
    },
  ];

  const createdStores = [];

  for (const storeData of stores) {
    const store = await Store.findOneAndUpdate(
      { name: storeData.name },
      { ...storeData, owner: vendor._id },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    createdStores.push(store);
  }

  const products = [
    {
      storeName: 'Green Valley Grocery',
      name: 'Organic Bananas',
      description: 'Sweet, ripe bananas sourced from local farms.',
      price: 120,
      discountPrice: 105,
      category: 'Fruits',
      imageUrl: 'https://images.unsplash.com/photo-1574226516831-e1dff420e8f8?auto=format&fit=crop&w=900&q=80',
      stock: 120,
    },
    {
      storeName: 'Green Valley Grocery',
      name: 'Fresh Almond Milk',
      description: 'Creamy almond milk, perfect for cereals and smoothies.',
      price: 250,
      discountPrice: 220,
      category: 'Dairy Alternatives',
      imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
      stock: 45,
    },
    {
      storeName: 'Green Valley Grocery',
      name: 'Spinach Bunch',
      description: 'Green, nutritious spinach ready for salads and stews.',
      price: 80,
      category: 'Vegetables',
      imageUrl: 'https://images.unsplash.com/photo-1524594154901-2d6f22f2a36f?auto=format&fit=crop&w=900&q=80',
      stock: 75,
    },
    {
      storeName: "Mama's Kitchen",
      name: 'Nyama Choma Platter',
      description: 'Grilled beef platter served with kachumbari and ugali.',
      price: 850,
      category: 'Meals',
      imageUrl: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80',
      stock: 30,
    },
    {
      storeName: "Mama's Kitchen",
      name: 'Vegetarian Wrap',
      description: 'Fresh vegetable wrap with hummus and spicy sauce.',
      price: 420,
      category: 'Meals',
      imageUrl: 'https://images.unsplash.com/photo-1511689988303-8aea44f49b1f?auto=format&fit=crop&w=900&q=80',
      stock: 20,
    },
    {
      storeName: "Mama's Kitchen",
      name: 'Chapati & Stew',
      description: 'Soft chapati served with savory beef stew.',
      price: 560,
      category: 'Meals',
      imageUrl: 'https://images.unsplash.com/photo-1546554137-f86b9593a0c0?auto=format&fit=crop&w=900&q=80',
      stock: 18,
    },
    {
      storeName: 'City Care Pharmacy',
      name: 'Vitamin C 500mg',
      description: 'Daily immunity support tablets, 30-count.',
      price: 380,
      category: 'Supplements',
      imageUrl: 'https://images.unsplash.com/photo-1580281657521-1f0db2c61112?auto=format&fit=crop&w=900&q=80',
      stock: 65,
    },
    {
      storeName: 'City Care Pharmacy',
      name: 'Hand Sanitizer 250ml',
      description: 'Alcohol-based sanitizer for quick hand hygiene.',
      price: 220,
      category: 'Personal Care',
      imageUrl: 'https://images.unsplash.com/photo-1585238342024-78b8fe5aa14e?auto=format&fit=crop&w=900&q=80',
      stock: 90,
    },
    {
      storeName: 'City Care Pharmacy',
      name: 'Cough Syrup',
      description: 'Soothing cough relief syrup for adults and children.',
      price: 450,
      category: 'Medicine',
      imageUrl: 'https://images.unsplash.com/photo-1580281657521-1f0db2c61112?auto=format&fit=crop&w=900&q=80',
      stock: 40,
    },
  ];

  for (const productData of products) {
    const store = createdStores.find((s) => s.name === productData.storeName);
    if (!store) continue;

    await Product.findOneAndUpdate(
      { storeId: store._id, name: productData.name },
      {
        storeId: store._id,
        name: productData.name,
        description: productData.description,
        price: productData.price,
        discountPrice: productData.discountPrice,
        category: productData.category,
        imageUrl: productData.imageUrl,
        stock: productData.stock,
        isAvailable: true,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  console.log('Seed complete. Added stores and products.');
  console.log('Vendor login:', vendorEmail, 'password:', vendorPassword);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
