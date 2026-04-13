import * as postService from '../services/post.service.js';

export const getAllPosts = async (req, res) => {
  try {
    const posts = await postService.getAllPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPost = async (req, res) => {
  const { userId, content, image } = req.body;
  try {
    const newPost = await postService.createPost(userId, content, image);
    res.status(201).json(newPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const { currentUserId } = req.body;

    const updatedPost = await postService.toggleLikePost(postId, currentUserId);
    res.json(updatedPost);
  } catch (error) {
    if (error.message === 'Post not found') {
      return res.status(404).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await postService.deletePost(id);
    res.json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const updatedPost = await postService.updatePost(id, content);
    res.json(updatedPost);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
