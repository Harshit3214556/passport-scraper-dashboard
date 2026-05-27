import { Link } from 'react-router-dom';
import { getSentimentBg, getPlatformColor, formatDate, truncate } from '../utils/helpers';
import { FiTrash2, FiExternalLink } from 'react-icons/fi';

function PostCard({ post, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow">
      {/* Top row - platform badge and date */}
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <span className={`text-white text-xs px-2 py-1 rounded ${getPlatformColor(post.platform)}`}>
            {post.platform}
          </span>
          <span className={`text-xs px-2 py-1 rounded ${getSentimentBg(post.sentiment)}`}>
            {post.sentiment}
          </span>
          {post.spam && (
            <span className="text-xs px-2 py-1 rounded bg-red-200 text-red-800">SPAM</span>
          )}
        </div>
        <span className="text-xs text-gray-400">{formatDate(post.createdAt)}</span>
      </div>
      
      {/* Title */}
      <h3 className="font-semibold text-gray-800 mb-1">{post.title}</h3>
      
      {/* Content preview */}
      <p className="text-sm text-gray-600 mb-3">{truncate(post.content, 150)}</p>
      
      {/* Summary */}
      <div className="bg-gray-50 p-2 rounded text-xs text-gray-500 mb-3">
        <span className="font-medium">Summary: </span>
        {truncate(post.summary, 100)}
      </div>
      
      {/* Bottom row */}
      <div className="flex justify-between items-center text-xs text-gray-400">
        <div className="flex items-center gap-3">
          <span>@{post.author}</span>
          <span className="bg-gray-100 px-2 py-0.5 rounded">{post.category}</span>
          <span>{post.region}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link 
            to={`/post/${post._id}`}
            className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
          >
            <FiExternalLink size={14} />
            View
          </Link>
          <button 
            onClick={() => onDelete(post._id)}
            className="text-red-400 hover:text-red-600"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default PostCard;