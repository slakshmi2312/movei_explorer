import React, { useState, useRef } from 'react';
import { IMAGE_BASE_URL_W500 } from '../services/tmdb';

const MovieRow = ({ title, movies }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const rowRef = useRef(null);

  const scroll = (direction) => {
    setIsScrolled(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo =
        direction === 'left'
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4 px-8 md:px-16">{title}</h2>
      <div className="relative group">
        <div
          ref={rowRef}
          className="flex overflow-x-scroll scrollbar-hide space-x-4 px-8 md:px-16 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies?.map((movie) => (
            <div
              key={movie.id}
              className="min-w-[200px] md:min-w-[300px] cursor-pointer transform transition-transform duration-300 hover:scale-110 hover:z-10"
            >
              <div className="relative group/item">
                <img
                  src={`${IMAGE_BASE_URL_W500}${movie.poster_path || movie.backdrop_path}`}
                  alt={movie.title || movie.name}
                  className="w-full h-auto rounded object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover/item:bg-opacity-60 transition-all duration-300 rounded flex items-center justify-center opacity-0 group-hover/item:opacity-100">
                  <div className="text-center px-4">
                    <h3 className="text-white font-semibold mb-2 text-sm md:text-base">
                      {movie.title || movie.name}
                    </h3>
                    <p className="text-gray-300 text-xs md:text-sm line-clamp-3">
                      {movie.overview?.substring(0, 100)}...
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 w-12 bg-black bg-opacity-50 hover:bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20"
        >
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 w-12 bg-black bg-opacity-50 hover:bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20"
        >
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
