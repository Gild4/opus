const fs = require('fs');
const mongoose = require('mongoose');

const envPath = './.env.local';
let MONGODB_URI;
if (fs.existsSync(envPath)) {
  const env = fs.readFileSync(envPath, 'utf8');
  env.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const [key, ...rest] = trimmed.split('=');
    const value = rest.join('=').trim();
    if (key === 'MONGODB_URI') MONGODB_URI = value;
  });
}

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI');
  process.exit(1);
}

const storeSchema = new mongoose.Schema({ name: String });
const productSchema = new mongoose.Schema({ name: String, storeId: mongoose.Schema.Types.ObjectId });
const Store = mongoose.model('CheckStore', storeSchema);
const Product = mongoose.model('CheckProduct', productSchema);

async function main() {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  const store = await Store.findOne({ name: 'Green Valley Grocery' });
  const count = await Product.countDocuments({});
  console.log('store exists:', !!store, 'product count:', count);
  if (store) {
    const products = await Product.find({ storeId: store._id }).limit(5).lean();
    console.log('sample products:', products.map((p) => p.name));
  }
  await mongoose.disconnect();
}
main().catch((err) => { console.error(err); process.exit(1); });
