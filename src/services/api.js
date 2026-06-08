import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Sends a chat query to the FastAPI backend.
 * @param {string} query - The query typed or spoken by the user.
 * @returns {Promise<{answer: string, category: string, mediaQuery: string}>}
 */
export const sendChatMessage = async (query) => {
  try {
    const response = await apiClient.post('/chat', { query });
    return response.data;
  } catch (error) {
    console.error('API Error details:', error.response?.data || error.message);
    throw error;
  }
};
