import axios from 'axios';

const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY || '';

/**
 * Queries the Pexels Search API for a single relevant stock image.
 * @param {string} query - The keyword search term.
 * @returns {Promise<{url: string, photographer: string, photographerUrl: string, alt: string} | null>}
 */
export const fetchPexelsImage = async (query) => {
  if (!PEXELS_API_KEY) {
    console.warn('Pexels API Key is not configured. Skipping image fetch.');
    return null;
  }
  if (!query) {
    return null;
  }

  try {
    const response = await axios.get('https://api.pexels.com/v1/search', {
      params: {
        query: query,
        per_page: 1,
      },
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });

    const photos = response.data?.photos;
    if (photos && photos.length > 0) {
      const photo = photos[0];
      return {
        url: photo.src.large,
        photographer: photo.photographer,
        photographerUrl: photo.photographer_url,
        alt: photo.alt || query,
      };
    }
    return null;
  } catch (error) {
    console.error('Pexels Image Fetch failed:', error.message);
    return null;
  }
};
