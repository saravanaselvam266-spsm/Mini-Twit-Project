import mongoose from 'mongoose';

const followerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  followerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

// Ensure a user can't follow the same person twice
followerSchema.index({ userId: 1, followerId: 1 }, { unique: true });

export default mongoose.model('Follower', followerSchema);
