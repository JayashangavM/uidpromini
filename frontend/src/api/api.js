import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for authentication if needed
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Vendor API functions
export const vendorAPI = {
  // Get all vendors
  getAllVendors: () => api.get('/vendors'),

  // Get vendor by ID
  getVendorById: (id) => api.get(`/vendors/${id}`),

  // Create new vendor
  createVendor: (vendorData) => api.post('/vendors', vendorData),

  // Update vendor
  updateVendor: (id, vendorData) => api.put(`/vendors/${id}`, vendorData),

  // Delete vendor
  deleteVendor: (id) => api.delete(`/vendors/${id}`),
};

// Booking API functions
export const bookingAPI = {
  // Get all bookings
  getAllBookings: () => api.get('/bookings'),

  // Get booking by ID
  getBookingById: (id) => api.get(`/bookings/${id}`),

  // Create new booking
  createBooking: (bookingData) => api.post('/bookings', bookingData),

  // Update booking
  updateBooking: (id, bookingData) => api.put(`/bookings/${id}`, bookingData),

  // Delete booking
  deleteBooking: (id) => api.delete(`/bookings/${id}`),

  // Get available booths
  getAvailableBooths: (date) => api.get(`/bookings/available-booths?date=${date}`),
};

// Sales API functions
export const salesAPI = {
  // Get all sales
  getAllSales: () => api.get('/sales'),

  // Get sales by ID
  getSaleById: (id) => api.get(`/sales/${id}`),

  // Create new sale record
  createSale: (saleData) => api.post('/sales', saleData),

  // Update sale record
  updateSale: (id, saleData) => api.put(`/sales/${id}`, saleData),

  // Delete sale record
  deleteSale: (id) => api.delete(`/sales/${id}`),

  // Get sales summary
  getSalesSummary: (filters) => api.get('/sales/summary', { params: filters }),
};

// Feedback API functions
export const feedbackAPI = {
  // Get all feedback
  getAllFeedback: () => api.get('/feedback'),

  // Get feedback by ID
  getFeedbackById: (id) => api.get(`/feedback/${id}`),

  // Create new feedback
  createFeedback: (feedbackData) => api.post('/feedback', feedbackData),

  // Update feedback
  updateFeedback: (id, feedbackData) => api.put(`/feedback/${id}`, feedbackData),

  // Delete feedback
  deleteFeedback: (id) => api.delete(`/feedback/${id}`),

  // Get feedback summary
  getFeedbackSummary: () => api.get('/feedback/summary'),
};

// Test API functions
export const testAPI = {
  // Test server connection
  testConnection: () => api.get('/test'),

  // Test vendor creation
  createTestVendor: (vendorData) => api.post('/test-routes/add-vendor', vendorData),

  // Get test vendors
  getTestVendors: () => api.get('/test-routes/vendors'),
};

export default api;