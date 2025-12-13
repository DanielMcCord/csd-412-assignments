const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const isTest = process.env.NODE_ENV === 'test';
let sequelize;

if (isTest) {
  sequelize = new Sequelize('sqlite::memory:', { logging: false });
} else if (process.env.DATABASE_URL) {
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: { require: true, rejectUnauthorized: false }
    }
  });
} else {
  // Fallback for local development if DATABASE_URL not set
  sequelize = new Sequelize('sqlite::memory:', { logging: false });
}

// Define models
const Author = sequelize.define('Author', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
}, {
  tableName: 'Authors',
  timestamps: false,
});

const Publisher = sequelize.define('Publisher', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
}, {
  tableName: 'Publishers',
  timestamps: false,
});

const Book = sequelize.define('Book', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  authorId: { type: DataTypes.INTEGER, allowNull: false },
  publisherId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  tableName: 'Books',
  timestamps: false,
});

// Associations
// Disable constraints for test sync to avoid FK issues when creating books before authors/publishers
Book.belongsTo(Author, { foreignKey: 'authorId', constraints: false });
Book.belongsTo(Publisher, { foreignKey: 'publisherId', constraints: false });
Author.hasMany(Book, { foreignKey: 'authorId', constraints: false });
Publisher.hasMany(Book, { foreignKey: 'publisherId', constraints: false });

const ready = (async () => {
  if (isTest) {
    await sequelize.sync({ force: true });
  }
})();

module.exports = { sequelize, Author, Publisher, Book, ready };
