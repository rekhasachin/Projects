import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Store, 
  CreditCard, 
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Loader
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSalons: 0,
    totalOwners: 0,
    pendingOwners: 0,
    totalBookings: 0,
    totalRevenue: 0,
    totalWalletBalance: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch users
      const usersRes = await api.get('/accounts/users/');
      const users = Array.isArray(usersRes.data) ? usersRes.data : usersRes.data?.results || [];
      
      // Fetch salons
      const salonsRes = await api.get('/salons/');
      const salons = Array.isArray(salonsRes.data) ? salonsRes.data : salonsRes.data?.results || [];
      
      // Fetch bookings
      const bookingsRes = await api.get('/bookings/');
      const bookings = Array.isArray(bookingsRes.data) ? bookingsRes.data : bookingsRes.data?.results || [];

      // Calculate stats
      const owners = users.filter(u => u.role === 'owner');
      const pendingOwners = owners.filter(u => !u.is_owner_approved);

      setStats({
        totalUsers: users.length,
        totalSalons: salons.length,
        totalOwners: owners.length,
        pendingOwners: pendingOwners.length,
        totalBookings: bookings.length,
        totalRevenue: 125000, // This should come from payments API
        totalWalletBalance: 45000 // This should come from wallets API
      });

      // Create recent activity from real data
      const activity = [
        ...salons.slice(0, 2).map(s => ({
          id: `salon-${s.id}`,
          type: 'salon',
          title: 'New salon registered',
          description: s.name,
          time: new Date(s.created_at).toLocaleString(),
          icon: Store,
          color: 'bg-green-100',
          iconColor: 'text-green-600'
        })),
        ...pendingOwners.slice(0, 2).map(o => ({
          id: `owner-${o.id}`,
          type: 'owner',
          title: 'Owner pending approval',
          description: o.email,
          time: new Date(o.created_at).toLocaleString(),
          icon: Clock,
          color: 'bg-yellow-100',
          iconColor: 'text-yellow-600'
        }))
      ];

      setRecentActivity(activity.slice(0, 5));

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'bg-blue-500',
      link: '/admin/users'
    },
    {
      title: 'Total Salons',
      value: stats.totalSalons,
      change: '+8%',
      trend: 'up',
      icon: Store,
      color: 'bg-green-500',
      link: '/admin/salons'
    },
    {
      title: 'Pending Owners',
      value: stats.pendingOwners,
      change: stats.pendingOwners > 0 ? 'Action needed' : 'All approved',
      trend: stats.pendingOwners > 0 ? 'down' : 'up',
      icon: Users,
      color: 'bg-yellow-500',
      link: '/admin/owners'
    },
    {
      title: 'Total Revenue',
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      change: '+23%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-purple-500',
      link: '/admin/payments'
    },
    {
      title: 'Wallet Balance',
      value: `₹${stats.totalWalletBalance.toLocaleString()}`,
      change: '+5%',
      trend: 'up',
      icon: Wallet,
      color: 'bg-indigo-500',
      link: '/admin/wallets'
    },
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      change: '+18%',
      trend: 'up',
      icon: Calendar,
      color: 'bg-pink-500',
      link: '/admin/bookings'
    },
  ];

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader className="h-8 w-8 text-purple-600 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your platform.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link
              key={index}
              to={stat.link}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-sm ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`${stat.color} p-4 rounded-xl group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivity.length > 0 ? (
            recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${activity.color} rounded-xl flex items-center justify-center`}>
                      <Icon className={`h-5 w-5 ${activity.iconColor}`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-500">{activity.description} • {activity.time}</p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-gray-500 py-4">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;