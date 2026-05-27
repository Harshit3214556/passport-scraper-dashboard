const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Post = require('../models/Post');
const samplePosts = require('../data/samplePosts');
const { processPost } = require('./nlp');

dotenv.config();

// this script loads sample data into the database
async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    // clear existing posts
    await Post.deleteMany({});
    console.log('Cleared old posts');
    
    // process each post through NLP and save
    const processedPosts = samplePosts.map(post => {
      const processed = processPost(post);
      // add a random date within last 24 hours to simulate recent posts
      const hoursAgo = Math.floor(Math.random() * 24);
      const minutesAgo = Math.floor(Math.random() * 60);
      const postDate = new Date();
      postDate.setHours(postDate.getHours() - hoursAgo);
      postDate.setMinutes(postDate.getMinutes() - minutesAgo);
      processed.createdAt = postDate;
      return processed;
    });
    
    await Post.insertMany(processedPosts);
    console.log(`Seeded ${processedPosts.length} posts successfully!`);
    
    // show a quick summary
    const spamCount = processedPosts.filter(p => p.spam).length;
    console.log(`Clean posts: ${processedPosts.length - spamCount}`);
    console.log(`Spam detected: ${spamCount}`);
    
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seedDatabase();