import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Lock, AlertTriangle, Eye, EyeOff } from 'lucide-react'; // Import Eye and EyeOff icons
import { useAuth } from '../context/AuthContext.jsx';

const ResetPasswordPage = () => {
    // --- STATE MANAGEMENT ---
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [tokenState, setTokenState] = useState('checking');
    
    // --- NEW STATE for password visibility ---
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

    // --- HOOKS ---
    const { token } = useParams();
    const navigate = useNavigate();
    const { login } = useAuth();

    // --- TOKEN VALIDATION ---
    useEffect(() => {
        const checkTokenValidity = async () => {
            if (!token) {
                setTokenState('invalid');
                return;
            }
            try {
                await axios.get(`/api/auth/validate-reset-token/${token}`);
                setTokenState('valid');
            } catch (err) {
                setTokenState('invalid');
            }
        };
        checkTokenValidity();
    }, [token]);

    // --- FORM SUBMISSION ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        // ... (handleSubmit logic remains the same)
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (password.length < 8) {
            setError('Password must be at least 8 characters long.');
            return;
        }
        setIsLoading(true);
        setMessage('');
        setError('');
        try {
            const { data } = await axios.put(`/api/auth/reset-password/${token}`, { password });
            setMessage('Password reset successfully! You are now logged in.');
            login(data);
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password.');
            setTokenState('invalid');
        } finally {
            setIsLoading(false);
        }
    };

    // --- RENDER LOGIC ---
    if (tokenState === 'checking') {
        // ... (loading state render remains the same)
    }
    if (tokenState === 'invalid') {
        // ... (invalid token render remains the same)
    }
    
    return (
        <div className="flex justify-center items-center py-10">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Set a New Password</h1>
                
                {message && <p className="p-3 bg-green-100 text-green-700 rounded-md text-sm mb-4">{message}</p>}
                {error && <p className="p-3 bg-red-100 text-red-700 rounded-md text-sm mb-4">{error}</p>}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* --- 'NEW PASSWORD' FIELD CHANGE --- */}
                    <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"><Lock/></span>
                        <input
                            type="text" // <-- This is now 'text' to be visible by default
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="New Password"
                            required
                            className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    {/* --- 'CONFIRM NEW PASSWORD' FIELD CHANGE --- */}
                    <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"><Lock/></span>
                        <input
                            type={isConfirmPasswordVisible ? 'text' : 'password'} // <-- Type is now dynamic
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm New Password"
                            required
                            className="w-full pl-12 pr-12 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" // Added more right padding
                        />
                        <button
                            type="button" // Important: prevents form submission
                            onClick={() => setIsConfirmPasswordVisible(prev => !prev)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            aria-label="Toggle password visibility"
                        >
                            {isConfirmPasswordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60">
                        {isLoading ? 'Updating...' : 'Reset Password'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPasswordPage;

