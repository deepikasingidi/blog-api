const express = require("express");
const router = express.Router();

const authorsController = require("../controllers/authorsController");

// Create author
router.post("/", authorsController.createAuthor);

// Get all authors
router.get("/", authorsController.getAllAuthors);

// Get author by ID
router.get("/:id", authorsController.getAuthorById);

// Update author
router.put("/:id", authorsController.updateAuthor);

// Delete author
router.delete("/:id", authorsController.deleteAuthor);

// Get posts of an author
router.get("/:id/posts", authorsController.getAuthorPosts);

module.exports = router;
