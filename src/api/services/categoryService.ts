import api from '../api';

export const categoryService = {
  // Test API connection
  testConnection: async () => {
    try {
      console.log('Testing API connection...');
      console.log('API Base URL:', api.defaults.baseURL);
      const response = await api.get('/api/categories/');
      console.log('API connection test successful:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('API connection test failed:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      throw error;
    }
  },
  // Get categories list with pagination and filters
  getCategories: async (params: {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
  } = {}) => {
    try {
      console.log('Fetching categories with params:', params);
      console.log('API Base URL:', api.defaults.baseURL);
      console.log('Full URL will be:', `${api.defaults.baseURL}/api/categories/list`);
      
      const response = await api.get('/api/categories/list', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          search: params.search || '',
          sortBy: params.sortBy || 'name',
          sortOrder: params.sortOrder || 'ASC',
        },
      });
      console.log('Categories response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Error fetching categories:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      throw error;
    }
  },

  // Get category by ID
  getCategoryById: async (id: string) => {
    const response = await api.get(`/api/categories/${id}`);
    return response.data;
  },

  // Create new category
  createCategory: async (data: {
    name: string;
    description: string;
    sortOrder: number;
    isActive: boolean;
  }) => {
    const response = await api.post('/api/categories/', data);
    return response.data;
  },

  // Update category
  updateCategory: async (id: string, data: {
    name?: string;
    description?: string;
    sortOrder?: number;
    isActive?: boolean;
  }) => {
    const response = await api.put(`/api/categories/${id}`, data);
    return response.data;
  },

  // Delete category
  deleteCategory: async (id: string) => {
    const response = await api.delete(`/api/categories/${id}`);
    return response.data;
  },

  // Get all categories (for dropdowns)
  getAllCategories: async () => {
    try {
      console.log('Fetching all categories...');
      const response = await api.get('/api/categories/');
      console.log('All categories response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Error fetching all categories:', error);
      throw error;
    }
  },
};
