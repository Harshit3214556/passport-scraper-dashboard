import { useState, useEffect } from 'react';
import { fetchPosts, fetchAnalytics, deletePost as deletePostAPI, getExportCSVUrl, getExportPDFUrl } from '../services/api';
import Navbar from '../components/Navbar';
import Filters from '../components/Filters';
import PostCard from '../components/PostCard';
import StatsCards from '../components/StatsCards';
import { FiDownload } from 'react-icons/fi';

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    platform: '',
    category: '',
    language: '',
    sentiment: '',
    search: '',
    spam: 'false'
  });
  
  // load posts and analytics
  const loadData = async () => {
    setLoading(true);
    try {
      const [postsData, analyticsData] = await Promise.all([
        fetchPosts(filters),
        fetchAnalytics()
      ]);
      setPosts(postsData);
      setAnalytics(analyticsData);
    } catch (err) {
      console.error('Failed to load data:', err);
    }
    setLoading(false);
  };
  
  // load data on first render
  useEffect(() => {
    loadData();
  }, []);
  
  // handle search/filter
  const handleSearch = () => {
    loadData();
  };
  
  // also reload when filters change (except search - that needs Enter/button)
  useEffect(() => {
    loadData();
  }, [filters.platform, filters.category, filters.language, filters.sentiment, filters.spam]);
  
  // handle delete
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePostAPI(id);
        // remove from local state
        setPosts(prev => prev.filter(p => p._id !== id));
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };
  
  return (
    <div>
      <Navbar onRefresh={loadData} />
      
      <div className="p-6">
        {/* Stats Cards */}
        <StatsCards analytics={analytics} />
        
        {/* Export Buttons */}
        <div className="flex gap-3 mb-4">
          <a 
            href={getExportCSVUrl()} 
            className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 text-sm"
            download
          >
            <FiDownload size={14} />
            Export CSV
          </a>
          <a 
            href={getExportPDFUrl()} 
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm"
            download
          >
            <FiDownload size={14} />
            Export PDF
          </a>
        </div>
        
        {/* Filters */}
        <Filters filters={filters} setFilters={setFilters} onSearch={handleSearch} />
        
        {/* Results count */}
        <p className="text-sm text-gray-500 mb-4">
          Showing {posts.length} posts
        </p>
        
        {/* Posts Grid */}
        {loading ? (
          <div className="text-center py-10">
            <p className="text-gray-400">Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-400">No posts found. Try changing filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map(post => (
              <PostCard key={post._id} post={post} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;