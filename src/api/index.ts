// Main API exports

// Base API
export { default as api } from './api';
export { API_BASE_URL, API_ENDPOINTS } from './apiUrl';

// Types
export * from './types';

// Services
export { authService } from './services/authService';
export { dashboardService } from './services/dashboardService';
export { customerService } from './services/customerService';
export { stockService } from './services/stockService';
export { billService } from './services/billService';
export { paymentService } from './services/paymentService';
export { reportsService } from './services/reportsService';

// Hooks
export * from './hooks/useApi';
export * from './hooks/useAuth';
export * from './hooks/useDashboard';
export * from './hooks/useCustomers';
export * from './hooks/useStock';
export * from './hooks/useCategories';

export * from './hooks/useBills';
export * from './hooks/usePayments';
export * from './hooks/useReports';

// Utilities
export * from './utils/errorHandler';
export * from './permissions';
