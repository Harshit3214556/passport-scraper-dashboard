import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiBarChart2, FiFilter, FiDownload } from 'react-icons/fi';

function Sidebar() {
  const location = useLocation();
  
  // check if current path matches
  const isActive = (path) => {
    return location.pathname === path ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700';
  };
  
  return (
    <div className="w-64 bg-gray-900 min-h-screen p-4 fixed left-0 top-0">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">🛂 Passport</h1>
        <p className="text-sm text-gray-400">Scraper Dashboard</p>
      </div>
      
      <nav className="space-y-2">
        <Link 
          to="/" 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/')}`}
        >
          <FiHome size={18} />
          <span>Dashboard</span>
        </Link>
        
        <Link 
          to="/analytics" 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/analytics')}`}
        >
          <FiBarChart2 size={18} />
          <span>Analytics</span>
        </Link>
      </nav>
      
      <div className="mt-8 p-4 bg-gray-800 rounded-lg">
        <p className="text-xs text-gray-400">Data Source</p>
        <p className="text-sm text-gray-200 mt-1">Simulated social media posts about passports</p>
      </div>
    </div>
  );
}

export default Sidebar;