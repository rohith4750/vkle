import api from '../api';
import { API_ENDPOINTS } from '../apiUrl';
import {
  Payment,
  PaymentQueryParams,
  PaymentsResponse,
  CreatePaymentRequest,
  CreatePaymentResponse,
  UpdatePaymentRequest,
  UpdatePaymentResponse,
  ApiResponse,
} from '../types';

export const paymentService = {
  // Get all payments
  getPayments: async (params: PaymentQueryParams = {}): Promise<PaymentsResponse> => {
    const response = await api.get(API_ENDPOINTS.PAYMENTS.BASE, { params });
    return response.data;
  },

  // Get payment by ID
  getPaymentById: async (id: string): Promise<{ payment: Payment }> => {
    const response = await api.get(API_ENDPOINTS.PAYMENTS.BY_ID(id));
    return response.data;
  },

  // Create new payment
  createPayment: async (data: CreatePaymentRequest): Promise<CreatePaymentResponse> => {
    const response = await api.post(API_ENDPOINTS.PAYMENTS.BASE, data);
    return response.data;
  },

  // Update payment
  updatePayment: async (id: string, data: UpdatePaymentRequest): Promise<UpdatePaymentResponse> => {
    const response = await api.put(API_ENDPOINTS.PAYMENTS.BY_ID(id), data);
    return response.data;
  },

  // Delete payment
  deletePayment: async (id: string): Promise<ApiResponse> => {
    const response = await api.delete(API_ENDPOINTS.PAYMENTS.BY_ID(id));
    return response.data;
  },

  // Get customer payments
  getCustomerPayments: async (customerId: string, params: {
    page?: number;
    limit?: number;
    type?: string;
    status?: string;
  } = {}): Promise<{
    payments: Payment[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  }> => {
    const response = await api.get(`/payments/customer/${customerId}`, { params });
    return response.data;
  },

  // Get bill payments
  getBillPayments: async (billId: string): Promise<{
    payments: Payment[];
  }> => {
    const response = await api.get(`/payments/bill/${billId}`);
    return response.data;
  },

  // Search payments
  searchPayments: async (query: string): Promise<{ payments: Payment[] }> => {
    const response = await api.get('/payments/search', {
      params: { q: query },
    });
    return response.data;
  },

  // Get payment statistics
  getPaymentStats: async (params: {
    startDate?: string;
    endDate?: string;
    customerId?: string;
    type?: string;
  } = {}): Promise<{
    stats: {
      totalPayments: number;
      totalAmount: number;
      averagePayment: number;
      paymentsByType: Array<{
        type: string;
        count: number;
        amount: number;
      }>;
      paymentsByStatus: Array<{
        status: string;
        count: number;
        amount: number;
      }>;
    };
  }> => {
    const response = await api.get('/payments/statistics', { params });
    return response.data;
  },

  // Get recent payments
  getRecentPayments: async (limit: number = 10): Promise<{ payments: Payment[] }> => {
    const response = await api.get('/payments/recent', {
      params: { limit },
    });
    return response.data;
  },

  // Update payment status
  updatePaymentStatus: async (id: string, status: string): Promise<{ payment: Payment }> => {
    const response = await api.put(`/payments/${id}/status`, { status });
    return response.data;
  },

  // Refund payment
  refundPayment: async (id: string, data: {
    amount: number;
    reason: string;
  }): Promise<{
    message: string;
    payment: Payment;
    refund: {
      id: string;
      amount: number;
      reason: string;
      refundDate: string;
    };
  }> => {
    const response = await api.post(`/payments/${id}/refund`, data);
    return response.data;
  },

  // Get payment methods
  getPaymentMethods: async (): Promise<{
    methods: Array<{
      id: string;
      name: string;
      type: string;
      isActive: boolean;
    }>;
  }> => {
    const response = await api.get('/payments/methods');
    return response.data;
  },

  // Create payment method
  createPaymentMethod: async (data: {
    name: string;
    type: string;
  }): Promise<{
    message: string;
    method: {
      id: string;
      name: string;
      type: string;
      isActive: boolean;
    };
  }> => {
    const response = await api.post('/payments/methods', data);
    return response.data;
  },

  // Update payment method
  updatePaymentMethod: async (id: string, data: {
    name?: string;
    type?: string;
    isActive?: boolean;
  }): Promise<{
    message: string;
    method: {
      id: string;
      name: string;
      type: string;
      isActive: boolean;
    };
  }> => {
    const response = await api.put(`/payments/methods/${id}`, data);
    return response.data;
  },

  // Delete payment method
  deletePaymentMethod: async (id: string): Promise<ApiResponse> => {
    const response = await api.delete(`/payments/methods/${id}`);
    return response.data;
  },

  // Get payment summary
  getPaymentSummary: async (params: {
    startDate?: string;
    endDate?: string;
    customerId?: string;
  } = {}): Promise<{
    summary: {
      totalPayments: number;
      totalAmount: number;
      pendingAmount: number;
      refundedAmount: number;
      netAmount: number;
    };
  }> => {
    const response = await api.get('/payments/summary', { params });
    return response.data;
  },
};
