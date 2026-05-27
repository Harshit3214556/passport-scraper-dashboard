import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPostById, deletePost as deletePostAPI } from '../services/api';
import TranslateModal from '../components/TranslateModal';
import { getSentimentBg, getPlatformColor, formatDate } from '../utils/helpers';
import { FiArrowLeft, FiTrash2, FiGlobe } from 'react-icons/fi';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTranslate, setShowTranslate] = useState(false);
  
  useEffect(() => {
    const loadPost = async () => {
      try {
        const data = await fetchPostById(id);
        setPost(data);
      } catch (err) {
        console.error('Failed to load post:', err);
      }
      setLoading(false);
    };
    loadPost();
  }, [id]);
  
  const handleDelete = async () => {
    if (window.confirm('Delete this post?')) {
      try {
        await deletePostAPI(id);
        navigate('/');
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };
  
  if (loading) return <div className="p-6 text-center text-gray-400">Loading...</div>;
  if (!post) return <div className="p-6 text-center text-gray-400">Post not found</div>;
  
  return (
    <div className="p-6">
      {/* Back button */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4"
      >
        <FiArrowLeft /> Back
      </button>
      
      <div className="bg-white rounded-lg shadow-sm border p-6 max-w-3xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-white text-sm px-3 py-1 rounded ${getPlatformColor(post.platform)}`}>
              {post.platform}
            </span>
            <span className={`text-sm px-3 py-1 rounded ${getSentimentBg(post.sentiment)}`}>
              {post.sentiment} (score: {post.sentimentScore})
            </span>
            <span className="text-sm px-3 py-1 rounded bg-gray-100 text-gray-600">
              {post.category}
            </span>
            {post.spam && (
              <span className="text-sm px-3 py-1 rounded bg-red-200 text-red-800">SPAM</span>
            )}
          </div>
          <span className="text-sm text-gray-400">{formatDate(post.createdAt)}</span>
        </div>
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{post.title}</h1>
        
        {/* Author and Region */}
        <p className="text-sm text-gray-500 mb-4">
          by <span className="font-medium">{post.author}</span> • {post.region} • 
          Language: {post.detectedLanguage}
        </p>
        
        {/* Content */}
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Content:</h3>
          <p className="text-gray-800 leading-relaxed">{post.content}</p>
        </div>
        
        {/* Summary */}
        <div className="bg-blue-50 p-4 rounded-lg mb-4 border border-blue-200">
          <h3 className="text-sm font-semibold text-blue-600 mb-1">AI Summary:</h3>
          <p className="text-gray-700 text-sm">{post.summary}</p>
        </div>
        
        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setShowTranslate(true)}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            <FiGlobe size={16} />
            Translate
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            <FiTrash2 size={16} />
            Delete
          </button>
        </div>
      </div>
      
      {/* Translation Modal */}
      {showTranslate && (
        <TranslateModal 
          text={post.content} 
          onClose={() => setShowTranslate(false)} 
        />
      )}
    </div>
  );
}

export default PostDetail;