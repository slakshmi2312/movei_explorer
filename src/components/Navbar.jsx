import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-netflix-black' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center space-x-8">
          <h1 className="text-3xl font-bold text-netflix-red">MOVIEFLIX</h1>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-white hover:text-gray-300 transition">Home</a>
            <a href="#" className="text-white hover:text-gray-300 transition">TV Shows</a>
            <a href="#" className="text-white hover:text-gray-300 transition">Movies</a>
            <a href="#" className="text-white hover:text-gray-300 transition">New & Popular</a>
            <a href="#" className="text-white hover:text-gray-300 transition">My List</a>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <svg className="w-6 h-6 text-white cursor-pointer hover:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <div className="w-8 h-8 bg-netflix-red rounded cursor-pointer"></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
