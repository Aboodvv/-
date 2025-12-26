import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment from .env.local
dotenv.config({ path: '.env.local' });

const uri = process.env.MONGODB_URI;
const force = process.argv.includes('--force');

if (!uri) {
  console.error('❌ MONGODB_URI is missing in .env.local');
  process.exit(1);
}

// Define minimal schemas aligned with app models
const { Schema, model } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'vendor', 'admin'], default: 'user' },
  isVerified: { type: Boolean, default: true },
}, { timestamps: true });

const VendorSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  storeName: { type: String, required: true, unique: true, trim: true },
  storeDescription: { type: String },
  isApproved: { type: Boolean, default: true },
  rating: { type: Number, default: 4.5 },
  totalSales: { type: Number, default: 0 },
  commissionRate: { type: Number, default: 10 },
}, { timestamps: true });

const CategorySchema = new Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  description: { type: String },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const ProductSchema = new Schema({
  vendorId: { type: Schema.Types.ObjectId, ref: 'Vendor', required: true },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, default: 100, min: 0 },
  images: { type: [String], default: [] },
  tags: { type: [String], default: [] },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  soldCount: { type: Number, default: 0 },
}, { timestamps: true });

const User = model('User', UserSchema);
const Vendor = model('Vendor', VendorSchema);
const Category = model('Category', CategorySchema);
const Product = model('Product', ProductSchema);

async function seed() {
  const conn = await mongoose.connect(uri, { bufferCommands: false });
  console.log(`✅ Connected to ${conn.connection.name} at ${conn.connection.host}`);

  if (force) {
    console.log('⚠️  Force mode: purging collections...');
    await Promise.all([
      User.deleteMany({}),
      Vendor.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
    ]);
  }

  // Skip seeding if data exists and not force
  const [userCount, vendorCount, categoryCount, productCount] = await Promise.all([
    User.countDocuments(), Vendor.countDocuments(), Category.countDocuments(), Product.countDocuments()
  ]);

  if (!force && (userCount || vendorCount || categoryCount || productCount)) {
    console.log('ℹ️  Data already exists. Use --force to reseed.');
    await mongoose.disconnect();
    return;
  }

  // Create base user and vendor
  const user = await User.create({
    name: 'Demo Vendor',
    email: 'vendor@example.com',
    password: '$2a$10$QjibwDgkGd4sQk0jYdRh7u3h8CwYwB8H9vK2Lh6m9qNfKf7R1uP5C', // bcrypt hash for 'password'
    role: 'vendor',
    isVerified: true,
  });

  const vendor = await Vendor.create({
    userId: user._id,
    storeName: 'Demo Store',
    storeDescription: 'A demo vendor store for testing',
    isApproved: true,
  });

  // Categories
  const categories = await Category.insertMany([
    { name: 'Electronics', slug: 'electronics', description: 'Gadgets and devices' },
    { name: 'Fashion', slug: 'fashion', description: 'Clothing and accessories' },
  ]);

  // Products
  const products = await Product.insertMany([
    {
      vendorId: vendor._id,
      categoryId: categories[0]._id,
      name: 'Wireless Headphones',
      slug: 'wireless-headphones',
      description: 'High quality wireless headphones with noise cancellation.',
      price: 99.99,
      quantity: 200,
      images: ['/images/headphones.jpg'],
      tags: ['audio', 'wireless'],
    },
    {
      vendorId: vendor._id,
      categoryId: categories[1]._id,
      name: 'Classic T-Shirt',
      slug: 'classic-t-shirt',
      description: 'Comfortable cotton t-shirt available in multiple colors.',
      price: 19.99,
      quantity: 500,
      images: ['/images/tshirt.jpg'],
      tags: ['apparel', 'casual'],
    },
  ]);

  console.log(`✅ Seeded: users=${1}, vendors=${1}, categories=${categories.length}, products=${products.length}`);
  await mongoose.disconnect();
  console.log('🔌 Connection closed.');
}

seed().catch(async (err) => {
  console.error('❌ Seeding failed:', err?.message || err);
  try { await mongoose.disconnect(); } catch {}
  process.exit(2);
});
