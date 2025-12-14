const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

/* ✅ THIS IS THE FIX */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authorsRoutes = require('./routes/authors');
const postsRoutes = require('./routes/posts');

app.use('/authors', authorsRoutes);
app.use('/posts', postsRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
