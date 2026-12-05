// File Path: my-website/src/pages/ForgotPasswordPage.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        setError('');

        try {
            const { data } = await axios.post('/api/auth/forgot-password', { email });
            setMessage(data.message);
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center py-10">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">Forgot Password</h1>
                <p className="text-center text-gray-600 mb-6">Enter your email and we'll send you a link to reset your password.</p>
                
                {message && <p className="p-3 bg-green-100 text-green-700 rounded-md text-sm mb-4">{message}</p>}
                {error && <p className="p-3 bg-red-100 text-red-700 rounded-md text-sm mb-4">{error}</p>}
                
                {!message && (
                  <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"><Mail/></span>
                          <input 
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="Your email address"
                              required
                              className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          />
                      </div>
                      <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60">
                          {isLoading ? 'Sending...' : 'Send Reset Link'}
                      </button>
                  </form>
                )}
                 <p className="text-center text-sm mt-6">
                    Remembered your password? <Link to="/" className="font-semibold text-blue-600 hover:underline">Back to Login</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;