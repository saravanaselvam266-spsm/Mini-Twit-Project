import Post from "../models/Post.js";
import User from "../models/User.js";

export const getAllPosts = async () => {
  return await Post.find()
    .populate("user", "name handle avatar")
    .sort({ createdAt: -1 });
};

export const createPost = async (userId, content, image) => {
  const newPost = new Post({ user: userId, content, image });
  await newPost.save();
  return await Post.findById(newPost._id).populate(
    "user",
    "name handle avatar",
  );
};

export const toggleLikePost = async (postId, currentUserId) => {
  const post = await Post.findById(postId);
  const user = await User.findById(currentUserId);
  
  if (!post || !user) {
    throw new Error("Post or User not found");
  }

  const isLiked = post.likes.includes(currentUserId);

  if (isLiked) {
    post.likes.pull(currentUserId); // Unlike from Post
    user.likedPosts.pull(postId);   // Remove from User profile
  } else {
    post.likes.push(currentUserId); // Like on Post
    user.likedPosts.push(postId);   // Add to User profile
  }

  await post.save();
  await user.save();
  return post;
};

export const deletePost = async (postId) => {
  const post = await Post.findByIdAndDelete(postId);
  if (!post) {
    throw new Error("Post not found");
  }
  return { message: "Post deleted successfully" };
};

export const updatePost = async (postId, content) => {
  const post = await Post.findByIdAndUpdate(
    postId,
    { content },
    { new: true },
  ).populate("user", "name handle avatar");
  if (!post) {
    throw new Error("Post not found");
  }
  return post;
};
