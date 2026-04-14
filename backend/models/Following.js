import mongoose from 'mongoose';

const followingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  followingId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

// Ensure a user can't follow the same person twice
followingSchema.index({ userId: 1, followingId: 1 }, { unique: true });

export default mongoose.model('Following', followingSchema);
