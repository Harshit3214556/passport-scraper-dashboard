// helper to get color based on sentiment
export function getSentimentColor(sentiment) {
  switch (sentiment) {
    case 'positive': return 'text-green-600';
    case 'negative': return 'text-red-600';
    case 'neutral': return 'text-yellow-600';
    default: return 'text-gray-600';
  }
}

// helper to get bg color for sentiment badges
export function getSentimentBg(sentiment) {
  switch (sentiment) {
    case 'positive': return 'bg-green-100 text-green-700';
    case 'negative': return 'bg-red-100 text-red-700';
    case 'neutral': return 'bg-yellow-100 text-yellow-700';
    default: return 'bg-gray-100 text-gray-700';
  }
}

// helper to get platform icon color
export function getPlatformColor(platform) {
  const colors = {
    'Reddit': 'bg-orange-500',
    'Twitter': 'bg-blue-400',
    'Instagram': 'bg-pink-500',
    'YouTube': 'bg-red-500',
    'LinkedIn': 'bg-blue-700',
    'Facebook': 'bg-blue-600'
  };
  return colors[platform] || 'bg-gray-500';
}

// format date nicely
export function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMins = Math.floor(diffMs / (1000 * 60));
  
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString();
}

// truncate long text
export function truncate(text, maxLength = 100) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}