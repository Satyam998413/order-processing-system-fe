import apiClient from './apiClient';

/**
 * Login user
 */
export const loginUser = async (username, password) => {
  const response = await apiClient.post('/auth/login', { username, password });
  return response.data;
};

/**
 * Get demo credentials
 */
export const getDemoCredentials = async () => {
  const response = await apiClient.get('/auth/demo-credentials');
  return response.data;
};

/**
 * Verify auth token
 */
export const verifyAuth = async () => {
  const response = await apiClient.get('/auth/verify');
  return response.data;
};

/**
 * Upload orders file
 */
export const uploadOrdersFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await apiClient.post('/orders/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Get orders by customer ID
 */
export const getOrdersByCustomer = async (customerId, limit = 100, offset = 0) => {
  const response = await apiClient.get('/orders', {
    params: { customerId, limit, offset },
  });
  return response.data;
};

/**
 * Get order by ID
 */
export const getOrderById = async (orderId, customerId) => {
  const response = await apiClient.get(`/orders/${orderId}`, {
    params: { customerId },
  });
  return response.data;
};

/**
 * Get statistics
 */
export const getStatistics = async () => {
  const response = await apiClient.get('/orders/stats/overview');
  return response.data;
};
