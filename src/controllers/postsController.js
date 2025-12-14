const { Post, Author } = require('../models');

exports.createPost = async (req, res) => {
  const { authorId } = req.body;

  const author = await Author.findByPk(authorId);
  if (!author) {
    return res.status(400).json({ message: 'Invalid authorId' });
  }

  const post = await Post.create(req.body);
  res.status(201).json(post);
};

exports.getAllPosts = async (req, res) => {
  const where = {};
  if (req.query.author_id) {
    where.authorId = req.query.author_id;
  }

  const posts = await Post.findAll({
    where,
    include: { model: Author, as: 'author', attributes: ['name', 'email'] }
  });

  res.json(posts);
};

exports.getPostById = async (req, res) => {
  const post = await Post.findByPk(req.params.id, {
    include: { model: Author, as: 'author', attributes: ['name', 'email'] }
  });

  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
};

exports.updatePost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });

  await post.update(req.body);
  res.json(post);
};

exports.deletePost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });

  await post.destroy();
  res.status(204).send();
};
