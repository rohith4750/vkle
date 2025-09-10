import { useApiQuery, useApiMutation, usePaginatedQuery } from './useApi';
import { customerService } from '../services/customerService';
import { CustomerQueryParams, CreateCustomerRequest, UpdateCustomerRequest } from '../types';

// Customers list hook with pagination
export const useCustomers = (params: CustomerQueryParams = {}) => {
  return usePaginatedQuery(
    ['customers'],
    ({ page, limit }) => customerService.getCustomers({ ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      params,
    }
  );
};

// Customer by ID hook
export const useCustomer = (id: string) => {
  return useApiQuery(
    ['customers', id],
    () => customerService.getCustomerById(id),
    {
      enabled: !!id,
    }
  );
};

// Create customer hook
export const useCreateCustomer = () => {
  return useApiMutation(customerService.createCustomer);
};

// Update customer hook
export const useUpdateCustomer = () => {
  return useApiMutation(({ id, data }: { id: string; data: UpdateCustomerRequest }) => 
    customerService.updateCustomer(id, data)
  );
};

// Delete customer hook
export const useDeleteCustomer = () => {
  return useApiMutation(customerService.deleteCustomer);
};

// Search customers hook
export const useSearchCustomers = (query: string) => {
  return useApiQuery(
    ['customers', 'search', query],
    () => customerService.searchCustomers(query),
    {
      enabled: !!query && query.length > 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Customer statistics hook
export const useCustomerStats = (customerId: string) => {
  return useApiQuery(
    ['customers', customerId, 'stats'],
    () => customerService.getCustomerStats(customerId),
    {
      enabled: !!customerId,
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Customer bills hook
export const useCustomerBills = (customerId: string, params: {
  page?: number;
  limit?: number;
  status?: string;
} = {}) => {
  return usePaginatedQuery(
    ['customers', customerId, 'bills'],
    ({ page, limit }) => customerService.getCustomerBills(customerId, { ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      enabled: !!customerId,
      params,
    }
  );
};

// Customer payments hook
export const useCustomerPaymentsList = (customerId: string, params: {
  page?: number;
  limit?: number;
} = {}) => {
  return usePaginatedQuery(
    ['customers', customerId, 'payments'],
    ({ page, limit }) => customerService.getCustomerPayments(customerId, { page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      enabled: !!customerId,
      params,
    }
  );
};

// Update customer balance hook
export const useUpdateCustomerBalance = () => {
  return useApiMutation(({ customerId, data }: { customerId: string; data: any }) => 
    customerService.updateCustomerBalance(customerId, data)
  );
};

// Toggle customer status hook
export const useToggleCustomerStatus = () => {
  return useApiMutation(customerService.toggleCustomerStatus);
};
