module.exports = (sequelize, DataTypes) => {
  const Post = sequelize.define(
    'Post',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'author_id'
      }
    },
    {
      tableName: 'posts',
      timestamps: true
    }
  );

  Post.associate = (models) => {
    Post.belongsTo(models.Author, {
      foreignKey: 'author_id',
      as: 'author'
    });
  };

  return Post;
};
