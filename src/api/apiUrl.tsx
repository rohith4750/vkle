// API URL Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    PROFILE: '/api/auth/profile',
  },
  
  // Dashboard
  DASHBOARD: {
    SUMMARY: '/api/dashboard/summary',
    PERFORMANCE: '/api/dashboard/performance',
    COMPREHENSIVE: '/api/dashboard/comprehensive',
  },
  
  // Customers
  CUSTOMERS: {
    BASE: '/api/customers',
    BY_ID: (id: string) => `/api/customers/${id}`,
  },
  
  // Stock/Products
  STOCK: {
    BASE: '/api/stock',
    BY_ID: (id: string) => `/api/stock/${id}`,
    CATEGORIES: '/api/stock/categories',
  },
  
  // Bills
  BILLS: {
    BASE: '/api/bills',
    BY_ID: (id: string) => `/api/bills/${id}`,
    QUICK: '/api/bills/quick',
  },
  
  // Payments
  PAYMENTS: {
    BASE: '/api/payments',
    BY_ID: (id: string) => `/api/payments/${id}`,
  },
  
  // Reports
  REPORTS: {
    SALES: '/api/reports/sales',
    CUSTOMERS: '/api/reports/customers',
    INVENTORY: '/api/reports/inventory',
    PAYMENTS: '/api/reports/payments',
  },
} as const;
