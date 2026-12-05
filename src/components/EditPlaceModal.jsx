// File Path: my-website/src/components/EditPlaceModal.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EditPlaceModal = ({ placeId, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({ name: '', address: '', description: '', image: '', googleMapUrl: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!placeId) {
      setLoading(false);
      return;
    }
    const fetchPlaceData = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/places/${placeId}`);
        setFormData({
          name: data.name || '',
          address: data.address || '',
          description: data.description || '',
          image: data.image || '',
          googleMapUrl: data.googleMapUrl || '',
        });
        setError(null);
      } catch (err) {
        setError('Failed to load place data.');
      } finally {
        setLoading(false);
      }
    };
    fetchPlaceData();
  }, [placeId]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (placeId) await axios.put(`/api/places/${placeId}`, formData);
      else await axios.post('/api/places', formData);
      onUpdate();
    } catch (err) {
      alert(`Error: ${err.response?.data?.message || 'Please try again.'}`);
    }
  };

  const renderContent = () => {
    if (loading) return <p className="text-center">Loading...</p>;
    if (error) return <p className="text-center text-red-500">{error}</p>;
    
    return (
      <form onSubmit={handleSubmit}>
        {formData.image && <img src={formData.image} alt="Preview" className="w-full h-48 object-cover rounded mb-4" />}
        <div className="mb-4">
          <label className="block text-gray-700">Change Image</label>
          <input type="file" onChange={handleImageChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Address</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="w-full px-3 py-2 border rounded"></textarea>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Google Maps URL</label>
          <input type="text" name="googleMapUrl" value={formData.googleMapUrl} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="flex justify-end space-x-4 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Save Changes</button>
        </div>
      </form>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4">{placeId ? 'Edit Place' : 'Add New Place'}</h2>
        {renderContent()}
      </div>
    </div>
  );
};

export default EditPlaceModal;