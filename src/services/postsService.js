const { Post, Author } = require("../models");

exports.createPost = async (data) => {
  const author = await Author.findByPk(data.authorId);
  if (!author) {
    throw new Error("Invalid authorId");
  }

  return await Post.create(data);
};

exports.getAllPosts = async (authorId) => {
  const where = {};
  if (authorId) {
    where.authorId = authorId;
  }

  return await Post.findAll({
    where,
    include: {
      model: Author,
      as: "author",
      attributes: ["name", "email"]
    }
  });
};

exports.getPostById = async (id) => {
  return await Post.findByPk(id, {
    include: {
      model: Author,
      as: "author",
      attributes: ["name", "email"]
    }
  });
};

exports.updatePost = async (id, data) => {
  const post = await Post.findByPk(id);
  if (!post) {
    throw new Error("Post not found");
  }

  return await post.update(data);
};

exports.deletePost = async (id) => {
  const post = await Post.findByPk(id);
  if (!post) {
    throw new Error("Post not found");
  }

  await post.destroy();
};
