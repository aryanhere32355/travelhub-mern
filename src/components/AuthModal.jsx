import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { X, Mail, Lock, User, Key } from 'lucide-react';

const AuthModal = ({ isOpen, onClose }) => {
  const { login } = useAuth();
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', otp: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode('login');
      setFormData({ name: '', email: '', password: '', otp: '' });
      setError('');
    }
  }, [isOpen]);

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSendOtp = async (e) => {
    e.preventDefault();

    // --- THIS IS THE FIX ---
    // Add a check to ensure the email is not empty before making the API call.
    if (!formData.email) {
        setError('Please enter a valid email address.');
        return;
    }
    // ----------------------

    setIsLoading(true); setError('');
    try {
      await axios.post('/api/auth/send-otp', { email: formData.email });
      setMode('otp');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true); setError('');
    try {
      const { data } = await axios.post('/api/auth/verify-otp-register', formData);
      login(data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true); setError('');
    try {
      const { data } = await axios.post('/api/auth/login', { email: formData.email, password: formData.password });
      login(data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">
            {mode === 'login' && 'Welcome Back'}
            {mode === 'email' && 'Register: Step 1 of 2'}
            {mode === 'otp' && 'Register: Step 2 of 2'}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full text-gray-500"><X size={24} /></button>
        </div>
        <div className="p-6">
          {error && <p className="p-3 bg-red-100 text-red-700 rounded-md text-sm mb-4">{error}</p>}
          
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <InputField icon={<Mail/>} name="email" type="email" placeholder="Email" onChange={handleInputChange} required/>
              <InputField icon={<Lock/>} name="password" type="password" placeholder="Password" onChange={handleInputChange} required/>
              <div className="text-right text-sm">
                <Link to="/forgot-password" onClick={onClose} className="font-semibold text-blue-600 hover:underline">
                    Forgot Password?
                </Link>
              </div>
              <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60">
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
              <p className="text-center text-sm">No account? <button type="button" onClick={() => {setError(''); setMode('email')}} className="font-semibold text-blue-600 hover:underline">Register</button></p>
            </form>
          )}

          {mode === 'email' && (
             <form onSubmit={handleSendOtp} className="space-y-4">
               <p className="text-sm text-gray-600 text-center">Enter your email to receive a verification code.</p>
               <InputField icon={<Mail/>} name="email" type="email" placeholder="Email" onChange={handleInputChange} required/>
               <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60">
                {isLoading ? 'Sending...' : 'Send OTP'}
               </button>
               <p className="text-center text-sm">Have an account? <button type="button" onClick={() => {setError(''); setMode('login')}} className="font-semibold text-blue-600 hover:underline">Login</button></p>
            </form>
          )}
          
          {mode === 'otp' && (
             <form onSubmit={handleRegister} className="space-y-4">
                <p className="text-sm text-gray-600 text-center">An OTP has been sent to <strong>{formData.email}</strong>. Please enter it below.</p>
                <InputField icon={<Key/>} name="otp" placeholder="Enter 6-Digit OTP" onChange={handleInputChange} required maxLength="6"/>
                <InputField icon={<User/>} name="name" placeholder="Full Name" onChange={handleInputChange} required/>
                <InputField icon={<Lock/>} name="password" type="password" placeholder="Create Password" onChange={handleInputChange} required/>
                <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60">
                    {isLoading ? 'Registering...' : 'Complete Registration'}
                </button>
             </form>
          )}
        </div>
      </div>
    </div>
  );
};

const InputField = ({ icon, ...props }) => (
    <div className="relative">
        <span className="absolute left-3.5 top-1-2 -translate-y-1-2 text-gray-400">{icon}</span>
        <input {...props} className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"/>
    </div>
);

export default AuthModal;
