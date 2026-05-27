import { useState, useEffect } from 'react';
import { fetchAnalytics } from '../services/api';
import Navbar from '../components/Navbar';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

// colors for charts
const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const data = await fetchAnalytics();
      setAnalytics(data);
    } catch (err) {
      console.error('Failed to load analytics:', err);
    }
    setLoading(false);
  };
  
  useEffect(() => {
    loadAnalytics();
  }, []);
  
  if (loading) {
    return (
      <div>
        <Navbar onRefresh={loadAnalytics} />
        <div className="p-6 text-center text-gray-400">Loading analytics...</div>
      </div>
    );
  }
  
  if (!analytics) {
    return (
      <div>
        <Navbar onRefresh={loadAnalytics} />
        <div className="p-6 text-center text-gray-400">Failed to load analytics</div>
      </div>
    );
  }
  
  return (
    <div>
      <Navbar onRefresh={loadAnalytics} />
      
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-6">Analytics Dashboard</h2>
        
        {/* Stats summary */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg border text-center">
            <p className="text-3xl font-bold text-blue-600">{analytics.totalPosts}</p>
            <p className="text-sm text-gray-500">Total Posts</p>
          </div>
          <div className="bg-white p-4 rounded-lg border text-center">
            <p className="text-3xl font-bold text-green-600">{analytics.cleanPosts}</p>
            <p className="text-sm text-gray-500">Clean Posts</p>
          </div>
          <div className="bg-white p-4 rounded-lg border text-center">
            <p className="text-3xl font-bold text-red-600">{analytics.spamPosts}</p>
            <p className="text-sm text-gray-500">Spam Detected</p>
          </div>
        </div>
        
        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Posts by Platform */}
          <div className="bg-white p-4 rounded-lg border">
            <h3 className="font-semibold mb-4">Posts by Platform</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.platformStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Sentiment Distribution */}
          <div className="bg-white p-4 rounded-lg border">
            <h3 className="font-semibold mb-4">Sentiment Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.sentimentStats}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  nameKey="name"
                  label={({ name, count }) => `${name}: ${count}`}
                >
                  {analytics.sentimentStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Posts by Category */}
          <div className="bg-white p-4 rounded-lg border">
            <h3 className="font-semibold mb-4">Posts by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.categoryStats} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Posts by Language */}
          <div className="bg-white p-4 rounded-lg border">
            <h3 className="font-semibold mb-4">Posts by Language</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.languageStats}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  nameKey="name"
                  label={({ name, count }) => `${name}: ${count}`}
                >
                  {analytics.languageStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Region Stats */}
        <div className="bg-white p-4 rounded-lg border">
          <h3 className="font-semibold mb-4">Posts by Region (Top 10)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.regionStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;