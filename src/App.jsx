import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import {
  getTrendingMovies,
  getTopRatedMovies,
  getPopularMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  getMovieGenres,
  getMoviesByGenre,
} from './services/tmdb';

function App() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllMovies = async () => {
      try {
        setLoading(true);
        
        // Fetch all movie categories in parallel
        const [
          trending,
          topRated,
          popular,
          nowPlaying,
          upcoming,
          genres,
        ] = await Promise.all([
          getTrendingMovies(),
          getTopRatedMovies(),
          getPopularMovies(),
          getNowPlayingMovies(),
          getUpcomingMovies(),
          getMovieGenres(),
        ]);

        setTrendingMovies(trending);
        setTopRatedMovies(topRated);
        setPopularMovies(popular);
        setNowPlayingMovies(nowPlaying);
        setUpcomingMovies(upcoming);

        // Get Action and Comedy genre IDs
        const actionGenre = genres.find((g) => g.name === 'Action');
        const comedyGenre = genres.find((g) => g.name === 'Comedy');

        if (actionGenre) {
          const action = await getMoviesByGenre(actionGenre.id);
          setActionMovies(action);
        }

        if (comedyGenre) {
          const comedy = await getMoviesByGenre(comedyGenre.id);
          setComedyMovies(comedy);
        }

        setLoading(false);
      } catch (error) {
        console.error('Error fetching movies:', error);
        setLoading(false);
      }
    };

    fetchAllMovies();
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-netflix-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading movies...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      <Hero />
      
      <div className="pt-8 pb-16">
        {trendingMovies.length > 0 && (
          <MovieRow title="Trending Now" movies={trendingMovies} />
        )}
        {topRatedMovies.length > 0 && (
          <MovieRow title="Top Rated" movies={topRatedMovies} />
        )}
        {popularMovies.length > 0 && (
          <MovieRow title="Popular on MovieFlix" movies={popularMovies} />
        )}
        {nowPlayingMovies.length > 0 && (
          <MovieRow title="Now Playing" movies={nowPlayingMovies} />
        )}
        {upcomingMovies.length > 0 && (
          <MovieRow title="Coming Soon" movies={upcomingMovies} />
        )}
        {actionMovies.length > 0 && (
          <MovieRow title="Action Movies" movies={actionMovies} />
        )}
        {comedyMovies.length > 0 && (
          <MovieRow title="Comedy Movies" movies={comedyMovies} />
        )}
      </div>
    </div>
  );
}

export default App;
