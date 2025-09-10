import { useApiQuery } from './useApi';
import { dashboardService } from '../services/dashboardService';

// Dashboard summary hook
export const useDashboardSummary = () => {
  return useApiQuery(
    ['dashboard', 'summary'],
    dashboardService.getSummary,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    }
  );
};

// Dashboard overview hook
export const useDashboardOverview = () => {
  return useApiQuery(
    ['dashboard', 'overview'],
    dashboardService.getOverview,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Performance metrics hook
export const usePerformanceMetrics = () => {
  return useApiQuery(
    ['dashboard', 'performance'],
    dashboardService.getPerformance,
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Sales data hook
export const useSalesData = () => {
  return useApiQuery(
    ['dashboard', 'sales'],
    dashboardService.getSales,
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Stock data hook
export const useStockData = () => {
  return useApiQuery(
    ['dashboard', 'stock'],
    dashboardService.getStock,
    {
      staleTime: 15 * 60 * 1000, // 15 minutes
    }
  );
};

// Customers data hook
export const useCustomersData = () => {
  return useApiQuery(
    ['dashboard', 'customers'],
    dashboardService.getCustomers,
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Low stock items hook
export const useDashboardLowStockItems = () => {
  return useApiQuery(
    ['dashboard', 'low-stock'],
    dashboardService.getLowStock,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Comprehensive dashboard hook
export const useComprehensiveDashboard = () => {
  return useApiQuery(
    ['dashboard', 'comprehensive'],
    dashboardService.getComprehensive,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Recent activities hook
export const useRecentActivities = (limit: number = 10) => {
  return useApiQuery(
    ['dashboard', 'activities', limit],
    () => dashboardService.getRecentActivities(limit),
    {
      staleTime: 2 * 60 * 1000, // 2 minutes
    }
  );
};

// Sales chart hook
export const useSalesChart = (period: '7d' | '30d' | '90d' | '1y' = '30d') => {
  return useApiQuery(
    ['dashboard', 'sales-chart', period],
    () => dashboardService.getSalesChart(period),
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Top products hook
export const useTopProducts = (limit: number = 5) => {
  return useApiQuery(
    ['dashboard', 'top-products', limit],
    () => dashboardService.getTopProducts(limit),
    {
      staleTime: 15 * 60 * 1000, // 15 minutes
    }
  );
};

// Low stock alerts hook
export const useLowStockAlerts = () => {
  return useApiQuery(
    ['dashboard', 'low-stock-alerts'],
    dashboardService.getLowStockAlerts,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};
