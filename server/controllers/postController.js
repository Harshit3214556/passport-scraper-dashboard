const Post = require('../models/Post');
const { processPost } = require('../utils/nlp');
const { translateText, supportedLanguages } = require('../utils/translate');
const { Parser } = require('json2csv');
const PDFDocument = require('pdfkit');

// GET all posts with optional filters
const getPosts = async (req, res) => {
  try {
    const { platform, category, language, sentiment, search, spam } = req.query;
    
    // build filter object based on query params
    let filter = {};
    
    if (platform) filter.platform = platform;
    if (category) filter.category = category;
    if (language) filter.detectedLanguage = language;
    if (sentiment) filter.sentiment = sentiment;
    if (spam === 'true') filter.spam = true;
    if (spam === 'false') filter.spam = false;
    
    // search in title and content
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { translatedText: { $regex: search, $options: 'i' } }
      ];
    }
    
    const posts = await Post.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
};

// GET single post by id
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch post' });
  }
};

// POST create a new post (with NLP processing)
const createPost = async (req, res) => {
  try {
    const postData = req.body;
    
    // run NLP on the post
    const processedData = processPost(postData);
    
    const newPost = new Post(processedData);
    await newPost.save();
    
    res.status(201).json(newPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create post' });
  }
};

// DELETE a post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json({ message: 'Post deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete post' });
  }
};

// POST translate a post
const translatePost = async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;
    
    if (!text || !targetLanguage) {
      return res.status(400).json({ error: 'Text and targetLanguage are required' });
    }
    
    if (!supportedLanguages[targetLanguage]) {
      return res.status(400).json({ error: 'Unsupported language', supported: supportedLanguages });
    }
    
    const translated = await translateText(text, targetLanguage);
    
    res.json({
      original: text,
      translated: translated,
      targetLanguage: targetLanguage,
      languageName: supportedLanguages[targetLanguage]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Translation failed' });
  }
};

// GET analytics data
const getAnalytics = async (req, res) => {
  try {
    // count posts by platform
    const platformStats = await Post.aggregate([
      { $match: { spam: false } },
      { $group: { _id: '$platform', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    // count posts by sentiment
    const sentimentStats = await Post.aggregate([
      { $match: { spam: false } },
      { $group: { _id: '$sentiment', count: { $sum: 1 } } }
    ]);
    
    // count posts by category
    const categoryStats = await Post.aggregate([
      { $match: { spam: false } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    // count posts by language
    const languageStats = await Post.aggregate([
      { $match: { spam: false } },
      { $group: { _id: '$detectedLanguage', count: { $sum: 1 } } }
    ]);
    
    // count spam vs non spam
    const spamCount = await Post.countDocuments({ spam: true });
    const totalCount = await Post.countDocuments({});
    
    // count by region
    const regionStats = await Post.aggregate([
      { $match: { spam: false } },
      { $group: { _id: '$region', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    
    res.json({
      platformStats: platformStats.map(p => ({ name: p._id, count: p.count })),
      sentimentStats: sentimentStats.map(s => ({ name: s._id, count: s.count })),
      categoryStats: categoryStats.map(c => ({ name: c._id, count: c.count })),
      languageStats: languageStats.map(l => ({ name: l._id, count: l.count })),
      regionStats: regionStats.map(r => ({ name: r._id, count: r.count })),
      totalPosts: totalCount,
      spamPosts: spamCount,
      cleanPosts: totalCount - spamCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get analytics' });
  }
};

// GET export as CSV
const exportCSV = async (req, res) => {
  try {
    const posts = await Post.find({ spam: false }).lean();
    
    const fields = ['title', 'content', 'platform', 'author', 'category', 'sentiment', 'language', 'region', 'summary', 'createdAt'];
    const parser = new Parser({ fields });
    const csv = parser.parse(posts);
    
    res.header('Content-Type', 'text/csv');
    res.attachment('passport_posts.csv');
    res.send(csv);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to export CSV' });
  }
};

// GET export as PDF
const exportPDF = async (req, res) => {
  try {
    const posts = await Post.find({ spam: false }).lean();
    
    const doc = new PDFDocument({ margin: 50 });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=passport_posts.pdf');
    
    doc.pipe(res);
    
    // title
    doc.fontSize(20).text('Passport Posts Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(10).text(`Generated on: ${new Date().toLocaleDateString()}`, { align: 'center' });
    doc.moveDown(2);
    
    // add each post
    posts.forEach((post, index) => {
      if (index > 0) doc.moveDown();
      
      // check if we need a new page
      if (doc.y > 700) {
        doc.addPage();
      }
      
      doc.fontSize(12).font('Helvetica-Bold').text(`${index + 1}. ${post.title}`);
      doc.fontSize(9).font('Helvetica')
        .text(`Platform: ${post.platform} | Author: ${post.author} | Sentiment: ${post.sentiment}`)
        .text(`Category: ${post.category} | Region: ${post.region}`);
      doc.moveDown(0.3);
      doc.fontSize(10).text(post.content, { width: 500 });
      doc.moveDown(0.3);
      doc.fontSize(8).fillColor('gray').text(`Summary: ${post.summary}`);
      doc.fillColor('black');
      doc.moveDown(0.5);
      
      // draw a line between posts
      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
    });
    
    doc.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to export PDF' });
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  deletePost,
  translatePost,
  getAnalytics,
  exportCSV,
  exportPDF
};