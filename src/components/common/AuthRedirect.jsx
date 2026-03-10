import { Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useEffect } from 'react';

const AuthRedirect = ({ children }) => {
  const { user, token } = useAuthStore();
  const navigate = useNavigate();
  const isAuthenticated = !!token;

  console.log('AuthRedirect - User:', user);
  console.log('AuthRedirect - Token:', token);
  console.log('AuthRedirect - Is Authenticated:', isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === 'admin') {
        console.log('Admin logged in, redirecting to /admin via useEffect');
        navigate('/admin', { replace: true });
      } else if (user?.role === 'owner') {
        console.log('Owner logged in, redirecting to /dashboard');
        navigate('/dashboard', { replace: true });
      } else {
        console.log('Customer logged in, redirecting to /');
        navigate('/', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  if (isAuthenticated) {
    return null; // Don't render children, let useEffect handle redirect
  }

  console.log('Not authenticated, showing login page');
  return children;
};

export default AuthRedirect;