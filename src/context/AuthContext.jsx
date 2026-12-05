// File Path: my-website/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// This line is essential for telling axios to send the httpOnly cookie with every request.
axios.defaults.withCredentials = true;

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get('/api/auth/profile');
        setUser(data);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // After a successful API login, the cookie is already set by the server.
  // We just need to update the user state in our app.
  const login = (userData) => {
    setUser(userData.user);
  };

  const logout = async () => {
    try {
        await axios.post('/api/auth/logout');
        setUser(null);
    } catch (error) {
        console.error("Logout failed", error);
    }
  };

  const value = { user, loading, login, logout, isAuthenticated: !!user };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};