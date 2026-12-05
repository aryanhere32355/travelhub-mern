// File Path: my-website/src/pages/ProfilePage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth(); // The ProtectedRoute ensures the user exists here

  if (!user) {
    return <div className="text-center p-10">User data not available.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Profile</h1>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-500">Name</label>
          <p className="text-lg text-gray-900">{user.name}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Email</label>
          <p className="text-lg text-gray-900">{user.email}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Role</label>
          <p className="text-lg text-gray-900 capitalize font-semibold">{user.role}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-500">Joined On</label>
          <p className="text-lg text-gray-900">{new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;