        import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Star, Calendar } from 'lucide-react';

const SalonDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('services');

  // Mock data - will come from API
  const salon = {
    id: 1,
    name: 'Glow Salon',
    description: 'Premium salon offering top-quality hair and beauty services.',
    address: '123 Main Street, Andheri West, Mumbai',
    phone: '+91 98765 43210',
    email: 'contact@glowsalon.com',
    opening_time: '09:00',
    closing_time: '20:00',
    rating: 4.5,
    total_reviews: 128,
    images: [
      'https://via.placeholder.com/800x400',
      'https://via.placeholder.com/800x400',
    ],
    services: [
      { id: 1, name: 'Haircut', price: 200, duration: 30 },
      { id: 2, name: 'Beard Trim', price: 100, duration: 20 },
      { id: 3, name: 'Hair Color', price: 800, duration: 120 },
      { id: 4, name: 'Facial', price: 500, duration: 60 },
    ],
    staff: [
      { id: 1, name: 'Rahul', experience: 5 },
      { id: 2, name: 'Priya', experience: 3 },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Image */}
      <div className="relative h-96 rounded-lg overflow-hidden mb-8">
        <img src={salon.images[0]} alt={salon.name} className="w-full h-full object-cover" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
          <h1 className="text-4xl font-bold text-white">{salon.name}</h1>
          <div className="flex items-center text-white mt-2">
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
            <span className="ml-1">{salon.rating} ({salon.total_reviews} reviews)</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column - Details */}
        <div className="md:col-span-2">
          {/* Tabs */}
          <div className="border-b mb-6">
            <div className="flex space-x-6">
              <button
                onClick={() => setActiveTab('services')}
                className={`pb-2 px-1 ${
                  activeTab === 'services'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500'
                }`}
              >
                Services & Prices
              </button>
              <button
                onClick={() => setActiveTab('staff')}
                className={`pb-2 px-1 ${
                  activeTab === 'staff'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500'
                }`}
              >
                Staff
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 px-1 ${
                  activeTab === 'reviews'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500'
                }`}
              >
                Reviews
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-lg p-6">
            {activeTab === 'services' && (
              <div className="space-y-4">
                {salon.services.map((service) => (
                  <div key={service.id} className="flex justify-between items-center py-2 border-b">
                    <div>
                      <h3 className="font-semibold">{service.name}</h3>
                      <p className="text-sm text-gray-600">{service.duration} mins</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-600">₹{service.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'staff' && (
              <div className="space-y-4">
                {salon.staff.map((member) => (
                  <div key={member.id} className="p-4 border rounded-lg">
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.experience} years experience</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <p className="text-gray-600">No reviews yet.</p>
            )}
          </div>
        </div>

        {/* Right Column - Booking & Info */}
        <div className="space-y-6">
          {/* Booking Card */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>
            <Link
              to={`/booking/${id}`}
              className="flex items-center justify-center space-x-2 w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700"
            >
              <Calendar className="h-5 w-5" />
              <span>Book Now</span>
            </Link>
          </div>

          {/* Info Card */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-xl font-semibold mb-4">Information</h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <p className="text-gray-600">{salon.address}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <p className="text-gray-600">{salon.phone}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <p className="text-gray-600">
                  {salon.opening_time} - {salon.closing_time}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalonDetail;
