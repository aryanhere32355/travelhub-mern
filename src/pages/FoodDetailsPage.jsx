// File Path: my-website/src/pages/FoodDetailsPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const FoodDetailsPage = () => {
  const { id } = useParams();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFoodDetails = async () => {
      try {
        const { data } = await axios.get(`/api/foods/${id}`);
        setFood(data);
      } catch (err) {
        setError('Could not fetch food details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchFoodDetails();
  }, [id]);

  if (loading) return <div className="text-center p-10">Loading details...</div>;
  if (error) return <div className="text-center p-10 text-red-500">{error}</div>;
  if (!food) return <div className="text-center p-10">Food shop not found.</div>;
  
  // Note: The logic for dynamically loading local images has been removed
  // as it's better to serve images directly from the backend uploads folder.
  const imageUrl = food.image ? food.image : 'https://placehold.co/800x400?text=Image+Not+Found';

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Link to="/food" className="text-blue-500 hover:underline mb-6 inline-block">&larr; Back to Food List</Link>
      
      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <img src={!food.image ? 'https://placehold.co/600x400/eee/ccc?text=Image+Not+Found' : /^(data:|http|\/)/.test(food.image) ? food.image : `/${food.image}`} alt={food.name} className="w-full h-64 md:h-96 object-cover" />
        <div className="p-6 md:p-8">
          {/* --- FIX: Changed food.shopName to food.name --- */}
          <h1 className="text-4xl font-bold mb-2">{food.name}</h1>
          <p className="text-gray-600 text-lg mb-6">{food.location}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Menu Section */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Menu</h2>
              <ul className="space-y-2">
                {food.menu?.map((item, index) => (
                  <li key={index} className="flex justify-between text-gray-700">
                    <span>{item.name}</span>
                    <span className="font-semibold">₹{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Order Now Section */}
            <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold mb-4">Order Now</h2>
                <div className="flex gap-4">
                    {food.deliveryLinks?.zomato && (
                        <a href={food.deliveryLinks.zomato} target="_blank" rel="noopener noreferrer" className="bg-red-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-red-600 transition-colors">
                        Zomato
                        </a>
                    )}
                    {food.deliveryLinks?.swiggy && (
                        <a href={food.deliveryLinks.swiggy} target="_blank" rel="noopener noreferrer" className="bg-orange-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-orange-600 transition-colors">
                        Swiggy
                        </a>
                    )}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetailsPage;