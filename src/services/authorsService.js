const { Author, Post } = require("../models");

const createAuthor = async (data) => {
  return await Author.create(data);
};

const getAllAuthors = async () => {
  return await Author.findAll();
};

const getAuthorById = async (id) => {
  return await Author.findByPk(id);
};

const updateAuthor = async (id, data) => {
  const author = await Author.findByPk(id);
  if (!author) return null;
  return await author.update(data);
};

const deleteAuthor = async (id) => {
  const author = await Author.findByPk(id);
  if (!author) return null;
  await author.destroy();
  return true;
};

const getAuthorPosts = async (id) => {
  return await Post.findAll({ where: { author_id: id } });
};

module.exports = {
  createAuthor,
  getAllAuthors,
  getAuthorById,
  updateAuthor,
  deleteAuthor,
  getAuthorPosts,
};
