const mongoose = require('mongoose');

// define what a post looks like in our database
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  platform: {
    type: String,
    required: true,
    enum: ['Reddit', 'Twitter', 'Instagram', 'YouTube', 'LinkedIn', 'Facebook']
  },
  author: {
    type: String,
    default: 'anonymous'
  },
  language: {
    type: String,
    default: 'en'
  },
  detectedLanguage: {
    type: String,
    default: 'en'
  },
  category: {
    type: String,
    default: 'General'
  },
  sentiment: {
    type: String,
    enum: ['positive', 'negative', 'neutral'],
    default: 'neutral'
  },
  sentimentScore: {
    type: Number,
    default: 0
  },
  summary: {
    type: String,
    default: ''
  },
  translatedText: {
    type: String,
    default: ''
  },
  region: {
    type: String,
    default: 'Unknown'
  },
  spam: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Post', postSchema);