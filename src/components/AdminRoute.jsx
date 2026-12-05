// File Path: my-website/src/components/AdminRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = () => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    // Show a loading indicator while user status is being checked
    return <div>Loading...</div>;
  }

  // If authenticated and the user is an admin, allow access.
  // Otherwise, redirect them to the home page.
  return isAuthenticated && user?.role === 'admin' ? <Outlet /> : <Navigate to="/" replace />;
};

export default AdminRoute;