import { FiRefreshCw } from 'react-icons/fi';

function Navbar({ onRefresh }) {
  return (
    <div className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">Social Media Scraper Dashboard</h2>
        <p className="text-sm text-gray-500">Passport related posts from the last 24 hours</p>
      </div>
      <button 
        onClick={onRefresh}
        className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
      >
        <FiRefreshCw size={16} />
        Refresh
      </button>
    </div>
  );
}

export default Navbar;