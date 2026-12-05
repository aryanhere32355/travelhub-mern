// File: my-website/src/components/Header.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { User, LogOut, Settings, Shield } from 'lucide-react'; // 💡 IMPORT SHIELD ICON

const Header = ({ onLoginClick }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [userMenuRef]);

  const linkClass = ({ isActive }) =>
    isActive ? "text-blue-800 font-semibold" : "text-black font-medium hover:text-gray-700 transition-colors";

  return (
    <header className="bg-[rgb(227,215,215)] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="font-bold text-[xx-large] text-[rgb(8,19,44)]">
          <Link to="/">TravelHub</Link>
        </h1>

        <nav className="hidden md:flex space-x-6 text-[large]">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/hotels" className={linkClass}>Hotels</NavLink>
          <NavLink to="/places" className={linkClass}>Places</NavLink>
          <NavLink to="/food" className={linkClass}>Food</NavLink>
          <NavLink to="/rides" className={linkClass}>Rides</NavLink>
          <NavLink to="/tickets" className={linkClass}>Tickets</NavLink>
          <NavLink to="/tripwizard" className={linkClass}>TripWizard</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        <div className="flex items-center">
          {isAuthenticated ? (
            <div className="relative" ref={userMenuRef}>
              <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center space-x-2 focus:outline-none">
                <span className={`w-10 h-10 flex items-center justify-center font-bold text-lg rounded-full ring-2 ring-offset-2 ${
                    user.role === 'admin' ? 'bg-red-600 ring-red-500' : 'bg-blue-600 ring-blue-500'
                } text-white`}>
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </button>
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 border z-50">
                  <div className="px-4 py-3 border-b">
                      <p className="font-semibold text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-500 truncate">{user.email}</p>
                  </div>
                  {/* 💡 --- ADDED ADMIN PANEL LINK (ONLY VISIBLE TO ADMINS) --- */}
                  {user.role === 'admin' && (
                      <Link to="/admin/users" className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium" onClick={() => setIsUserMenuOpen(false)}>
                          <Shield size={16} className="mr-2" /> Admin Panel
                      </Link>
                  )}
                  <Link to="/profile" className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsUserMenuOpen(false)}>
                      <User size={16} className="mr-2" /> Profile
                  </Link>
                  <Link to="/settings" className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsUserMenuOpen(false)}>
                      <Settings size={16} className="mr-2" /> Settings
                  </Link>
                  <button onClick={() => { logout(); setIsUserMenuOpen(false); }} className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <LogOut size={16} className="mr-2" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={onLoginClick} className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#c1ac0c] to-yellow-200 text-gray-900 font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all">
              Login/Sign up
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;