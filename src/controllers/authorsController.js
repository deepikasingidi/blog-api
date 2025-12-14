const { Author, Post } = require('../models');

exports.createAuthor = async (req, res) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json(author);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllAuthors = async (req, res) => {
  const authors = await Author.findAll();
  res.json(authors);
};

exports.getAuthorById = async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).json({ message: 'Author not found' });
  res.json(author);
};

exports.updateAuthor = async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).json({ message: 'Author not found' });

  await author.update(req.body);
  res.json(author);
};

exports.deleteAuthor = async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).json({ message: 'Author not found' });

  await author.destroy();
  res.status(204).send();
};

exports.getAuthorPosts = async (req, res) => {
  const author = await Author.findByPk(req.params.id, {
    include: { model: Post, as: 'posts' }
  });

  if (!author) return res.status(404).json({ message: 'Author not found' });
  res.json(author.posts);
};
