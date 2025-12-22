## Blog API (Node.js + Express + PostgreSQL)

A simple RESTful Blog API built using Node.js, Express, Sequelize ORM, and PostgreSQL.
The application demonstrates clean architecture with proper separation of routes, controllers, services, and models, along with a one-to-many relationship between Authors and Posts.

## Tech Stack

-> Node.js
-> Express.js
-> PostgreSQL
-> Sequelize ORM
-> Sequelize CLI
-> express-validator
-> dotenv

## Project Structure
blog-api/
│
├── src/
│   ├── config/
│   │   └── config.js
│   ├── controllers/
│   │   ├── authorsController.js
│   │   └── postsController.js
│   ├── services/
│   │   ├── authorsService.js
│   │   └── postsService.js
│   ├── models/
│   │   ├── index.js
│   │   ├── author.js
│   │   └── post.js
│   ├── migrations/
│   │   ├── create-authors.js
│   │   └── create-posts.js
│   ├── routes/
│   │   ├── authors.js
│   │   └── posts.js
│   └── server.js
│
├── .env
├── .gitignore
├── .sequelizerc
├── package.json
└── README.md

## Environment Variables

Create a .env file in the root directory:

DB_USERNAME=postgres
DB_PASSWORD=Deepika@186
DB_NAME=blog
DB_HOST=localhost
DB_PORT=5432
PORT=3000

## Database Setup
1️ Create Database
You can create the database using pgAdmin or psql:

CREATE DATABASE blog;

2️ Run Migrations
npx sequelize-cli db:migrate


This will create:

authors table
posts table with foreign key authorId
Cascade delete enabled at DB level

## Run the Server
npm install
npm run dev


Server will start at:

http://localhost:3000

## API Endpoints
Authors
Method	Endpoint	Description
POST	/authors	Create author
GET	/authors	Get all authors
GET	/authors/:id	Get author by ID
PUT	/authors/:id	Update author
DELETE	/authors/:id	Delete author
GET	/authors/:id/posts	Get author's posts


## Posts
Method	Endpoint	Description
POST	/posts	Create post
GET	/posts	Get all posts (with author)
GET	/posts/:id	Get post by ID
PUT	/posts/:id	Update post
DELETE	/posts/:id	Delete post


## Database Relationships

-> Author --> Posts : One-to-Many
-> Each post belongs to one author
-> Foreign key: posts.authorId
-> ON DELETE CASCADE ensures posts are deleted when an author is removed

## Query Optimization

Used Sequelize eager loading (include) to fetch authors with posts
Prevents N+1 query problem
Efficient joins handled by ORM

## Validation & Error Handling

-> Input validation handled using express-validator

-> Proper HTTP status codes:

    201 for creation
    400 for validation errors
    404 for not found
    204 for delete success

## Security Best Practices

Database credentials stored in .env
.env and node_modules excluded via .gitignore
No sensitive data committed to repository
