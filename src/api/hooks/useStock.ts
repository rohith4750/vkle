import { useApiQuery, useApiMutation, usePaginatedQuery } from './useApi';
import { stockService } from '../services/stockService';
import { StockQueryParams, CreateStockItemRequest, UpdateStockItemRequest } from '../types';

// Stock items list hook with pagination
export const useStockItems = (params: StockQueryParams = {}) => {
  return usePaginatedQuery(
    ['stock'],
    ({ page, limit }) => stockService.getStockItems({ ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      params,
    }
  );
};

// Stock item by ID hook
export const useStockItem = (id: string) => {
  return useApiQuery(
    ['stock', id],
    () => stockService.getStockItemById(id),
    {
      enabled: !!id,
    }
  );
};

// Create stock item hook
export const useCreateStockItem = () => {
  return useApiMutation(stockService.createStockItem);
};

// Update stock item hook
export const useUpdateStockItem = () => {
  return useApiMutation(({ id, data }: { id: string; data: UpdateStockItemRequest }) => 
    stockService.updateStockItem(id, data)
  );
};

// Delete stock item hook
export const useDeleteStockItem = () => {
  return useApiMutation(stockService.deleteStockItem);
};

// Search stock items hook
export const useSearchStockItems = (query: string) => {
  return useApiQuery(
    ['stock', 'search', query],
    () => stockService.searchStockItems(query),
    {
      enabled: !!query && query.length > 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Note: Category hooks have been moved to useCategories.ts

// Update stock quantity hook
export const useUpdateStockQuantity = () => {
  return useApiMutation(({ id, data }: { id: string; data: any }) => 
    stockService.updateStockQuantity(id, data)
  );
};

// Stock movements hook
export const useStockMovements = (params: {
  page?: number;
  limit?: number;
  stockItemId?: string;
  type?: 'in' | 'out';
  startDate?: string;
  endDate?: string;
} = {}) => {
  return usePaginatedQuery(
    ['stock', 'movements'],
    ({ page, limit }) => stockService.getStockMovements({ ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      params,
    }
  );
};

// Low stock items hook
export const useLowStockItems = () => {
  return useApiQuery(
    ['stock', 'low-stock'],
    stockService.getLowStockItems,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
};

// Bulk update stock hook
export const useBulkUpdateStock = () => {
  return useApiMutation(stockService.bulkUpdateStock);
};

// Toggle stock item status hook
export const useToggleStockItemStatus = () => {
  return useApiMutation(stockService.toggleStockItemStatus);
};

// Stock statistics hook
export const useStockStats = () => {
  return useApiQuery(
    ['stock', 'statistics'],
    stockService.getStockStats,
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  );
};
