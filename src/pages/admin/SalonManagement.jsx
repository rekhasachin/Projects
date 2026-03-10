import { useState, useEffect } from 'react';
import { 
  Store, 
  Search,
  MapPin,
  Phone,
  Mail,
  Users,
  Scissors,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Loader
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const SalonManagement = () => {
  const [salons, setSalons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('all');

  useEffect(() => {
    fetchSalons();
  }, []);

  const fetchSalons = async () => {
    try {
      const response = await api.get('/salons/');
      const salonsData = Array.isArray(response.data) ? response.data : response.data?.results || [];
      setSalons(salonsData);
    } catch (error) {
      console.error('Error fetching salons:', error);
      toast.error('Failed to fetch salons');
      setSalons([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSalonStatus = async (salonId, currentStatus) => {
    try {
      await api.patch(`/salons/${salonId}/`, {
        is_active: !currentStatus
      });
      toast.success(`Salon ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
      fetchSalons();
    } catch (error) {
      toast.error('Failed to update salon status');
    }
  };

  const cities = [...new Set(salons.map(s => s.city).filter(Boolean))];

  const filteredSalons = (salons || []).filter(salon => {
    const matchesSearch = 
      (salon.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (salon.city || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCity = cityFilter === 'all' || salon.city === cityFilter;

    return matchesSearch && matchesCity;
  });

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader className="h-8 w-8 text-purple-600 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Salon Management</h1>
          <p className="text-gray-600">Manage all salons on the platform</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search salons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Cities</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Salons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSalons.length > 0 ? (
          filteredSalons.map((salon) => (
            <div key={salon.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
              <div className="h-48 bg-gradient-to-r from-purple-500 to-pink-500 relative">
                {salon.images && salon.images[0] ? (
                  <img src={salon.images[0].image} alt={salon.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Store className="h-16 w-16 text-white opacity-50" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    salon.is_active 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {salon.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{salon.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    {salon.address}, {salon.city}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="h-4 w-4 mr-2 text-gray-400" />
                    {salon.phone}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="h-4 w-4 mr-2 text-gray-400" />
                    {salon.email}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex space-x-4">
                    <div className="text-center">
                      <Users className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                      <span className="text-sm font-medium">{salon.staff_count || 0}</span>
                    </div>
                    <div className="text-center">
                      <Scissors className="h-5 w-5 text-pink-600 mx-auto mb-1" />
                      <span className="text-sm font-medium">{salon.service_count || 0}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => window.open(`/salon/${salon.id}`, '_blank')}
                      className="p-2 rounded-lg hover:bg-gray-100 text-blue-600"
                      title="View"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleToggleSalonStatus(salon.id, salon.is_active)}
                      className={`p-2 rounded-lg hover:bg-gray-100 ${
                        salon.is_active ? 'text-yellow-600' : 'text-green-600'
                      }`}
                      title={salon.is_active ? 'Deactivate' : 'Activate'}
                    >
                      {salon.is_active ? <XCircle className="h-5 w-5" /> : <CheckCircle className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-3 text-center py-12 text-gray-500">
            No salons found
          </div>
        )}
      </div>
    </div>
  );
};

export default SalonManagement;