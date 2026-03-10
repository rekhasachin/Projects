import { useState, useEffect } from 'react';
import { Search as SearchIcon, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { searchService } from '../services/searchService';
import { salonService } from '../services/salonService';
import toast from 'react-hot-toast';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [salons, setSalons] = useState([]);
  const [nearbySalons, setNearbySalons] = useState([]);

  // Get user's location for nearby search
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const data = await searchService.nearby(latitude, longitude);
            setNearbySalons(data.results || []);
          } catch (error) {
            console.error('Failed to fetch nearby salons:', error);
          }
        },
        (error) => {
          console.log('Location permission denied:', error);
        }
      );
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const params = {};
      if (searchTerm) params.name = searchTerm;
      if (location) params.city = location;
      
      const data = await salonService.search(params);
      setSalons(data);
    } catch (error) {
      toast.error('Failed to fetch salons');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Salon or Service
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="e.g., Haircut, Salon name..."
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or Area"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Searching...' : 'Search Salons'}
        </button>
      </form>

      {/* Nearby Salons */}
      {nearbySalons.length > 0 && !searchTerm && !location && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Salons Near You</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {nearbySalons.map((salon) => (
              <Link to={`/salon/${salon.id}`} key={salon.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <img src={salon.image || 'https://via.placeholder.com/300'} alt={salon.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{salon.name}</h3>
                  <p className="text-gray-600">{salon.city}</p>
                  <p className="text-sm text-gray-500">{salon.distance_km} km away</p>
                  <div className="flex items-center mt-2">
                    <span className="text-yellow-400">★</span>
                    <span className="ml-1">{salon.rating || 'New'}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Search Results */}
      {salons.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Search Results</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {salons.map((salon) => (
              <Link to={`/salon/${salon.id}`} key={salon.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                {salon.images && salon.images[0] && (
                  <img src={salon.images[0].image} alt={salon.name} className="w-full h-48 object-cover" />
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{salon.name}</h3>
                  <p className="text-gray-600">{salon.city}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-yellow-400">★</span>
                    <span className="ml-1">{salon.avg_rating || 'New'}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {!loading && salons.length === 0 && nearbySalons.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No salons found. Try a different search.</p>
        </div>
      )}
    </div>
  );
};

export default Search;