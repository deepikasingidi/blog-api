const { Author, Post } = require("../models");

exports.createAuthor = async (data) => {
  return await Author.create(data);
};

exports.getAllAuthors = async () => {
  return await Author.findAll();
};

exports.getAuthorById = async (id) => {
  return await Author.findByPk(id);
};

exports.updateAuthor = async (id, data) => {
  const author = await Author.findByPk(id);
  if (!author) {
    throw new Error("Author not found");
  }

  return await author.update(data);
};

exports.deleteAuthor = async (id) => {
  const author = await Author.findByPk(id);
  if (!author) {
    throw new Error("Author not found");
  }

  await author.destroy(); // cascade delete handled by DB
};

exports.getAuthorPosts = async (id) => {
  const author = await Author.findByPk(id, {
    include: {
      model: Post,
      as: "posts"
    }
  });

  if (!author) return null;
  return author.posts;
};
