import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

interface ProtectedRouteProps {
  allowedRole?: 'ADMIN' | 'STUDENT';
}

const ProtectedRoute = ({ allowedRole }: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    // Role mismatch, redirect to appropriate dashboard
    return user.role === 'ADMIN' 
      ? <Navigate to="/admin" replace />
      : <Navigate to="/student" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
