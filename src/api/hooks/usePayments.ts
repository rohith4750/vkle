import { useApiQuery, useApiMutation, usePaginatedQuery } from './useApi';
import { paymentService } from '../services/paymentService';
import { PaymentQueryParams, CreatePaymentRequest, UpdatePaymentRequest } from '../types';

// Payments list hook with pagination
export const usePayments = (params: PaymentQueryParams = {}) => {
  return usePaginatedQuery(
    ['payments'],
    ({ page, limit }) => paymentService.getPayments({ ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      params,
    }
  );
};

// Payment by ID hook
export const usePayment = (id: string) => {
  return useApiQuery(
    ['payments', id],
    () => paymentService.getPaymentById(id),
    {
      enabled: !!id,
    }
  );
};

// Create payment hook
export const useCreatePayment = () => {
  return useApiMutation(paymentService.createPayment);
};

// Update payment hook
export const useUpdatePayment = () => {
  return useApiMutation(({ id, data }: { id: string; data: UpdatePaymentRequest }) => 
    paymentService.updatePayment(id, data)
  );
};

// Delete payment hook
export const useDeletePayment = () => {
  return useApiMutation(paymentService.deletePayment);
};

// Customer payments hook
export const usePaymentsForCustomer = (customerId: string, params: {
  page?: number;
  limit?: number;
  type?: string;
  status?: string;
} = {}) => {
  return usePaginatedQuery(
    ['payments', 'customer', customerId],
    ({ page, limit }) => paymentService.getCustomerPayments(customerId, { ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      enabled: !!customerId,
      params,
    }
  );
};

// Bill payments hook
export const usePaymentsForBill = (billId: string) => {
  return useApiQuery(
    ['payments', 'bill', billId],
    () => paymentService.getBillPayments(billId),
    {
      enabled: !!billId,
    }
  );
};

// Search payments hook
export const useSearchPayments = (query: string) => {
  return useApiQuery(
    ['payments', 'search', query],
    () => paymentService.searchPayments(query),
    {
      enabled: !!query && query.length > 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Payment statistics hook
export const usePaymentStats = (params: {
  startDate?: string;
  endDate?: string;
  customerId?: string;
  type?: string;
} = {}) => {
  return useApiQuery(
    ['payments', 'statistics', JSON.stringify(params)],
    () => paymentService.getPaymentStats(params),
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Recent payments hook
export const useRecentPayments = (limit: number = 10) => {
  return useApiQuery(
    ['payments', 'recent', limit],
    () => paymentService.getRecentPayments(limit),
    {
      staleTime: 2 * 60 * 1000, // 2 minutes
    }
  );
};

// Update payment status hook
export const useUpdatePaymentStatus = () => {
  return useApiMutation(({ id, status }: { id: string; status: string }) => 
    paymentService.updatePaymentStatus(id, status)
  );
};

// Refund payment hook
export const useRefundPayment = () => {
  return useApiMutation(({ id, data }: { id: string; data: any }) => 
    paymentService.refundPayment(id, data)
  );
};

// Payment methods hooks
export const usePaymentMethods = () => {
  return useApiQuery(
    ['payments', 'methods'],
    paymentService.getPaymentMethods,
    {
      staleTime: 30 * 60 * 1000, // 30 minutes
    }
  );
};

export const useCreatePaymentMethod = () => {
  return useApiMutation(paymentService.createPaymentMethod);
};

export const useUpdatePaymentMethod = () => {
  return useApiMutation(({ id, data }: { id: string; data: any }) => 
    paymentService.updatePaymentMethod(id, data)
  );
};

export const useDeletePaymentMethod = () => {
  return useApiMutation(paymentService.deletePaymentMethod);
};

// Payment summary hook
export const usePaymentSummary = (params: {
  startDate?: string;
  endDate?: string;
  customerId?: string;
} = {}) => {
  return useApiQuery(
    ['payments', 'summary', JSON.stringify(params)],
    () => paymentService.getPaymentSummary(params),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};
