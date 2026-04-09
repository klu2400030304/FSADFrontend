import apiClient from './apiClient';

const reviewService = {
  getProductReviews: async (productId) => {
    try {
      const response = await apiClient.get(`/reviews/product/${productId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  createReview: async (reviewData) => {
    try {
      const response = await apiClient.post('/reviews', reviewData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  updateReview: async (id, reviewData) => {
    try {
      const response = await apiClient.put(`/reviews/${id}`, reviewData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  deleteReview: async (id) => {
    try {
      const response = await apiClient.delete(`/reviews/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  getMyReviews: async () => {
    try {
      const response = await apiClient.get('/reviews/my-reviews');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  }
};

export default reviewService;
