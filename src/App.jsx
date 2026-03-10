import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import { useEffect } from 'react';

// Layout
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';
import SalonDetail from './pages/SalonDetail';
import Booking from './pages/Booking';
import Profile from './pages/Profile';

// Customer Pages
import BookingHistory from './pages/customer/BookingHistory';

// Owner Pages
import OwnerDashboard from './pages/owner/Dashboard';
import OwnerSalonManagement from './pages/owner/SalonManagement';
import OwnerStaffManagement from './pages/owner/StaffManagement';
import OwnerServiceManagement from './pages/owner/ServiceManagement';
import OwnerWallet from './pages/owner/Wallet';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUserManagement from './pages/admin/UserManagement';
import AdminOwnerApprovals from './pages/admin/OwnerApprovals';
import AdminSalonManagement from './pages/admin/SalonManagement';
import AdminServices from './pages/admin/AdminServices';
import AdminPaymentManagement from './pages/admin/PaymentManagement';
import AdminWalletManagement from './pages/admin/WalletManagement';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';

// Protected Route Components
import ProtectedRoute from './components/common/ProtectedRoute';
import AuthRedirect from './components/common/AuthRedirect';
import AdminRoute from './components/common/AdminRoute';

function App() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* Admin Routes - MUST BE BEFORE MainLayout */}
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUserManagement />} />
            <Route path="/admin/owners" element={<AdminOwnerApprovals />} />
            <Route path="/admin/salons" element={<AdminSalonManagement />} />
            <Route path="/admin/services" element={<AdminServices />} />
            <Route path="/admin/payments" element={<AdminPaymentManagement />} />
            <Route path="/admin/wallets" element={<AdminWalletManagement />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>

        {/* Main Layout Routes */}
        <Route path="/" element={<MainLayout />}>
          {/* Public Routes */}
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="salon/:id" element={<SalonDetail />} />
          
          {/* Auth Redirect Routes */}
          <Route path="login" element={
            <AuthRedirect>
              <Login />
            </AuthRedirect>
          } />
          <Route path="register" element={
            <AuthRedirect>
              <Register />
            </AuthRedirect>
          } />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="profile" element={<Profile />} />
            <Route path="booking/:salonId" element={<Booking />} />
            <Route path="bookings" element={<BookingHistory />} />
            
            {/* Owner Routes */}
            <Route path="dashboard" element={<OwnerDashboard />} />
            <Route path="salons/manage" element={<OwnerSalonManagement />} />
            <Route path="staff" element={<OwnerStaffManagement />} />
            <Route path="services" element={<OwnerServiceManagement />} />
            <Route path="wallet" element={<OwnerWallet />} />
          </Route>
        </Route>

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;