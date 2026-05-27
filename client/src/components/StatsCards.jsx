import { FiFileText, FiAlertTriangle, FiSmile, FiGlobe } from 'react-icons/fi';

function StatsCards({ analytics }) {
  if (!analytics) return null;
  
  const cards = [
    {
      title: 'Total Posts',
      value: analytics.totalPosts || 0,
      icon: <FiFileText size={24} />,
      color: 'bg-blue-500'
    },
    {
      title: 'Clean Posts',
      value: analytics.cleanPosts || 0,
      icon: <FiSmile size={24} />,
      color: 'bg-green-500'
    },
    {
      title: 'Spam Detected',
      value: analytics.spamPosts || 0,
      icon: <FiAlertTriangle size={24} />,
      color: 'bg-red-500'
    },
    {
      title: 'Platforms',
      value: analytics.platformStats?.length || 0,
      icon: <FiGlobe size={24} />,
      color: 'bg-purple-500'
    }
  ];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{card.title}</p>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            </div>
            <div className={`${card.color} text-white p-3 rounded-lg`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;