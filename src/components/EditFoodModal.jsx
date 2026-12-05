// File Path: my-website/src/components/EditFoodModal.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EditFoodModal = ({ foodId, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({ 
    name: '', 
    location: '', 
    bestItems: '', 
    image: '',
    deliveryLinks: { zomato: '', swiggy: '' } 
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
       if (!foodId) { setLoading(false);
       return; }
    const fetchFoodData = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/foods/${foodId}`);
        setFormData({
          name: data.name || '',
          location: data.location || '',
          bestItems: (data.bestItems || []).join(', '),
          image: data.image || '',
          deliveryLinks: {
            zomato: data.deliveryLinks?.zomato || '',
            swiggy: data.deliveryLinks?.swiggy || ''
          }
        });
        setError(null);
      } catch (err) {
        setError('Failed to load food data.');
      } finally {
        setLoading(false);
      }
    };
    fetchFoodData();
  }, [foodId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'zomato' || name === 'swiggy') {
        setFormData(prev => ({
            ...prev,
            deliveryLinks: { ...prev.deliveryLinks, [name]: value }
        }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // --- FIX START: Replaced the image upload logic ---
  // This now uses the same working method as EditPlaceModal.jsx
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
  // --- FIX END ---

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        bestItems: formData.bestItems.split(',').map(i => i.trim()).filter(Boolean),
      };
      if (foodId) await axios.put(`/api/foods/${foodId}`, payload);
      else await axios.post('/api/foods', payload);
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
          {/* --- FIX: The onChange handler is now handleImageChange --- */}
          <input type="file" onChange={handleImageChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Restaurant Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Location</label>
          <input type="text" name="location" value={formData.location} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Best Items (comma-separated)</label>
          <input type="text" name="bestItems" value={formData.bestItems} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Zomato Link</label>
          <input type="text" name="zomato" value={formData.deliveryLinks.zomato} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Swiggy Link</label>
          <input type="text" name="swiggy" value={formData.deliveryLinks.swiggy} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="flex justify-end space-x-4 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Save Changes</button>
        </div>
      </form>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg max-h-full overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">{foodId ? 'Edit Food Item' : 'Add New Food'}</h2>
        {renderContent()}
      </div>
    </div>
  );
};

export default EditFoodModal;