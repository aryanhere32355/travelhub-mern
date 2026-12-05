// File Path: my-website/src/pages/FoodPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Edit, Trash2, PlusCircle } from 'lucide-react';
import EditFoodModal from '../components/EditFoodModal';

// 💡 --- COMPONENT MOVED OUTSIDE ---
// FoodCard is now its own standalone component.
const FoodCard = ({ food, onDelete, onEdit }) => {
    const { user } = useAuth();
    const placeholderImage = 'https://placehold.co/600x400/eee/ccc?text=Image+Not+Found';
    
    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group border border-gray-200">
            <Link to={`/food/${food._id}`}>
                <img
                    src={food.image || placeholderImage}
                    alt={food.name}
                    className="w-full h-48 object-cover"
                />
            </Link>
            <div className="p-4 relative">
                <h2 className="text-xl font-bold truncate">{food.name}</h2>
                <p className="text-sm text-gray-500 mb-2">{food.location}</p>
                <p className="text-gray-700 text-sm">
                    <span className="font-semibold">Best Items:</span> {food.bestItems?.join(', ')}
                </p>
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {user?.role === 'admin' && (
                        <button onClick={() => onEdit(food._id)} className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200" title="Edit Food">
                            <Edit size={16} />
                        </button>
                    )}
                    {(user?.role === 'admin' || user?.role === 'deleter') && (
                        <button onClick={() => onDelete(food._id)} className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200" title="Delete Food">
                            <Trash2 size={16} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const FoodPage = () => {
    const { user } = useAuth();
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingFoodId, setEditingFoodId] = useState(null);

    const fetchFoods = async () => {
        try { setLoading(true); const { data } = await axios.get(`/api/foods?search=${searchTerm}`); setFoods(data); setError(null); }
        catch (err) { setError('Failed to fetch food data.'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchFoods(); }, [searchTerm]);

const handleCreateFood = () => {
    if (!user) { alert("Please log in to add new food items."); return; }
    setEditingFoodId(null);
    setIsModalOpen(true);
};

    const handleDeleteFood = async (id) => {
        if (!user) { alert("Please log in to delete food items."); return; }
        if (window.confirm('Are you sure you want to delete this?')) {
            try { await axios.delete(`/api/foods/${id}`); fetchFoods(); }
            catch (err) { alert(`Error: ${err.response?.data?.message || 'Could not delete food item.'}`);}
        }
    };
    
    const handleEditFood = (id) => {
        setEditingFoodId(id);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingFoodId(null);
    };

    const handleUpdateSuccess = () => {
        handleCloseModal();
        fetchFoods();
    };

    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div>
            {isModalOpen && (
                <EditFoodModal
                    foodId={editingFoodId}
                    onClose={handleCloseModal}
                    onUpdate={handleUpdateSuccess}
                />
            )}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Find Food</h1>
                {(user?.role === 'admin' || user?.role === 'editor') && (
                    <button onClick={handleCreateFood} className="flex items-center bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition">
                        <PlusCircle size={20} className="mr-2" /> Add New Food
                    </button>
                )}
            </div>
            <div className="mb-8 max-w-lg mx-auto">
                <input type="text" placeholder="Search by dish, restaurant, or city..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
{loading && foods.length === 0 ? (
    <div className="text-center p-10">Loading Food...</div>
) : foods.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {foods.map(food => (
            <FoodCard key={food._id} food={food} onDelete={handleDeleteFood} onEdit={handleEditFood} />
        ))}
    </div>
) : (
    <div className="text-center p-10 text-gray-500">No results found.</div>
)}
        </div>
    );
};

export default FoodPage;