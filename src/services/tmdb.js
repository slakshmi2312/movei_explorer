import axios from 'axios';
import { API_KEY, BASE_URL, IMAGE_BASE_URL, IMAGE_BASE_URL_W500 } from '../config/api.js';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const getTrendingMovies = async () => {
  const response = await api.get('/trending/movie/week');
  return response.data.results;
};

export const getTopRatedMovies = async () => {
  const response = await api.get('/movie/top_rated');
  return response.data.results;
};

export const getPopularMovies = async () => {
  const response = await api.get('/movie/popular');
  return response.data.results;
};

export const getNowPlayingMovies = async () => {
  const response = await api.get('/movie/now_playing');
  return response.data.results;
};

export const getUpcomingMovies = async () => {
  const response = await api.get('/movie/upcoming');
  return response.data.results;
};

export const getMovieGenres = async () => {
  const response = await api.get('/genre/movie/list');
  return response.data.genres;
};

export const getMoviesByGenre = async (genreId) => {
  const response = await api.get('/discover/movie', {
    params: {
      with_genres: genreId,
    },
  });
  return response.data.results;
};

export { IMAGE_BASE_URL, IMAGE_BASE_URL_W500 };
