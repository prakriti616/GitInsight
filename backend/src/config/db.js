import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/gitinsight-ai';
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 3000,
  });
  console.log('MongoDB connected');
}
