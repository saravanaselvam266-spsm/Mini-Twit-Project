import express from "express";
import * as userController from "../controllers/user.controller.js";

const router = express.Router();

// Register User
router.post("/signup", userController.registerUser);

// Login User
router.post("/login", userController.loginUser);

// Get all users (for Explore page)
router.get("/", userController.getAllUsers);

// Follow / Unfollow User
router.post("/:id/follow", userController.followUser);

// Get Followers/Following lists
router.get("/:id/followers", userController.getFollowers);
router.get("/:id/following", userController.getFollowing);

// Update Profile
router.put("/:id", userController.updateProfile);

export default router;
