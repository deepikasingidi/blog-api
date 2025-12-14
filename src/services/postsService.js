const { Post, Author } = require("../models");

const createPost = async (data) => {
  const author = await Author.findByPk(data.author_id);
  if (!author) return null;
  return await Post.create(data);
};

const getAllPosts = async (author_id) => {
  const where = author_id ? { author_id } : {};
  return await Post.findAll({
    where,
    include: {
      model: Author,
      as: "author",
      attributes: ["id", "name", "email"],
    },
  });
};

const getPostById = async (id) => {
  return await Post.findByPk(id, {
    include: {
      model: Author,
      as: "author",
      attributes: ["id", "name", "email"],
    },
  });
};

const updatePost = async (id, data) => {
  const post = await Post.findByPk(id);
  if (!post) return null;
  return await post.update(data);
};

const deletePost = async (id) => {
  const post = await Post.findByPk(id);
  if (!post) return null;
  await post.destroy();
  return true;
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
};
