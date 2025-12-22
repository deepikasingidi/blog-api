const { validationResult } = require("express-validator");
const authorsService = require("../services/authorsService");

exports.createAuthor = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const author = await authorsService.createAuthor(req.body);
    res.status(201).json(author);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAllAuthors = async (req, res) => {
  const authors = await authorsService.getAllAuthors();
  res.json(authors);
};

exports.getAuthorById = async (req, res) => {
  const author = await authorsService.getAuthorById(req.params.id);
  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }
  res.json(author);
};

exports.updateAuthor = async (req, res) => {
  try {
    const author = await authorsService.updateAuthor(req.params.id, req.body);
    res.json(author);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    await authorsService.deleteAuthor(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

exports.getAuthorPosts = async (req, res) => {
  const posts = await authorsService.getAuthorPosts(req.params.id);
  if (!posts) {
    return res.status(404).json({ message: "Author not found" });
  }
  res.json(posts);
};
