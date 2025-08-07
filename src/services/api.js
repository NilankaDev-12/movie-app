const API_KEY = "ee1104d540b9fd7ee5933486d676fae8";
const BASE_URL = "https://api.themoviedb.org/3";

/**
 * Fetches popular movies from TMDB.
 * @returns {Promise<Array>} An array of popular movie objects.
 */
export const getPopularMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    if (!response.ok) {
      throw new Error("Failed to fetch popular movies");
    }
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error in getPopularMovies:", error.message);
    return [];
  }
};

/**
 * Searches for movies on TMDB using a query string.
 * @param {string} query - The search term.
 * @returns {Promise<Array>} An array of matching movie objects.
 */
export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
      throw new Error("Failed to search movies");
    }
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error in searchPopularMovies:", error.message);
    return [];
  }
};
