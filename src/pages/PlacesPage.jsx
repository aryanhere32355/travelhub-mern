// File Path: my-website/src/pages/PlacesPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MapPin, Edit, Trash2, PlusCircle } from 'lucide-react';
import EditPlaceModal from '../components/EditPlaceModal';

// 💡 --- COMPONENT MOVED OUTSIDE ---
// PlaceCard is now its own standalone component.
const PlaceCard = ({ place, onDelete, onEdit }) => {
    const { user } = useAuth();
    const placeholderImage = 'https://placehold.co/600x400/eee/ccc?text=Image+Not+Found';

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200 group">
            <div className="w-full h-48 bg-gray-200">
                <img
                    src={!place.image ? placeholderImage : /^(data:|http|\/)/.test(place.image) ? place.image : `/${place.image}`}
                    alt={place.name}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-4 relative">
                <h2 className="text-xl font-bold text-gray-800">{place.name}</h2>
                <div className="flex items-center mt-2 text-sm text-gray-500">
                    <MapPin size={14} className="mr-1.5 flex-shrink-0" /> <span>{place.address}</span>
                </div>
                <p className="text-gray-600 mt-2 text-sm">{place.description}</p>
                <div className="mt-4">
                    <a href={place.googleMapUrl} target="_blank" rel="noopener noreferrer" className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold">
                        See on Google Maps
                    </a>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {user?.role === 'admin' && (
                        <button onClick={() => onEdit(place._id)} className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200" title="Edit Place">
                            <Edit size={16} />
                        </button>
                    )}
                    {(user?.role === 'admin' || user?.role === 'deleter') && (
                        <button onClick={() => onDelete(place._id)} className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200" title="Delete Place">
                            <Trash2 size={16} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const PlacesPage = () => {
    const { user } = useAuth();
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlaceId, setEditingPlaceId] = useState(null);

    const fetchPlaces = async () => {
        try { setLoading(true); const { data } = await axios.get(`/api/places?search=${searchTerm}`); setPlaces(data); setError(null); }
        catch (err) { setError('Failed to fetch tourist places.'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchPlaces(); }, [searchTerm]);

    const handleCreatePlace = () => {
        if (!user) { alert("Please log in to add new places."); return; }
        setEditingPlaceId(null);
        setIsModalOpen(true);
    };

    const handleDeletePlace = async (id) => {
        if (!user) { alert("Please log in to delete places."); return; }
        if (window.confirm('Are you sure you want to delete this?')) {
            try { await axios.delete(`/api/places/${id}`); fetchPlaces(); }
            catch (err) { alert(`Error: ${err.response?.data?.message || 'Could not delete place.'}`); }
        }
    };

    const handleEditPlace = (id) => {
        setEditingPlaceId(id);
        setIsModalOpen(true);
    };
    
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingPlaceId(null);
    };

    const handleUpdateSuccess = () => {
        handleCloseModal();
        fetchPlaces();
    };

    
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div>
            {isModalOpen && (
                <EditPlaceModal
                    placeId={editingPlaceId}
                    onClose={handleCloseModal}
                    onUpdate={handleUpdateSuccess}
                />
            )}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Tourist Places</h1>
                {(user?.role === 'admin' || user?.role === 'editor') && (
                    <button onClick={handleCreatePlace} className="flex items-center bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition">
                        <PlusCircle size={20} className="mr-2" /> Add New Place
                    </button>
                )}
            </div>
            <div className="mb-8 max-w-lg mx-auto">
                <input type="text" placeholder="Search by place, city, or description..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
{loading && places.length === 0 ? (
    <div className="text-center p-10">Loading Tourist Places...</div>
) : places.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {places.map(place => (
            <PlaceCard key={place._id} place={place} onDelete={handleDeletePlace} onEdit={handleEditPlace} />
        ))}
    </div>
) : (
    <div className="text-center p-10 text-gray-500">No results found.</div>
)}
        </div>
    );
};

export default PlacesPage;