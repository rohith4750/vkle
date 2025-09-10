import api from '../api';
import { API_ENDPOINTS } from '../apiUrl';
import {
  Bill,
  BillQueryParams,
  BillsResponse,
  CreateQuickBillRequest,
  CreateQuickBillResponse,
  CreateNormalBillRequest,
  CreateNormalBillResponse,
  UpdateBillRequest,
  UpdateBillResponse,
  ApiResponse,
} from '../types';

export const billService = {
  // Get all bills
  getBills: async (params: BillQueryParams = {}): Promise<BillsResponse> => {
    const response = await api.get(API_ENDPOINTS.BILLS.BASE, { params });
    return response.data;
  },

  // Get bill by ID
  getBillById: async (id: string): Promise<{ bill: Bill }> => {
    const response = await api.get(API_ENDPOINTS.BILLS.BY_ID(id));
    return response.data;
  },

  // Create quick bill
  createQuickBill: async (data: CreateQuickBillRequest): Promise<CreateQuickBillResponse> => {
    const response = await api.post(API_ENDPOINTS.BILLS.QUICK, data);
    return response.data;
  },

  // Create normal bill
  createBill: async (data: CreateNormalBillRequest): Promise<CreateNormalBillResponse> => {
    const response = await api.post(API_ENDPOINTS.BILLS.BASE, data);
    return response.data;
  },

  // Update bill
  updateBill: async (id: string, data: UpdateBillRequest): Promise<UpdateBillResponse> => {
    const response = await api.put(API_ENDPOINTS.BILLS.BY_ID(id), data);
    return response.data;
  },

  // Delete bill
  deleteBill: async (id: string): Promise<ApiResponse> => {
    const response = await api.delete(API_ENDPOINTS.BILLS.BY_ID(id));
    return response.data;
  },

  // Print bill
  printBill: async (id: string): Promise<{ printUrl: string }> => {
    const response = await api.get(`/bills/${id}/print`);
    return response.data;
  },

  // Send bill via email
  sendBillEmail: async (id: string, data: {
    email: string;
    subject?: string;
    message?: string;
  }): Promise<ApiResponse> => {
    const response = await api.post(`/bills/${id}/send-email`, data);
    return response.data;
  },

  // Get bill PDF
  getBillPDF: async (id: string): Promise<Blob> => {
    const response = await api.get(`/bills/${id}/pdf`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Update bill status
  updateBillStatus: async (id: string, status: string): Promise<{ bill: Bill }> => {
    const response = await api.put(`/bills/${id}/status`, { status });
    return response.data;
  },

  // Add payment to bill
  addPayment: async (id: string, data: {
    amount: number;
    paymentMode: 'cash' | 'card' | 'upi' | 'bank_transfer';
    notes?: string;
  }): Promise<{
    message: string;
    bill: Bill;
    payment: {
      id: string;
      amount: number;
      paymentMode: string;
      paymentDate: string;
    };
  }> => {
    const response = await api.post(`/bills/${id}/payments`, data);
    return response.data;
  },

  // Get bill payments
  getBillPayments: async (id: string): Promise<{
    payments: Array<{
      id: string;
      amount: number;
      paymentMode: string;
      paymentDate: string;
      notes?: string;
    }>;
  }> => {
    const response = await api.get(`/bills/${id}/payments`);
    return response.data;
  },

  // Duplicate bill
  duplicateBill: async (id: string): Promise<{ bill: Bill }> => {
    const response = await api.post(`/bills/${id}/duplicate`);
    return response.data;
  },

  // Get bill statistics
  getBillStats: async (params: {
    startDate?: string;
    endDate?: string;
    customerId?: string;
  } = {}): Promise<{
    stats: {
      totalBills: number;
      totalAmount: number;
      paidAmount: number;
      pendingAmount: number;
      averageBillValue: number;
      billsByStatus: Array<{
        status: string;
        count: number;
        amount: number;
      }>;
      billsByPaymentMode: Array<{
        paymentMode: string;
        count: number;
        amount: number;
      }>;
    };
  }> => {
    const response = await api.get('/bills/statistics', { params });
    return response.data;
  },

  // Search bills
  searchBills: async (query: string): Promise<{ bills: Bill[] }> => {
    const response = await api.get('/bills/search', {
      params: { q: query },
    });
    return response.data;
  },

  // Get recent bills
  getRecentBills: async (limit: number = 10): Promise<{ bills: Bill[] }> => {
    const response = await api.get('/bills/recent', {
      params: { limit },
    });
    return response.data;
  },

  // Cancel bill
  cancelBill: async (id: string, reason?: string): Promise<{ bill: Bill }> => {
    const response = await api.put(`/bills/${id}/cancel`, { reason });
    return response.data;
  },

  // Restore bill
  restoreBill: async (id: string): Promise<{ bill: Bill }> => {
    const response = await api.put(`/bills/${id}/restore`);
    return response.data;
  },
};
