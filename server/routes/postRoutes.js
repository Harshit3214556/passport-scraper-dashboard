const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPostById,
  createPost,
  deletePost,
  translatePost,
  getAnalytics,
  exportCSV,
  exportPDF
} = require('../controllers/postController');

// post routes
router.get('/posts', getPosts);
router.get('/posts/:id', getPostById);
router.post('/posts', createPost);
router.delete('/posts/:id', deletePost);

// translate route
router.post('/translate', translatePost);

// analytics route
router.get('/analytics', getAnalytics);

// export routes
router.get('/export/csv', exportCSV);
router.get('/export/pdf', exportPDF);

module.exports = router;