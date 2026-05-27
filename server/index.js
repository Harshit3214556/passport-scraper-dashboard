const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./utils/db');
const postRoutes = require('./routes/postRoutes');

// load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json()); // parse JSON request bodies

// routes - all routes will start with /api
app.use('/api', postRoutes);

// basic home route to check if server is running
app.get('/', (req, res) => {
  res.json({ message: 'Passport Dashboard API is running!' });
});

// connect to database then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});