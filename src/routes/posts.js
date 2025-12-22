const express = require("express");
const router = express.Router();

const postsController = require("../controllers/postsController");

// Create post
router.post("/", postsController.createPost);

// Get all posts
router.get("/", postsController.getAllPosts);

// Get post by ID
router.get("/:id", postsController.getPostById);

// Update post
router.put("/:id", postsController.updatePost);

// Delete post
router.delete("/:id", postsController.deletePost);

module.exports = router;
