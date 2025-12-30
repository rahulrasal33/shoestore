export const API_BASE_URL = 'http://localhost:5000/api'; // Full URL for debugging

// Auth Endpoints
export const AUTH_ENDPOINTS = {
  REGISTER: `${API_BASE_URL}/auth/register`,
  LOGIN: `${API_BASE_URL}/auth/login`,
  REQUEST_OTP: `${API_BASE_URL}/auth/request-otp`,
  VERIFY_OTP: `${API_BASE_URL}/auth/verify-otp`,
};

// Product Endpoints
export const PRODUCT_ENDPOINTS = {
  GET_ALL_PRODUCTS: `${API_BASE_URL}/products`,
  GET_PRODUCT_BY_ID: (id) => `${API_BASE_URL}/products/${id}`,
  ADMIN_PRODUCTS: `${API_BASE_URL}/admin/products`,
  ADMIN_PRODUCT_BY_ID: (id) => `${API_BASE_URL}/admin/products/${id}`,
};

// Cart Endpoints
export const CART_ENDPOINTS = {
  GET_CART: `${API_BASE_URL}/cart`,
  ADD_ITEM_TO_CART: `${API_BASE_URL}/cart`,
  REMOVE_ITEM_FROM_CART: (productId, size) => `${API_BASE_URL}/cart/${productId}/${size}`,
  CLEAR_CART: `${API_BASE_URL}/cart`,
};

// Order Endpoints
export const ORDER_ENDPOINTS = {
  CREATE_ORDER: `${API_BASE_URL}/orders`,
  GET_MY_ORDERS: `${API_BASE_URL}/orders/myorders`,
  GET_ORDER_BY_ID: (id) => `${API_BASE_URL}/orders/${id}`,
  UPDATE_ORDER_TO_PAID: (id) => `${API_BASE_URL}/orders/${id}/pay`,
  CREATE_PAYMENT_INTENT: `${API_BASE_URL}/orders/create-payment-intent`,
};

// Config Endpoints
export const CONFIG_ENDPOINTS = {
  GET_STRIPE_CONFIG: `${API_BASE_URL}/config/stripe`,
};
