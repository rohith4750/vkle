import { useApiQuery, useApiMutation, usePaginatedQuery } from './useApi';
import { categoryService } from '../services/categoryService';

// Categories list hook with pagination
export const useCategories = (params: {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
} = {}) => {
  return usePaginatedQuery(
    ['categories'],
    ({ page, limit }) => categoryService.getCategories({ ...params, page, limit }),
    {
      page: params.page || 1,
      limit: params.limit || 10,
      params,
    }
  );
};

// Category by ID hook
export const useCategory = (id: string) => {
  return useApiQuery(
    ['categories', id],
    () => categoryService.getCategoryById(id),
    {
      enabled: !!id,
    }
  );
};

// Create category hook
export const useCreateCategory = () => {
  return useApiMutation(categoryService.createCategory);
};

// Update category hook
export const useUpdateCategory = () => {
  return useApiMutation(({ id, data }: { id: string; data: any }) => 
    categoryService.updateCategory(id, data)
  );
};

// Delete category hook
export const useDeleteCategory = () => {
  return useApiMutation(categoryService.deleteCategory);
};

// Get all categories hook (for dropdowns)
export const useAllCategories = () => {
  return useApiQuery(
    ['categories', 'all'],
    categoryService.getAllCategories,
    {
      staleTime: 30 * 60 * 1000, // 30 minutes
    }
  );
};
