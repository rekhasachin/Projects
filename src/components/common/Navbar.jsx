import { Link, useNavigate } from 'react-router-dom';
import { 
  Scissors, 
  User, 
  LogOut, 
  Calendar, 
  Search,
  Wallet,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-md opacity-60 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-xl">
                <Scissors className="h-6 w-6 text-white" />
              </div>
            </div>
            <span className="font-bold text-2xl">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                MakeMy
              </span>
              <span className="text-gray-900">Hair</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <NavLink to="/search" icon={Search}>Search</NavLink>

            {user ? (
              <>
                {user.role === 'customer' && (
                  <NavLink to="/bookings" icon={Calendar}>My Bookings</NavLink>
                )}

                {user.role === 'owner' && (
                  <>
                    <NavLink to="/dashboard">Dashboard</NavLink>
                    <NavLink to="/wallet" icon={Wallet}>Wallet</NavLink>
                  </>
                )}

                {/* Profile Dropdown - Fixed with click handler */}
                <div className="relative ml-2" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center space-x-2 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 px-4 py-2 rounded-xl text-gray-700 transition-all duration-300 border border-purple-100"
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">{user.username}</span>
                  </button>
                  
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-purple-100 overflow-hidden animate-fadeIn">
                      <Link 
                        to="/profile" 
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <User className="h-4 w-4 text-purple-600" />
                        <span>Profile</span>
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setDropdownOpen(false);
                        }}
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 transition-all duration-300 w-full text-left"
                      >
                        <LogOut className="h-4 w-4 text-red-600" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3 ml-4">
                <Link
                  to="/login"
                  className="px-5 py-2 text-gray-700 hover:text-purple-600 font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="relative group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2 rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
                >
                  <span className="relative z-10">Register</span>
                  <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-center text-purple-600 hover:from-purple-100 hover:to-pink-100 transition-all duration-300"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-purple-100 animate-slideDown">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <MobileNavLink to="/search" icon={Search} onClick={() => setIsOpen(false)}>Search</MobileNavLink>
            
            {user ? (
              <>
                {user.role === 'customer' && (
                  <MobileNavLink to="/bookings" icon={Calendar} onClick={() => setIsOpen(false)}>My Bookings</MobileNavLink>
                )}
                {user.role === 'owner' && (
                  <>
                    <MobileNavLink to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</MobileNavLink>
                    <MobileNavLink to="/wallet" icon={Wallet} onClick={() => setIsOpen(false)}>Wallet</MobileNavLink>
                  </>
                )}
                <MobileNavLink to="/profile" icon={User} onClick={() => setIsOpen(false)}>Profile</MobileNavLink>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center space-x-3 w-full px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 rounded-xl transition-all duration-300"
                >
                  <LogOut className="h-5 w-5 text-red-600" />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <div className="space-y-2 pt-2">
                <Link
                  to="/login"
                  className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-xl font-medium transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300 text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

// Desktop NavLink Component
const NavLink = ({ to, children, icon: Icon }) => (
  <Link
    to={to}
    className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-purple-600 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 group"
  >
    {Icon && <Icon className="h-4 w-4 group-hover:scale-110 transition-transform" />}
    <span className="font-medium">{children}</span>
  </Link>
);

// Mobile NavLink Component
const MobileNavLink = ({ to, children, icon: Icon, onClick }) => (
  <Link
    to={to}
    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-xl transition-all duration-300 group"
    onClick={onClick}
  >
    {Icon && <Icon className="h-5 w-5 text-purple-600 group-hover:scale-110 transition-transform" />}
    <span className="font-medium">{children}</span>
  </Link>
);

export default Navbar;