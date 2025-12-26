import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment from .env.local
dotenv.config({ path: '.env.local' });

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('❌ MONGODB_URI is missing in .env.local');
  process.exit(1);
}

(async () => {
  try {
    const start = Date.now();
    const conn = await mongoose.connect(uri, { bufferCommands: false });
    const ms = Date.now() - start;
    console.log(`✅ MongoDB connected: ${conn.connection.name} (${conn.connection.host}) in ${ms}ms`);
    await mongoose.disconnect();
    console.log('🔌 Connection closed.');
    process.exit(0);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err?.message || err);
    process.exit(2);
  }
})();
