import React, { useState, useEffect } from 'react';
import { getTrendingMovies, IMAGE_BASE_URL } from '../services/tmdb';

const Hero = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedMovie = async () => {
      try {
        const movies = await getTrendingMovies();
        const featured = movies[Math.floor(Math.random() * movies.length)];
        setMovie(featured);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching featured movie:', error);
        setLoading(false);
      }
    };

    fetchFeaturedMovie();
  }, []);

  if (loading || !movie) {
    return (
      <div className="h-screen bg-netflix-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  return (
    <div
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%), url(${IMAGE_BASE_URL}${movie.backdrop_path})`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
      
      <div className="relative h-full flex flex-col justify-center px-8 md:px-16">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
            {movie.title || movie.name}
          </h1>
          <div className="flex items-center space-x-4 mb-4">
            <button className="bg-white text-black px-8 py-3 rounded font-semibold text-lg hover:bg-opacity-80 transition flex items-center space-x-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              <span>Play</span>
            </button>
            <button className="bg-gray-600 bg-opacity-70 text-white px-8 py-3 rounded font-semibold text-lg hover:bg-opacity-90 transition flex items-center space-x-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>More Info</span>
            </button>
          </div>
          <p className="text-lg md:text-xl text-gray-300 drop-shadow-lg leading-relaxed">
            {truncate(movie.overview, 200)}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-netflix-black to-transparent"></div>
    </div>
  );
};

export default Hero;
