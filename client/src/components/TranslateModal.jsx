import { useState } from 'react';
import { translateText } from '../services/api';
import { FiX, FiGlobe } from 'react-icons/fi';

function TranslateModal({ text, onClose }) {
  const [targetLang, setTargetLang] = useState('hi');
  const [translated, setTranslated] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const languages = [
    { code: 'hi', name: 'Hindi' },
    { code: 'pa', name: 'Punjabi' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'es', name: 'Spanish' },
    { code: 'ar', name: 'Arabic' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'en', name: 'English' }
  ];
  
  const handleTranslate = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await translateText(text, targetLang);
      setTranslated(result.translated);
    } catch (err) {
      console.error('Translation failed:', err);
      setError('Translation failed. Please try again.');
    }
    setLoading(false);
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FiGlobe /> Translate Post
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <FiX size={20} />
          </button>
        </div>
        
        {/* Original text */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-600">Original Text:</label>
          <p className="text-sm text-gray-800 bg-gray-50 p-3 rounded mt-1">{text}</p>
        </div>
        
        {/* Language selector */}
        <div className="flex gap-2 mb-4">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
          <button
            onClick={handleTranslate}
            disabled={loading}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
          >
            {loading ? 'Translating...' : 'Translate'}
          </button>
        </div>
        
        {/* Error message */}
        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}
        
        {/* Translated text */}
        {translated && (
          <div>
            <label className="text-sm font-medium text-gray-600">Translated Text:</label>
            <p className="text-sm text-gray-800 bg-blue-50 p-3 rounded mt-1 border border-blue-200">
              {translated}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TranslateModal;