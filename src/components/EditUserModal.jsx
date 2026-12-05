// File Path: my-website/src/components/EditUserModal.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EditUserModal = ({ userId, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({ name: '', email: '', role: 'user' });
  const [loading, setLoading] = useState(true);
  const [adminPassword, setAdminPassword] = useState('');

  useEffect(() => {
    let isMounted = true; // Flag to prevent state update on unmounted component
    const fetchUserData = async () => {
      try {
        const { data } = await axios.get(`/api/users/${userId}`);
        if (isMounted) {
          setFormData({ name: data.name, email: data.email, role: data.role });
        }
      } catch (error) {
        console.error("Failed to fetch user data", error);
        if (isMounted) {
            alert('Could not load user data. Please close the modal and try again.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchUserData();
    return () => { isMounted = false; }; // Cleanup function on component unmount
  }, [userId]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!adminPassword) {
        alert('Please enter your admin confirmation password to save changes.');
        return;
    }
    try {
      await axios.put(`/api/users/${userId}`, { ...formData, adminPassword });
      onUpdate();
    } catch (err) {
      alert(`Error updating user: ${err.response?.data?.message}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Edit User</h2>
        {loading ? (
            <div className="text-center py-4">Loading...</div>
        ) : (
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700">Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Role</label>
                    <select name="role" value={formData.role} onChange={handleChange} className="w-full px-3 py-2 border rounded">
                        <option value="user">User</option>
                        <option value="editor">Editor</option>
                        <option value="deleter">Deleter</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                <hr className="my-6" />
                <div className="mb-6">
                    <label className="block text-gray-700 font-bold">Admin Confirmation</label>
                    <p className="text-sm text-gray-500 mb-2">Enter your special admin password to save changes.</p>
                    <input
                    type="password"
                    placeholder="Admin Action Password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-red-300 rounded focus:ring-red-500 focus:border-red-500"
                    required
                    />
                </div>
                <div className="flex justify-end space-x-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Confirm & Save</button>
                </div>
            </form>
        )}
      </div>
    </div>
  );
};

export default EditUserModal;