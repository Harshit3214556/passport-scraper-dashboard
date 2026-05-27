const { translate } = require('@vitalets/google-translate-api');

// supported languages for translation
const supportedLanguages = {
  'en': 'English',
  'hi': 'Hindi',
  'pa': 'Punjabi',
  'fr': 'French',
  'de': 'German',
  'es': 'Spanish',
  'ar': 'Arabic',
  'zh': 'Chinese',
  'ru': 'Russian',
  'ja': 'Japanese'
};

// translate text to target language
async function translateText(text, targetLang) {
  try {
    const result = await translate(text, { to: targetLang });
    // translate-google-api returns an array
    if (Array.isArray(result)) {
      return result.join(' ');
    }
    return result;
  } catch (err) {
    console.error('Translation error:', err.message);
    // if translation fails, return original text
    return text;
  }
}

module.exports = {
  translateText,
  supportedLanguages
};
