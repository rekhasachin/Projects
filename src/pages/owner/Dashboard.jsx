import { Link } from 'react-router-dom';
import { Store, Users, Scissors, Wallet, Calendar, Star } from 'lucide-react';

const OwnerDashboard = () => {
  const stats = [
    { label: 'Total Bookings', value: '156', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Total Staff', value: '8', icon: Users, color: 'bg-green-500' },
    { label: 'Services', value: '12', icon: Scissors, color: 'bg-purple-500' },
    { label: 'Wallet Balance', value: '₹2,450', icon: Wallet, color: 'bg-yellow-500' },
  ];

  const recentBookings = [
    { id: 1, customer: 'Rahul Sharma', service: 'Haircut', time: '10:30 AM', status: 'confirmed' },
    { id: 2, customer: 'Priya Patel', service: 'Facial', time: '11:00 AM', status: 'pending' },
    { id: 3, customer: 'Amit Kumar', service: 'Hair Color', time: '12:30 PM', status: 'confirmed' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Owner Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Link to="/salons/manage" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <Store className="h-8 w-8 text-blue-600 mb-3" />
          <h2 className="text-lg font-semibold">Manage Salon</h2>
          <p className="text-gray-600">Update salon details, hours, and images</p>
        </Link>

        <Link to="/staff" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <Users className="h-8 w-8 text-green-600 mb-3" />
          <h2 className="text-lg font-semibold">Manage Staff</h2>
          <p className="text-gray-600">Add or update staff members and schedules</p>
        </Link>

        <Link to="/services" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <Scissors className="h-8 w-8 text-purple-600 mb-3" />
          <h2 className="text-lg font-semibold">Manage Services</h2>
          <p className="text-gray-600">Update services, prices, and durations</p>
        </Link>

        <Link to="/wallet" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <Wallet className="h-8 w-8 text-yellow-600 mb-3" />
          <h2 className="text-lg font-semibold">Wallet</h2>
          <p className="text-gray-600">Recharge wallet and view transactions</p>
        </Link>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Bookings</h2>
        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div key={booking.id} className="flex items-center justify-between py-2 border-b">
              <div>
                <p className="font-medium">{booking.customer}</p>
                <p className="text-sm text-gray-600">{booking.service} at {booking.time}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                booking.status === 'confirmed' 
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {booking.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;