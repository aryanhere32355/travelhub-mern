// File Path: my-website/src/pages/SettingsPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const SettingsPage = () => {
  const { user } = useAuth();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSetAdminPassword = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    try {
      const { data } = await axios.put('/api/users/profile/set-admin-password', { password });
      setMessage(data.message);
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Settings</h1>
      
      {user?.role === 'admin' && (
        <div className="bg-white shadow-md rounded-lg p-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Admin Security</h2>
          <form onSubmit={handleSetAdminPassword}>
            <div className="mb-4">
              <label htmlFor="admin-password" className="block text-sm font-medium text-gray-600">
                Set or Update Admin Action Password
              </label>
              <p className="text-xs text-gray-500 mb-2">
                This special password is required to perform sensitive actions.
              </p>
              <input
                type="password"
                id="admin-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded mt-1"
                placeholder="Enter new action password (min 6 characters)"
                required
              />
            </div>
            <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700">
              Save Admin Password
            </button>
            {message && <p className="text-sm text-green-600 mt-3">{message}</p>}
            {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
          </form>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;