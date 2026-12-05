import React from 'react';
import { Link } from 'react-router-dom';
import { Frown } from 'lucide-react';

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center text-center mt-10">
            <Frown className="w-24 h-24 text-blue-500 mb-6" />
            <h1 className="text-8xl font-bold text-gray-800">404</h1>
            <h2 className="text-3xl font-semibold text-gray-700 mt-4">Page Not Found</h2>
            <p className="text-gray-500 mt-2 text-lg">
                Sorry, the page you are looking for does not exist.
            </p>
            <Link 
                to="/" 
                className="mt-8 inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-transform transform hover:scale-105"
            >
                Go Back Home
            </Link>
        </div>
    );
};

export default NotFoundPage;

