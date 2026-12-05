import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, XCircle } from 'lucide-react';

const VerifyEmailPage = () => {
    const { token } = useParams();
    const [status, setStatus] = useState('verifying'); // 'verifying', 'success', or 'error'
    const [message, setMessage] = useState('Verifying your email, please wait...');

    useEffect(() => {
        if (token) {
            const verifyToken = async () => {
                try {
                    await axios.post('/api/auth/verify-email', { token });
                    setStatus('success');
                    setMessage('Your email has been successfully verified! You can now log in.');
                } catch (err) {
                    setStatus('error');
                    setMessage(err.response?.data?.message || 'The verification link is invalid or has expired.');
                }
            };
            verifyToken();
        } else {
            setStatus('error');
            setMessage('No verification token provided.');
        }
    }, [token]);

    return (
        <div className="flex items-center justify-center mt-10">
            <div className="text-center p-8 max-w-lg mx-auto bg-white shadow-xl rounded-lg border border-gray-200">
                {status === 'success' && <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />}
                {status === 'error' && <XCircle className="mx-auto h-16 w-16 text-red-500 mb-4" />}
                
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Email Verification</h1>
                <p className={`text-lg mb-8 ${status === 'error' ? 'text-red-600' : 'text-gray-600'}`}>
                    {message}
                </p>
                <Link 
                    to="/" 
                    className="bg-blue-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-700 transition-transform transform hover:scale-105"
                >
                    Go to Homepage
                </Link>
            </div>
        </div>
    );
};

export default VerifyEmailPage;

