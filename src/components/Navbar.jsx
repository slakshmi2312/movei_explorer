import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center space-x-8">
          <h1 className="text-3xl font-bold text-text-primary cursor-pointer" onClick={() => navigate('/')}>
            MOVIEFLIX
          </h1>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-text-primary hover:text-primary transition">Home</a>
            <a href="#" className="text-text-primary hover:text-primary transition">TV Shows</a>
            <a href="#" className="text-text-primary hover:text-primary transition">Movies</a>
            <a href="#" className="text-text-primary hover:text-primary transition">New & Popular</a>
            <a href="#" className="text-text-primary hover:text-primary transition">My List</a>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {user && (
            <div className="hidden md:flex items-center space-x-3">
              <span className="text-text-primary text-sm">Welcome, {user.username}</span>
              <button
                onClick={handleLogout}
                className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
              >
                Logout
              </button>
            </div>
          )}
          <svg className="w-6 h-6 text-text-primary cursor-pointer hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <div className="w-8 h-8 bg-primary rounded cursor-pointer"></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
