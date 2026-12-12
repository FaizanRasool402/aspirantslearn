import mongoose from 'mongoose';
import path from 'path';
import fs from 'fs';

// Connects to MONGO_URI. If it's not set (local demo), starts a local
// MongoDB via mongodb-memory-server that saves data to server/.localdb
export async function connectDB() {
  let uri = process.env.MONGO_URI;
  if (!uri) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    const dbPath = path.resolve('.localdb');
    fs.mkdirSync(dbPath, { recursive: true });
    const mongod = await MongoMemoryServer.create({
      instance: { dbPath, storageEngine: 'wiredTiger', port: 27031 },
    });
    uri = mongod.getUri('aspirant');
    console.log('⚠  MONGO_URI not set - using local MongoDB at', dbPath);
  }
  await mongoose.connect(uri);
  console.log('✓ MongoDB connected');
}
