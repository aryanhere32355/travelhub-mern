// File: my-website/src/pages/HotelsPage.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
// ✅ 1. Import an icon to use in our new button
import { ExternalLink } from 'lucide-react';

const ProviderCard = ({ providerData }) => {
    // This function loads your local images from the assets folder.
    const getImageUrl = (logoFileName) => {
        try {
            return new URL(`../assets/images/logos/${logoFileName}`, import.meta.url).href;
        } catch (error) {
            console.error("Error creating image URL:", error);
            return 'https://placehold.co/300x150/eee/ccc?text=Logo+Not+Found';
        }
    };

    return (
        <a 
            href={providerData.websiteUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200 group"
        >
            {/* Image section */}
            <div className="w-full h-40 flex items-center justify-center p-4 bg-gray-50">
                <img 
                    src={getImageUrl(providerData.logo)} 
                    alt={`${providerData.provider} logo`}
                    className="max-h-full max-w-full object-contain"
                />
            </div>
            {/* Content section */}
            <div className="p-4 text-center">
                <h2 className="text-xl font-bold text-gray-800">{providerData.provider}</h2>
                <p className="text-sm text-gray-500 mt-1">Official Booking Partner</p>
                <div className="mt-4">
                     {/* ✅ 2. This is the new, improved button styling */}
                     <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold text-sm shadow-md group-hover:shadow-lg group-hover:from-blue-600 group-hover:to-blue-700 transform group-hover:scale-105 transition-all duration-300">
                        Book Now
                        <ExternalLink size={16} />
                    </span>
                </div>
            </div>
        </a>
    );
};


const HotelsPage = () => {
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProviders = async () => {
            try {
                const { data } = await axios.get('/api/hotels/providers');
                setProviders(data);
            } catch (err) {
                setError('Failed to fetch hotel providers.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProviders();
    }, []);

    if (loading) {
        return <div className="text-center p-10">Loading Booking Options...</div>;
    }

    if (error) {
        return <div className="text-center p-10 text-red-500">{error}</div>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Book a Hotel</h1>
            <p className="text-gray-600 mb-8">
                Choose your preferred hotel booking service. You will be redirected to their official website to complete your booking.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {providers.map(provider => (
                    <ProviderCard key={provider.provider} providerData={provider} />
                ))}
            </div>
        </div>
    );
};

export default HotelsPage;