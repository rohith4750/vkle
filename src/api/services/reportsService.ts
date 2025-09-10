import api from '../api';
import { API_ENDPOINTS } from '../apiUrl';
import {
  SalesReportParams,
  SalesReportResponse,
  CustomerReportParams,
  CustomerReportResponse,
  InventoryReportParams,
  InventoryReportResponse,
  PaymentReportParams,
  PaymentReportResponse,
} from '../types';

export const reportsService = {
  // Sales Report
  getSalesReport: async (params: SalesReportParams): Promise<SalesReportResponse> => {
    const response = await api.get(API_ENDPOINTS.REPORTS.SALES, { params });
    return response.data;
  },

  // Customer Report
  getCustomerReport: async (params: CustomerReportParams): Promise<CustomerReportResponse> => {
    const response = await api.get(API_ENDPOINTS.REPORTS.CUSTOMERS, { params });
    return response.data;
  },

  // Inventory Report
  getInventoryReport: async (params: InventoryReportParams): Promise<InventoryReportResponse> => {
    const response = await api.get(API_ENDPOINTS.REPORTS.INVENTORY, { params });
    return response.data;
  },

  // Payment Report
  getPaymentReport: async (params: PaymentReportParams): Promise<PaymentReportResponse> => {
    const response = await api.get(API_ENDPOINTS.REPORTS.PAYMENTS, { params });
    return response.data;
  },

  // Export sales report
  exportSalesReport: async (params: SalesReportParams, format: 'pdf' | 'excel' = 'pdf'): Promise<Blob> => {
    const response = await api.get(`${API_ENDPOINTS.REPORTS.SALES}/export`, {
      params: { ...params, format },
      responseType: 'blob',
    });
    return response.data;
  },

  // Export customer report
  exportCustomerReport: async (params: CustomerReportParams, format: 'pdf' | 'excel' = 'pdf'): Promise<Blob> => {
    const response = await api.get(`${API_ENDPOINTS.REPORTS.CUSTOMERS}/export`, {
      params: { ...params, format },
      responseType: 'blob',
    });
    return response.data;
  },

  // Export inventory report
  exportInventoryReport: async (params: InventoryReportParams, format: 'pdf' | 'excel' = 'pdf'): Promise<Blob> => {
    const response = await api.get(`${API_ENDPOINTS.REPORTS.INVENTORY}/export`, {
      params: { ...params, format },
      responseType: 'blob',
    });
    return response.data;
  },

  // Export payment report
  exportPaymentReport: async (params: PaymentReportParams, format: 'pdf' | 'excel' = 'pdf'): Promise<Blob> => {
    const response = await api.get(`${API_ENDPOINTS.REPORTS.PAYMENTS}/export`, {
      params: { ...params, format },
      responseType: 'blob',
    });
    return response.data;
  },

  // Get comprehensive report
  getComprehensiveReport: async (params: {
    startDate: string;
    endDate: string;
    includeSales?: boolean;
    includeCustomers?: boolean;
    includeInventory?: boolean;
    includePayments?: boolean;
  }): Promise<{
    sales?: SalesReportResponse;
    customers?: CustomerReportResponse;
    inventory?: InventoryReportResponse;
    payments?: PaymentReportResponse;
  }> => {
    const response = await api.get('/reports/comprehensive', { params });
    return response.data;
  },

  // Get dashboard analytics
  getDashboardAnalytics: async (period: '7d' | '30d' | '90d' | '1y' = '30d'): Promise<{
    analytics: {
      sales: {
        total: number;
        growth: number;
        chart: Array<{
          date: string;
          value: number;
        }>;
      };
      customers: {
        total: number;
        new: number;
        growth: number;
        chart: Array<{
          date: string;
          value: number;
        }>;
      };
      inventory: {
        totalValue: number;
        lowStock: number;
        outOfStock: number;
        chart: Array<{
          category: string;
          value: number;
        }>;
      };
      payments: {
        total: number;
        pending: number;
        chart: Array<{
          date: string;
          value: number;
        }>;
      };
    };
  }> => {
    const response = await api.get('/reports/dashboard-analytics', {
      params: { period },
    });
    return response.data;
  },

  // Get top customers report
  getTopCustomersReport: async (params: {
    startDate: string;
    endDate: string;
    limit?: number;
  }): Promise<{
    customers: Array<{
      id: string;
      name: string;
      totalPurchases: number;
      totalAmount: number;
      averageBillValue: number;
      lastPurchaseDate: string;
    }>;
  }> => {
    const response = await api.get('/reports/top-customers', { params });
    return response.data;
  },

  // Get top products report
  getTopProductsReport: async (params: {
    startDate: string;
    endDate: string;
    limit?: number;
  }): Promise<{
    products: Array<{
      id: string;
      name: string;
      quantitySold: number;
      totalSales: number;
      profit: number;
      profitMargin: number;
    }>;
  }> => {
    const response = await api.get('/reports/top-products', { params });
    return response.data;
  },

  // Get profit and loss report
  getProfitLossReport: async (params: {
    startDate: string;
    endDate: string;
  }): Promise<{
    report: {
      revenue: {
        totalSales: number;
        cashSales: number;
        creditSales: number;
      };
      costs: {
        costOfGoodsSold: number;
        operatingExpenses: number;
        totalCosts: number;
      };
      profit: {
        grossProfit: number;
        netProfit: number;
        profitMargin: number;
      };
      breakdown: Array<{
        category: string;
        amount: number;
        percentage: number;
      }>;
    };
  }> => {
    const response = await api.get('/reports/profit-loss', { params });
    return response.data;
  },

  // Get aging report
  getAgingReport: async (): Promise<{
    aging: {
      current: number;
      overdue30: number;
      overdue60: number;
      overdue90: number;
      overdue90Plus: number;
      total: number;
    };
    customers: Array<{
      id: string;
      name: string;
      current: number;
      overdue30: number;
      overdue60: number;
      overdue90: number;
      overdue90Plus: number;
      total: number;
    }>;
  }> => {
    const response = await api.get('/reports/aging');
    return response.data;
  },

  // Get tax report
  getTaxReport: async (params: {
    startDate: string;
    endDate: string;
  }): Promise<{
    report: {
      totalSales: number;
      totalTax: number;
      taxBreakdown: Array<{
        gstRate: number;
        taxableAmount: number;
        taxAmount: number;
      }>;
      bills: Array<{
        billNumber: string;
        billDate: string;
        customerName: string;
        taxableAmount: number;
        taxAmount: number;
        totalAmount: number;
      }>;
    };
  }> => {
    const response = await api.get('/reports/tax', { params });
    return response.data;
  },
};
