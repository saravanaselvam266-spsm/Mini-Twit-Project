import User from "../models/User.js";
import Follower from "../models/Follower.js";
import Following from "../models/Following.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const getAllUsers = async () => {
  return await User.find().select("-password");
};

export const registerUser = async (userData) => {
  const { name, handle, email, password } = userData;

  // Check if user exists
  const userExists = await User.findOne({
    $or: [{ email }, { handle }],
  });

  if (userExists) {
    throw new Error("User already exists");
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create user
  try {
    const user = await User.create({
      name,
      handle,
      email,
      password: hashedPassword,
    });

    console.log(`👤 New user created: ${user.handle}`);

     return {
      _id: user._id,
      name: user.name,
      handle: user.handle,
      email: user.email,
      avatar: user.avatar,
      bio: user.bio,
      followers: 0,
      following: 0,
      likedPosts: [],
      token: generateToken(user._id),
    };
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      throw new Error(
        `${field.charAt(0).toUpperCase() + field.slice(1)} is already taken`,
      );
    }
    throw error;
  }
};

export const loginUser = async (identifier, password) => {
  // Find user by email OR handle
  const user = await User.findOne({
    $or: [{ email: identifier }, { handle: identifier }],
  });

  if (user && (await bcrypt.compare(password, user.password))) {
    return {
      _id: user._id,
      name: user.name,
      handle: user.handle,
      email: user.email,
      avatar: user.avatar,
      bio: user.bio,
      followers: user.followers,
      following: user.following,
      likedPosts: user.likedPosts,
      token: generateToken(user._id),
    };
  } else {
    throw new Error("Invalid credentials");
  }
};

export const updateUserProfile = async (userId, updateData) => {
  const user = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
  }).select("-password");
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "fallback_secret", {
    expiresIn: "30d",
  });
};

export const toggleFollowUser = async (targetUserId, currentUserId) => {
  const targetUser = await User.findById(targetUserId);
  const currentUser = await User.findById(currentUserId);

  if (!targetUser || !currentUser) {
    throw new Error("User not found");
  }

  // Check if already following using the Following model
  const existingFollow = await Following.findOne({
    userId: currentUserId,
    followingId: targetUserId,
  });

  if (existingFollow) {
    // Unfollow
    await Following.deleteOne({ _id: existingFollow._id });
    await Follower.deleteOne({ userId: targetUserId, followerId: currentUserId });

    // Decrement counts
    currentUser.following = Math.max(0, currentUser.following - 1);
    targetUser.followers = Math.max(0, targetUser.followers - 1);
  } else {
    // Follow
    await Following.create({ userId: currentUserId, followingId: targetUserId });
    await Follower.create({ userId: targetUserId, followerId: currentUserId });

    // Increment counts
    currentUser.following += 1;
    targetUser.followers += 1;
  }

  await currentUser.save();
  await targetUser.save();

  return existingFollow ? "Unfollowed successfully" : "Followed successfully";
};

export const getFollowers = async (userId) => {
  const followers = await Follower.find({ userId }).populate("followerId", "name handle avatar bio");
  return followers.map(f => f.followerId);
};

export const getFollowing = async (userId) => {
  const following = await Following.find({ userId }).populate("followingId", "name handle avatar bio");
  return following.map(f => f.followingId);
};

export const checkIsFollowing = async (userId, targetId) => {
  const follow = await Following.findOne({ userId, followingId: targetId });
  return !!follow;
};
