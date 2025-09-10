import { useApiQuery, useApiMutation } from './useApi';
import { reportsService } from '../services/reportsService';
import { SalesReportParams, CustomerReportParams, InventoryReportParams, PaymentReportParams } from '../types';

// Sales report hook
export const useSalesReport = (params: SalesReportParams) => {
  return useApiQuery(
    ['reports', 'sales', JSON.stringify(params)],
    () => reportsService.getSalesReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Customer report hook
export const useCustomerReport = (params: CustomerReportParams) => {
  return useApiQuery(
    ['reports', 'customers', JSON.stringify(params)],
    () => reportsService.getCustomerReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Inventory report hook
export const useInventoryReport = (params: InventoryReportParams) => {
  return useApiQuery(
    ['reports', 'inventory', JSON.stringify(params)],
    () => reportsService.getInventoryReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Payment report hook
export const usePaymentReport = (params: PaymentReportParams) => {
  return useApiQuery(
    ['reports', 'payments', JSON.stringify(params)],
    () => reportsService.getPaymentReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Export hooks
export const useExportSalesReport = () => {
  return useApiMutation(({ params, format }: { params: SalesReportParams; format: 'pdf' | 'excel' }) =>
    reportsService.exportSalesReport(params, format)
  );
};

export const useExportCustomerReport = () => {
  return useApiMutation(({ params, format }: { params: CustomerReportParams; format: 'pdf' | 'excel' }) =>
    reportsService.exportCustomerReport(params, format)
  );
};

export const useExportInventoryReport = () => {
  return useApiMutation(({ params, format }: { params: InventoryReportParams; format: 'pdf' | 'excel' }) =>
    reportsService.exportInventoryReport(params, format)
  );
};

export const useExportPaymentReport = () => {
  return useApiMutation(({ params, format }: { params: PaymentReportParams; format: 'pdf' | 'excel' }) =>
    reportsService.exportPaymentReport(params, format)
  );
};

// Comprehensive report hook
export const useComprehensiveReport = (params: {
  startDate: string;
  endDate: string;
  includeSales?: boolean;
  includeCustomers?: boolean;
  includeInventory?: boolean;
  includePayments?: boolean;
}) => {
  return useApiQuery(
    ['reports', 'comprehensive', JSON.stringify(params)],
    () => reportsService.getComprehensiveReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 15 * 60 * 1000, // 15 minutes
    }
  );
};

// Dashboard analytics hook
export const useDashboardAnalytics = (period: '7d' | '30d' | '90d' | '1y' = '30d') => {
  return useApiQuery(
    ['reports', 'dashboard-analytics', period],
    () => reportsService.getDashboardAnalytics(period),
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Top customers report hook
export const useTopCustomersReport = (params: {
  startDate: string;
  endDate: string;
  limit?: number;
}) => {
  return useApiQuery(
    ['reports', 'top-customers', JSON.stringify(params)],
    () => reportsService.getTopCustomersReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 15 * 60 * 1000, // 15 minutes
    }
  );
};

// Top products report hook
export const useTopProductsReport = (params: {
  startDate: string;
  endDate: string;
  limit?: number;
}) => {
  return useApiQuery(
    ['reports', 'top-products', JSON.stringify(params)],
    () => reportsService.getTopProductsReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 15 * 60 * 1000, // 15 minutes
    }
  );
};

// Profit and loss report hook
export const useProfitLossReport = (params: {
  startDate: string;
  endDate: string;
}) => {
  return useApiQuery(
    ['reports', 'profit-loss', JSON.stringify(params)],
    () => reportsService.getProfitLossReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 15 * 60 * 1000, // 15 minutes
    }
  );
};

// Aging report hook
export const useAgingReport = () => {
  return useApiQuery(
    ['reports', 'aging'],
    reportsService.getAgingReport,
    {
      staleTime: 30 * 60 * 1000, // 30 minutes
    }
  );
};

// Tax report hook
export const useTaxReport = (params: {
  startDate: string;
  endDate: string;
}) => {
  return useApiQuery(
    ['reports', 'tax', JSON.stringify(params)],
    () => reportsService.getTaxReport(params),
    {
      enabled: !!(params.startDate && params.endDate),
      staleTime: 15 * 60 * 1000, // 15 minutes
    }
  );
};
