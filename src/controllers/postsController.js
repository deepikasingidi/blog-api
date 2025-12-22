const { validationResult } = require("express-validator");
const postsService = require("../services/postsService");

exports.createPost = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const post = await postsService.createPost(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAllPosts = async (req, res) => {
  const posts = await postsService.getAllPosts(req.query.author_id);
  res.json(posts);
};

exports.getPostById = async (req, res) => {
  const post = await postsService.getPostById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
};

exports.updatePost = async (req, res) => {
  try {
    const post = await postsService.updatePost(req.params.id, req.body);
    res.json(post);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    await postsService.deletePost(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
