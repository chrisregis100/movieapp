import axios from "axios";

// Read TMDB key from app.json extra (app.json -> expo.extra.tmdbApiKey) or set here.
const API_KEY = "30ebc9b902db8bd051b4e24aa426d648";

const BASE_URL = "https://api.themoviedb.org/3";

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "en-US",
  },
});

// Helper to extract data
const get = async (url, params = {}) => {
  const res = await tmdb.get(url, { params });
  return res.data;
};

export const getTrending = async () => {
  return get("/trending/movie/week");
};

export const getPopular = async (page = 1) => {
  return get("/movie/popular", { page });
};

export const getTopRated = async (page = 1) => {
  return get("/movie/top_rated", { page });
};

export const getUpcoming = async (page = 1) => {
  return get("/movie/upcoming", { page });
};

export const getMovieDetails = async (id) => {
  return get(`/movie/${id}`, { append_to_response: "credits" });
};

export const getMovieVideos = async (id) => {
  return get(`/movie/${id}/videos`);
};

export const searchMovies = async (query, page = 1) => {
  return get("/search/movie", { query, page, include_adult: false });
};

export default {
  getTrending,
  getPopular,
  getTopRated,
  getUpcoming,
  getMovieDetails,
  getMovieVideos,
  searchMovies,
};
