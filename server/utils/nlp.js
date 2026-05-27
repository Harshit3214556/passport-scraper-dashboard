const Sentiment = require('sentiment');
const { franc } = require('franc');
const nlp = require('compromise');

const sentimentAnalyzer = new Sentiment();

// --- SENTIMENT ANALYSIS ---
// figures out if a post is positive, negative, or neutral
function analyzeSentiment(text) {
  const result = sentimentAnalyzer.analyze(text);
  let label = 'neutral';
  
  if (result.score > 2) {
    label = 'positive';
  } else if (result.score < -2) {
    label = 'negative';
  }
  
  return {
    score: result.score,
    label: label
  };
}

// --- LANGUAGE DETECTION ---
// tries to figure out what language the text is in
function detectLanguage(text) {
  const langCode = franc(text, { minLength: 10 });
  
  // mapping franc codes to readable names
  const langMap = {
    'eng': 'en',
    'hin': 'hi',
    'pan': 'pa',
    'fra': 'fr',
    'deu': 'de',
    'spa': 'es',
    'ara': 'ar',
    'zho': 'zh',
    'rus': 'ru',
    'jpn': 'ja',
    'und': 'unknown'
  };
  
  return langMap[langCode] || 'en'; // default to english if unsure
}

// --- SPAM / GIBBERISH DETECTION ---
// checks if a post looks like spam or random keyboard mashing
function isSpam(text) {
  if (!text || text.length < 5) return true;
  
  // check for too many random consonants in a row (gibberish)
  const gibberishPattern = /[bcdfghjklmnpqrstvwxyz]{5,}/i;
  if (gibberishPattern.test(text)) return true;
  
  // check for common spam words
  const spamWords = ['click here', 'free money', 'earn from home', 'buy now', 'act fast', 'limited offer', 'congratulations you won'];
  const lowerText = text.toLowerCase();
  let spamCount = 0;
  
  for (let word of spamWords) {
    if (lowerText.includes(word)) {
      spamCount++;
    }
  }
  if (spamCount >= 2) return true;
  
  // check ratio of real words vs random chars
  const words = text.split(/\s+/);
  const shortGarbageWords = words.filter(w => w.length > 8 && !/[aeiou]/i.test(w));
  
  if (shortGarbageWords.length > words.length * 0.3) return true;
  
  return false;
}

// --- AUTO CATEGORIZATION ---
// puts posts into categories based on keywords
function categorizePost(text) {
  const lower = text.toLowerCase();
  
  const categories = {
    'Renewal': ['renew', 'renewal', 'reissue', 're-issue', 'expired', 'expiry', 'extend'],
    'Application': ['apply', 'application', 'first time', 'fresh passport', 'new passport', 'form filling'],
    'Tatkal': ['tatkal', 'urgent', 'emergency', 'express', 'fast track', 'quickly'],
    'Police Verification': ['police verification', 'police check', 'verification pending', 'local police'],
    'Appointment': ['appointment', 'slot', 'booking', 'psk', 'passport seva', 'walk-in', 'mela'],
    'Visa Issues': ['visa', 'embassy', 'consulate', 'immigration', 'visa-free', 'visa rejected'],
    'Scam/Fraud': ['scam', 'fraud', 'fake', 'cheat', 'tout', 'agent', 'warning', 'exposed'],
    'Documents': ['document', 'aadhaar', 'birth certificate', 'address proof', 'annexure', 'identity proof'],
    'Government Update': ['government', 'announced', 'new rule', 'policy', 'update', 'official', 'ranking', 'index'],
    'Travel': ['travel', 'flight', 'airport', 'abroad', 'international', 'countries'],
    'Complaint': ['rude', 'worst', 'pathetic', 'disappointed', 'complaint', 'waste', 'frustrated', 'angry']
  };
  
  // count how many keywords match for each category
  let bestCategory = 'General';
  let bestScore = 0;
  
  for (let [category, keywords] of Object.entries(categories)) {
    let score = 0;
    for (let keyword of keywords) {
      if (lower.includes(keyword)) {
        score++;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }
  
  return bestCategory;
}

// --- SUMMARY GENERATION ---
// creates a short ~30 word summary of the post
function generateSummary(text) {
  // use compromise to get the main sentences
  const doc = nlp(text);
  const sentences = doc.sentences().out('array');
  
  if (sentences.length === 0) return text.substring(0, 150);
  
  // take first 1-2 sentences and trim to ~30 words
  let summary = '';
  let wordCount = 0;
  
  for (let sentence of sentences) {
    const words = sentence.split(/\s+/);
    if (wordCount + words.length <= 35) {
      summary += sentence + ' ';
      wordCount += words.length;
    } else {
      // add partial sentence to reach ~30 words
      const remaining = 30 - wordCount;
      if (remaining > 0 && wordCount < 15) {
        summary += words.slice(0, remaining).join(' ') + '...';
      }
      break;
    }
  }
  
  return summary.trim() || text.substring(0, 150) + '...';
}

// process a post through all NLP steps
function processPost(post) {
  const fullText = (post.title || '') + ' ' + (post.content || '');
  
  const sentimentResult = analyzeSentiment(post.content);
  const detected = detectLanguage(post.content);
  const spamResult = isSpam(post.content);
  const category = categorizePost(fullText);
  const summary = generateSummary(post.content);
  
  return {
    ...post,
    sentiment: sentimentResult.label,
    sentimentScore: sentimentResult.score,
    detectedLanguage: detected,
    spam: spamResult,
    category: category,
    summary: summary
  };
}

module.exports = {
  analyzeSentiment,
  detectLanguage,
  isSpam,
  categorizePost,
  generateSummary,
  processPost
};