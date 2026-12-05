// File Path: my-website/src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  // While the app is checking for a user session, show a loading indicator.
  if (loading) {
    return <div className="text-center p-10">Loading...</div>;
  }

  // Once the check is complete, either show the protected page or redirect.
  // The <Outlet /> renders the actual page (e.g., ProfilePage).
  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;