import api from '../api';
import { API_ENDPOINTS } from '../apiUrl';
import {
  StockItem,
  StockQueryParams,
  StockResponse,
  CreateStockItemRequest,
  CreateStockItemResponse,
  UpdateStockItemRequest,
  UpdateStockItemResponse,
  ApiResponse,
} from '../types';

export const stockService = {
  // Get all stock items
  getStockItems: async (params: StockQueryParams = {}): Promise<StockResponse> => {
    const response = await api.get(API_ENDPOINTS.STOCK.BASE, { params });
    return response.data;
  },

  // Get stock item by ID
  getStockItemById: async (id: string): Promise<{ stockItem: StockItem }> => {
    const response = await api.get(API_ENDPOINTS.STOCK.BY_ID(id));
    return response.data;
  },

  // Create new stock item
  createStockItem: async (data: CreateStockItemRequest): Promise<CreateStockItemResponse> => {
    const response = await api.post(API_ENDPOINTS.STOCK.BASE, data);
    return response.data;
  },

  // Update stock item
  updateStockItem: async (id: string, data: UpdateStockItemRequest): Promise<UpdateStockItemResponse> => {
    const response = await api.put(API_ENDPOINTS.STOCK.BY_ID(id), data);
    return response.data;
  },

  // Delete stock item
  deleteStockItem: async (id: string): Promise<ApiResponse> => {
    const response = await api.delete(API_ENDPOINTS.STOCK.BY_ID(id));
    return response.data;
  },

  // Search stock items
  searchStockItems: async (query: string): Promise<{ stockItems: StockItem[] }> => {
    const response = await api.get('/stock/search', {
      params: { q: query },
    });
    return response.data;
  },

  // Note: Category functions have been moved to categoryService.ts

  // Update stock quantity
  updateStockQuantity: async (id: string, data: {
    quantity: number;
    type: 'add' | 'subtract' | 'set';
    notes?: string;
  }): Promise<{
    message: string;
    stockItem: StockItem;
  }> => {
    const response = await api.put(`/stock/${id}/quantity`, data);
    return response.data;
  },

  // Get stock movements
  getStockMovements: async (params: {
    page?: number;
    limit?: number;
    stockItemId?: string;
    type?: 'in' | 'out';
    startDate?: string;
    endDate?: string;
  } = {}): Promise<{
    movements: Array<{
      id: string;
      stockItemId: string;
      type: 'in' | 'out';
      quantity: number;
      previousQuantity: number;
      newQuantity: number;
      notes?: string;
      createdAt: string;
      stockItem: {
        id: string;
        name: string;
        sku: string;
      };
    }>;
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  }> => {
    const response = await api.get('/stock/movements', { params });
    return response.data;
  },

  // Get low stock items
  getLowStockItems: async (): Promise<{
    items: Array<{
      id: string;
      name: string;
      currentStock: number;
      minimumStock: number;
      status: 'low' | 'out';
    }>;
  }> => {
    const response = await api.get('/stock/low-stock');
    return response.data;
  },

  // Bulk update stock
  bulkUpdateStock: async (data: Array<{
    stockItemId: string;
    quantity: number;
    type: 'add' | 'subtract' | 'set';
    notes?: string;
  }>): Promise<{
    message: string;
    updated: number;
    failed: number;
  }> => {
    const response = await api.post('/stock/bulk-update', { updates: data });
    return response.data;
  },

  // Toggle stock item status
  toggleStockItemStatus: async (id: string): Promise<{ stockItem: StockItem }> => {
    const response = await api.put(`/stock/${id}/toggle-status`);
    return response.data;
  },

  // Get stock statistics
  getStockStats: async (): Promise<{
    stats: {
      totalItems: number;
      totalValue: number;
      lowStockItems: number;
      outOfStockItems: number;
      categories: number;
    };
  }> => {
    const response = await api.get('/stock/statistics');
    return response.data;
  },
};
