module.exports = (sequelize, DataTypes) => {
  const Author = sequelize.define(
    'Author',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      }
    },
    {
      tableName: 'authors',
      timestamps: true
    }
  );

  Author.associate = (models) => {
    Author.hasMany(models.Post, {
      foreignKey: 'author_id',
      as: 'posts',
      onDelete: 'CASCADE'
    });
  };

  return Author;
};
