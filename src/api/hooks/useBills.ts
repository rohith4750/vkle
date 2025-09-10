import { useApiQuery, useApiMutation, usePaginatedQuery } from './useApi';
import { billService } from '../services/billService';
import { BillQueryParams, CreateQuickBillRequest, CreateNormalBillRequest, UpdateBillRequest } from '../types';

// Bills list hook with pagination
export const useBills = (params: BillQueryParams = {}) => {
  return usePaginatedQuery(
    ['bills'],
    ({ page, limit }) => billService.getBills({ ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      params,
    }
  );
};

// Bill by ID hook
export const useBill = (id: string) => {
  return useApiQuery(
    ['bills', id],
    () => billService.getBillById(id),
    {
      enabled: !!id,
    }
  );
};

// Create quick bill hook
export const useCreateQuickBill = () => {
  return useApiMutation(billService.createQuickBill);
};

// Create normal bill hook
export const useCreateBill = () => {
  return useApiMutation(billService.createBill);
};

// Update bill hook
export const useUpdateBill = () => {
  return useApiMutation(({ id, data }: { id: string; data: UpdateBillRequest }) => 
    billService.updateBill(id, data)
  );
};

// Delete bill hook
export const useDeleteBill = () => {
  return useApiMutation(billService.deleteBill);
};

// Print bill hook
export const usePrintBill = () => {
  return useApiMutation(billService.printBill);
};

// Send bill email hook
export const useSendBillEmail = () => {
  return useApiMutation(({ id, data }: { id: string; data: any }) => 
    billService.sendBillEmail(id, data)
  );
};

// Get bill PDF hook
export const useGetBillPDF = () => {
  return useApiMutation(billService.getBillPDF);
};

// Update bill status hook
export const useUpdateBillStatus = () => {
  return useApiMutation(({ id, status }: { id: string; status: string }) => 
    billService.updateBillStatus(id, status)
  );
};

// Add payment to bill hook
export const useAddBillPayment = () => {
  return useApiMutation(({ id, data }: { id: string; data: any }) => 
    billService.addPayment(id, data)
  );
};

// Bill payments hook
export const useBillPaymentsList = (billId: string) => {
  return useApiQuery(
    ['bills', billId, 'payments'],
    () => billService.getBillPayments(billId),
    {
      enabled: !!billId,
    }
  );
};

// Duplicate bill hook
export const useDuplicateBill = () => {
  return useApiMutation(billService.duplicateBill);
};

// Bill statistics hook
export const useBillStats = (params: {
  startDate?: string;
  endDate?: string;
  customerId?: string;
} = {}) => {
  return useApiQuery(
    ['bills', 'statistics', JSON.stringify(params)],
    () => billService.getBillStats(params),
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};

// Search bills hook
export const useSearchBills = (query: string) => {
  return useApiQuery(
    ['bills', 'search', query],
    () => billService.searchBills(query),
    {
      enabled: !!query && query.length > 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Recent bills hook
export const useRecentBills = (limit: number = 10) => {
  return useApiQuery(
    ['bills', 'recent', limit],
    () => billService.getRecentBills(limit),
    {
      staleTime: 2 * 60 * 1000, // 2 minutes
    }
  );
};

// Cancel bill hook
export const useCancelBill = () => {
  return useApiMutation(billService.cancelBill);
};

// Restore bill hook
export const useRestoreBill = () => {
  return useApiMutation(billService.restoreBill);
};
