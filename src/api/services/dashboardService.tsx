import api from '../api';
import { API_ENDPOINTS } from '../apiUrl';

export const dashboardService = {
  // Get dashboard summary
  getSummary: async () => {
    const response = await api.get('/api/dashboard/summary');
    return response.data;
  },

  // Get dashboard overview
  getOverview: async () => {
    const response = await api.get('/api/dashboard/overview');
    return response.data;
  },

  // Get performance metrics
  getPerformance: async () => {
    const response = await api.get('/api/dashboard/performance');
    return response.data;
  },

  // Get sales data
  getSales: async () => {
    const response = await api.get('/api/dashboard/sales');
    return response.data;
  },

  // Get stock data
  getStock: async () => {
    const response = await api.get('/api/dashboard/stock');
    return response.data;
  },

  // Get customers data
  getCustomers: async () => {
    const response = await api.get('/api/dashboard/customers');
    return response.data;
  },

  // Get low stock items
  getLowStock: async () => {
    const response = await api.get('/api/dashboard/low-stock');
    return response.data;
  },

  // Get comprehensive dashboard data
  getComprehensive: async () => {
    const response = await api.get('/dashboard/comprehensive');
    return response.data;
  },

  // Get recent activities
  getRecentActivities: async (limit: number = 10): Promise<{
    activities: Array<{
      id: string;
      type: string;
      description: string;
      timestamp: string;
      user: string;
    }>;
  }> => {
    const response = await api.get('/dashboard/activities', {
      params: { limit },
    });
    return response.data;
  },

  // Get sales chart data
  getSalesChart: async (period: '7d' | '30d' | '90d' | '1y' = '30d'): Promise<{
    data: Array<{
      date: string;
      sales: number;
      bills: number;
    }>;
  }> => {
    const response = await api.get('/dashboard/sales-chart', {
      params: { period },
    });
    return response.data;
  },

  // Get top products
  getTopProducts: async (limit: number = 5): Promise<{
    products: Array<{
      id: string;
      name: string;
      quantitySold: number;
      totalSales: number;
    }>;
  }> => {
    const response = await api.get('/dashboard/top-products', {
      params: { limit },
    });
    return response.data;
  },

  // Get low stock alerts
  getLowStockAlerts: async (): Promise<{
    alerts: Array<{
      id: string;
      name: string;
      currentStock: number;
      minimumStock: number;
      status: 'low' | 'out';
    }>;
  }> => {
    const response = await api.get('/dashboard/low-stock-alerts');
    return response.data;
  },
};
