import apiClient from './apiClient';

const paymentService = {
  processPayment: async (paymentData) => {
    try {
      const response = await apiClient.post('/payments/process', paymentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  getPaymentMethods: async () => {
    try {
      const response = await apiClient.get('/payments/methods');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  verifyPayment: async (transactionId) => {
    try {
      const response = await apiClient.get(`/payments/verify/${transactionId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  getTransactionHistory: async (params = {}) => {
    try {
      const response = await apiClient.get('/payments/history', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  }
};

export default paymentService;
