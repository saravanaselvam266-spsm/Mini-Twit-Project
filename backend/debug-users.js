import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const findUser = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mini-twit';
    await mongoose.connect(MONGODB_URI, {
       serverSelectionTimeoutMS: 5000,
       tlsAllowInvalidCertificates: true,
       family: 4,
    });
    console.log('✅ Connected');
    
    const users = await User.find({}, 'name handle email');
    console.log('--- ALL USERS ---');
    console.log(JSON.stringify(users, null, 2));
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err);
    process.exit(1);
  }
};

findUser();
