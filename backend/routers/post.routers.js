import express from 'express';
import * as postController from '../controllers/post.controller.js';

const router = express.Router();

// Get all posts (for Feed)
router.get('/', postController.getAllPosts);

// Create a new post
router.post('/', postController.createPost);

// Like / Unlike Post
router.post('/:id/like', postController.likePost);

// Update a post
router.put('/:id', postController.updatePost);

// Delete a post
router.delete('/:id', postController.deletePost);

export default router;
