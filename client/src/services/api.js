import axios from 'axios';

// base URL for our backend
const API_BASE = 'http://localhost:5000/api';

// create axios instance
const api = axios.create({
  baseURL: API_BASE
});

// fetch all posts with optional filters
export const fetchPosts = async (filters = {}) => {
  const params = new URLSearchParams();
  
  if (filters.platform) params.append('platform', filters.platform);
  if (filters.category) params.append('category', filters.category);
  if (filters.language) params.append('language', filters.language);
  if (filters.sentiment) params.append('sentiment', filters.sentiment);
  if (filters.search) params.append('search', filters.search);
  if (filters.spam !== undefined) params.append('spam', filters.spam);
  
  const res = await api.get(`/posts?${params.toString()}`);
  return res.data;
};

// fetch single post
export const fetchPostById = async (id) => {
  const res = await api.get(`/posts/${id}`);
  return res.data;
};

// delete a post
export const deletePost = async (id) => {
  const res = await api.delete(`/posts/${id}`);
  return res.data;
};

// translate text
export const translateText = async (text, targetLanguage) => {
  const res = await api.post('/translate', { text, targetLanguage });
  return res.data;
};

// get analytics data
export const fetchAnalytics = async () => {
  const res = await api.get('/analytics');
  return res.data;
};

// export urls (these trigger downloads)
export const getExportCSVUrl = () => `${API_BASE}/export/csv`;
export const getExportPDFUrl = () => `${API_BASE}/export/pdf`;