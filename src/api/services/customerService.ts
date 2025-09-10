import api from '../api';
import { API_ENDPOINTS } from '../apiUrl';
import {
  Customer,
  CustomerQueryParams,
  CustomersResponse,
  CreateCustomerRequest,
  CreateCustomerResponse,
  UpdateCustomerRequest,
  UpdateCustomerResponse,
  ApiResponse,
} from '../types';

export const customerService = {
  // Get all customers
  getCustomers: async (params: CustomerQueryParams = {}): Promise<CustomersResponse> => {
    const response = await api.get(API_ENDPOINTS.CUSTOMERS.BASE, { params });
    return response.data;
  },

  // Get customer by ID
  getCustomerById: async (id: string): Promise<{ customer: Customer }> => {
    const response = await api.get(API_ENDPOINTS.CUSTOMERS.BY_ID(id));
    return response.data;
  },

  // Create new customer
  createCustomer: async (data: CreateCustomerRequest): Promise<CreateCustomerResponse> => {
    const response = await api.post(API_ENDPOINTS.CUSTOMERS.BASE, data);
    return response.data;
  },

  // Update customer
  updateCustomer: async (id: string, data: UpdateCustomerRequest): Promise<UpdateCustomerResponse> => {
    const response = await api.put(API_ENDPOINTS.CUSTOMERS.BY_ID(id), data);
    return response.data;
  },

  // Delete customer
  deleteCustomer: async (id: string): Promise<ApiResponse> => {
    const response = await api.delete(API_ENDPOINTS.CUSTOMERS.BY_ID(id));
    return response.data;
  },

  // Search customers
  searchCustomers: async (query: string): Promise<{ customers: Customer[] }> => {
    const response = await api.get('/customers/search', {
      params: { q: query },
    });
    return response.data;
  },

  // Get customer statistics
  getCustomerStats: async (customerId: string): Promise<{
    stats: {
      totalBills: number;
      totalAmount: number;
      paidAmount: number;
      balanceAmount: number;
      lastPurchaseDate: string;
      averageBillValue: number;
    };
  }> => {
    const response = await api.get(`/customers/${customerId}/stats`);
    return response.data;
  },

  // Get customer bills
  getCustomerBills: async (customerId: string, params: {
    page?: number;
    limit?: number;
    status?: string;
  } = {}): Promise<{
    bills: Array<{
      id: string;
      billNumber: string;
      totalAmount: number;
      paidAmount: number;
      balanceAmount: number;
      status: string;
      billDate: string;
    }>;
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  }> => {
    const response = await api.get(`/customers/${customerId}/bills`, { params });
    return response.data;
  },

  // Get customer payments
  getCustomerPayments: async (customerId: string, params: {
    page?: number;
    limit?: number;
  } = {}): Promise<{
    payments: Array<{
      id: string;
      paymentNumber: string;
      amount: number;
      creditAmount: number;
      type: string;
      paymentDate: string;
    }>;
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  }> => {
    const response = await api.get(`/customers/${customerId}/payments`, { params });
    return response.data;
  },

  // Update customer balance
  updateCustomerBalance: async (customerId: string, data: {
    amount: number;
    type: 'credit' | 'debit';
    notes?: string;
  }): Promise<ApiResponse> => {
    const response = await api.put(`/customers/${customerId}/balance`, data);
    return response.data;
  },

  // Toggle customer status
  toggleCustomerStatus: async (customerId: string): Promise<{ customer: Customer }> => {
    const response = await api.put(`/customers/${customerId}/toggle-status`);
    return response.data;
  },
};
