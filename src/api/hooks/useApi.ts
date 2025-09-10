import { useQuery, useMutation, useQueryClient, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { handleApiError, logError } from '../utils/errorHandler';

// Helper function to serialize query parameters
const serializeParams = (params: any): string => {
  if (!params || typeof params !== 'object') return '';
  return JSON.stringify(params, Object.keys(params).sort());
};

// Generic API hook for queries
export const useApiQuery = <TData = any, TError = any>(
  queryKey: (string | number | boolean)[],
  queryFn: () => Promise<TData>,
  options?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey,
    queryFn: async () => {
      try {
        return await queryFn();
      } catch (error) {
        logError(error, `Query: ${queryKey.join('-')}`);
        throw error;
      }
    },
    ...options,
  });
};

// Generic API hook for mutations
export const useApiMutation = <TData = any, TVariables = any, TError = any>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: UseMutationOptions<TData, TError, TVariables>
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (variables: TVariables) => {
      try {
        return await mutationFn(variables);
      } catch (error) {
        logError(error, 'Mutation');
        throw error;
      }
    },
    onSuccess: (data, variables, context) => {
      // Invalidate relevant queries
      queryClient.invalidateQueries();
      options?.onSuccess?.(data, variables, context);
    },
    ...options,
  });
};

// Hook for optimistic updates
export const useOptimisticMutation = <TData = any, TVariables = any, TError = any>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options: {
    onMutate?: (variables: TVariables) => Promise<any>;
    onError?: (error: TError, variables: TVariables, context: any) => Promise<any>;
    onSettled?: (data: TData | undefined, error: TError | null, variables: TVariables, context: any) => Promise<any>;
  } = {}
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onMutate: async (variables) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries();
      
      // Snapshot the previous value
      const previousData = queryClient.getQueryData(['api']);
      
      // Optimistically update
      if (options.onMutate) {
        await options.onMutate(variables);
      }
      
      return { previousData };
    },
    onError: async (error: any, variables, context) => {
      // Rollback on error
      if (context?.previousData) {
        queryClient.setQueryData(['api'], context.previousData);
      }
      
      if (options.onError) {
        await options.onError(error as TError, variables, context);
      }
    },
    onSettled: async (data, error: any, variables, context) => {
      // Always refetch after error or success
      await queryClient.invalidateQueries();
      
      if (options.onSettled) {
        await options.onSettled(data, error as TError | null, variables, context);
      }
    },
  });
};

// Hook for paginated queries
export const usePaginatedQuery = <TData = any>(
  queryKey: (string | number | boolean)[],
  queryFn: (params: { page: number; limit: number }) => Promise<any>,
  options: {
    page?: number;
    limit?: number;
    enabled?: boolean;
    params?: any;
  } = {}
) => {
  const { page = 1, limit = 10, enabled = true, params = {} } = options;

  return useApiQuery(
    [...queryKey, page, limit, serializeParams(params)],
    () => queryFn({ page, limit }),
    {
      enabled,
    }
  );
};

// Hook for infinite queries - simplified version
export const useInfiniteQuery = <TData = any>(
  queryKey: (string | number | boolean)[],
  queryFn: () => Promise<any>,
  options: {
    enabled?: boolean;
  } = {}
) => {
  return useQuery({
    queryKey,
    queryFn,
    enabled: options.enabled,
  });
};

// Hook for prefetching
export const usePrefetch = () => {
  const queryClient = useQueryClient();

  const prefetchQuery = async <TData = any>(
    queryKey: (string | number | boolean)[],
    queryFn: () => Promise<TData>,
    options?: { staleTime?: number }
  ) => {
    await queryClient.prefetchQuery({
      queryKey,
      queryFn,
      ...options,
    });
  };

  return { prefetchQuery };
};

// Hook for cache management
export const useCache = () => {
  const queryClient = useQueryClient();

  const invalidateQueries = (queryKey?: (string | number | boolean)[]) => {
    if (queryKey) {
      queryClient.invalidateQueries({ queryKey });
    } else {
      queryClient.invalidateQueries();
    }
  };

  const removeQueries = (queryKey?: (string | number | boolean)[]) => {
    if (queryKey) {
      queryClient.removeQueries({ queryKey });
    } else {
      queryClient.removeQueries();
    }
  };

  const setQueryData = <TData = any>(
    queryKey: (string | number | boolean)[],
    data: TData
  ) => {
    queryClient.setQueryData(queryKey, data);
  };

  const getQueryData = <TData = any>(
    queryKey: (string | number | boolean)[]
  ): TData | undefined => {
    return queryClient.getQueryData(queryKey);
  };

  return {
    invalidateQueries,
    removeQueries,
    setQueryData,
    getQueryData,
  };
};
