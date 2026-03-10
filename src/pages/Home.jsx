import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  Search, 
  Calendar, 
  Star, 
  Scissors, 
  Clock,
  Shield,
  Sparkles,
  ChevronRight,
  MapPin,
  Award,
  Users,
  Loader
} from 'lucide-react';
import { statsService } from '../services/statsService';
import { useAuthStore } from '../store/authStore'; // <-- ADD THIS IMPORT

const Home = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuthStore(); // <-- GET USER AUTH STATE
  const isAuthenticated = !!token; // <-- CHECK IF LOGGED IN

  const features = [
    {
      icon: Calendar,
      title: 'Smart Booking',
      description: 'AI-powered scheduling that finds the perfect slot for you',
      color: 'from-violet-500 to-purple-500',
      gradient: 'from-violet-50 to-purple-50',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600'
    },
    {
      icon: Star,
      title: 'Verified Reviews',
      description: 'Real feedback from real customers, no fake reviews allowed',
      color: 'from-amber-500 to-orange-500',
      gradient: 'from-amber-50 to-orange-50',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600'
    },
    {
      icon: Scissors,
      title: 'Expert Stylists',
      description: 'Top-rated professionals with years of experience',
      color: 'from-blue-500 to-indigo-500',
      gradient: 'from-blue-50 to-indigo-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      icon: Clock,
      title: 'No Waiting',
      description: 'Skip the line, arrive exactly at your booked time',
      color: 'from-emerald-500 to-teal-500',
      gradient: 'from-emerald-50 to-teal-50',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600'
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Your transactions are 100% safe and protected',
      color: 'from-rose-500 to-pink-500',
      gradient: 'from-rose-50 to-pink-50',
      iconBg: 'bg-rose-100',
      iconColor: 'text-rose-600'
    },
    {
      icon: Award,
      title: 'Loyalty Rewards',
      description: 'Earn points with every booking, redeem for free services',
      color: 'from-amber-500 to-yellow-500',
      gradient: 'from-amber-50 to-yellow-50',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600'
    }
  ];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await statsService.getPlatformStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Stat items with real data from database
  const statItems = [
    { 
      label: 'Happy Customers', 
      value: stats?.total_customers, 
      icon: Users,
      default: '0'
    },
    { 
      label: 'Salons Listed', 
      value: stats?.total_salons, 
      icon: MapPin,
      default: '0'
    },
    { 
      label: 'Services Offered', 
      value: stats?.total_services, 
      icon: Sparkles,
      default: '0'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Modern Gradient with Pattern */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.2"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/20">
              <Sparkles className="h-4 w-4 text-yellow-300 mr-2" />
              <span className="text-sm font-medium text-white">India's #1 Salon Booking Platform</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Your Hair, 
              <span className="block bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                Our Passion
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience the future of salon booking. Skip the wait, choose your stylist, 
              and get the perfect look - all from your phone.
            </p>

            {/* CTA Buttons - CONDITIONALLY RENDER BASED ON AUTH */}
            {!isAuthenticated ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/search"
                  className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-yellow-400 to-pink-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-2xl hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  <span>Find Salons Near You</span>
                  <Search className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </Link>
                
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-2xl text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <span>How It Works</span>
                  <ChevronRight className="h-5 w-5" />
                </Link>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/search"
                  className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-yellow-400 to-pink-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-2xl hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  <span>Find Salons Near You</span>
                  <Search className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </Link>
                
                {user?.role === 'customer' && (
                  <Link
                    to="/bookings"
                    className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-2xl text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
                  >
                    <span>My Bookings</span>
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                )}
                
                {user?.role === 'owner' && (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-2xl text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
                  >
                    <span>Go to Dashboard</span>
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                )}
              </div>
            )}

            {/* Stats - Now with REAL data from database */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
              {loading ? (
                <div className="col-span-3 flex justify-center">
                  <Loader className="h-8 w-8 text-yellow-300 animate-spin" />
                </div>
              ) : (
                statItems.map((stat, index) => {
                  const Icon = stat.icon;
                  const displayValue = stat.value 
                    ? Intl.NumberFormat('en-IN', { notation: 'compact' }).format(stat.value)
                    : stat.default;
                  
                  return (
                    <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                      <Icon className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-white">
                        {displayValue}+
                      </div>
                      <div className="text-gray-400">{stat.label}</div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#f9fafb" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Section - Modern Cards */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-600 font-medium text-sm mb-4">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need for
              <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Perfect Salon Experience
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've thought of everything so you can focus on looking your best
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Content */}
                  <div className="relative">
                    <div className={`w-16 h-16 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`h-8 w-8 ${feature.iconColor}`} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {feature.description}
                    </p>

                    {/* Learn More Link */}
                    <Link 
                      to="/features" 
                      className={`inline-flex items-center text-sm font-semibold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent hover:opacity-80 transition-opacity`}
                    >
                      Learn more 
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>

                  {/* Decorative Corner */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.color} rounded-tr-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Placeholder for future */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full text-blue-600 font-medium text-sm mb-4">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our 
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Customers Say
              </span>
            </h2>
            
            {/* Coming Soon Message */}
            <div className="mt-12 p-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl">
              <div className="max-w-2xl mx-auto text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-lg mb-6">
                  <Star className="h-10 w-10 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Reviews Coming Soon!
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  We're collecting authentic reviews from our customers. 
                  Check back soon to see what people are saying about their experiences.
                </p>
                <div className="flex justify-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-6 w-6 text-yellow-300 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Be the first to leave a review after your next appointment!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - CONDITIONALLY RENDER BASED ON AUTH */}
      {!isAuthenticated && (
        <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 py-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.2"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
              backgroundSize: '30px 30px'
            }}></div>
          </div>

          <div className="relative max-w-4xl mx-auto text-center px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Look?
            </h2>
            <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto">
              Join thousands of happy customers who have found their perfect salon match with makemyhair
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="group bg-white text-purple-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-300/30 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
              >
                <span>Get Started Free</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/contact"
                className="bg-purple-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-purple-800 transition-all duration-300 border border-purple-400"
              >
                Contact Sales
              </Link>
            </div>

            <p className="text-purple-200 mt-6 text-sm">
              No credit card required • Free for customers • 7-day free trial for salon owners
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;