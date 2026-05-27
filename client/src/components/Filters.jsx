import { FiSearch, FiX } from 'react-icons/fi';

function Filters({ filters, setFilters, onSearch }) {
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  const clearFilters = () => {
    setFilters({
      platform: '',
      category: '',
      language: '',
      sentiment: '',
      search: '',
      spam: 'false'
    });
  };
  
  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };
  
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border mb-4">
      {/* Search Bar */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            onKeyPress={handleSearchKeyPress}
            placeholder="Search posts..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <button
          onClick={onSearch}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        >
          Search
        </button>
      </div>
      
      {/* Filter Dropdowns */}
      <div className="flex flex-wrap gap-3">
        <select 
          name="platform" 
          value={filters.platform} 
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Platforms</option>
          <option value="Reddit">Reddit</option>
          <option value="Twitter">Twitter</option>
          <option value="Instagram">Instagram</option>
          <option value="YouTube">YouTube</option>
          <option value="LinkedIn">LinkedIn</option>
        </select>
        
        <select 
          name="category" 
          value={filters.category} 
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Categories</option>
          <option value="Renewal">Renewal</option>
          <option value="Application">Application</option>
          <option value="Tatkal">Tatkal</option>
          <option value="Police Verification">Police Verification</option>
          <option value="Appointment">Appointment</option>
          <option value="Visa Issues">Visa Issues</option>
          <option value="Scam/Fraud">Scam/Fraud</option>
          <option value="Documents">Documents</option>
          <option value="Government Update">Government Update</option>
          <option value="Travel">Travel</option>
          <option value="Complaint">Complaint</option>
          <option value="General">General</option>
        </select>
        
        <select 
          name="sentiment" 
          value={filters.sentiment} 
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Sentiments</option>
          <option value="positive">Positive</option>
          <option value="negative">Negative</option>
          <option value="neutral">Neutral</option>
        </select>
        
        <select 
          name="language" 
          value={filters.language} 
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Languages</option>
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="pa">Punjabi</option>
          <option value="fr">French</option>
        </select>
        
        <select 
          name="spam" 
          value={filters.spam} 
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="false">Hide Spam</option>
          <option value="true">Show Only Spam</option>
          <option value="">Show All</option>
        </select>
        
        <button
          onClick={clearFilters}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 px-3 py-2"
        >
          <FiX size={14} />
          Clear
        </button>
      </div>
    </div>
  );
}

export default Filters;