// Error Handling Utilities

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: any;
}

// Helper function to extract error message from various response formats
const extractErrorMessage = (data: any): string => {
  if (typeof data === 'string') return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  if (data?.errors && Array.isArray(data.errors)) {
    return data.errors.join(', ');
  }
  if (data?.errors && typeof data.errors === 'object') {
    return Object.values(data.errors).join(', ');
  }
  // Handle cases where error might be in different fields
  if (data?.detail) return data.detail;
  if (data?.msg) return data.msg;
  if (data?.description) return data.description;
  return '';
};

export const handleApiError = (error: any): ApiError => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    const errorMessage = extractErrorMessage(data);
    
    // Debug logging to help identify the actual backend response format
    console.log('Backend Error Response:', {
      status,
      data,
      extractedMessage: errorMessage
    });
    
    switch (status) {
      case 400:
        return {
          message: errorMessage || 'Invalid request data. Please check your input.',
          status,
          code: 'BAD_REQUEST',
          details: data?.errors,
        };
      
      case 401:
        return {
          message: 'Authentication required. Please log in again.',
          status,
          code: 'UNAUTHORIZED',
        };
      
      case 403:
        return {
          message: 'Access denied. You don\'t have permission for this action.',
          status,
          code: 'FORBIDDEN',
        };
      
      case 404:
        return {
          message: errorMessage || 'Resource not found.',
          status,
          code: 'NOT_FOUND',
        };
      
      case 409:
        return {
          message: errorMessage || 'This record already exists. Please check your input.',
          status,
          code: 'CONFLICT',
        };
      
      case 422:
        return {
          message: errorMessage || 'Validation failed. Please check your input.',
          status,
          code: 'VALIDATION_ERROR',
          details: data?.errors,
        };
      
      case 429:
        return {
          message: 'Too many requests. Please try again later.',
          status,
          code: 'RATE_LIMIT',
        };
      
      case 500:
        return {
          message: 'Server error. Please try again later.',
          status,
          code: 'INTERNAL_SERVER_ERROR',
        };
      
      case 502:
        return {
          message: 'Bad gateway. Please try again later.',
          status,
          code: 'BAD_GATEWAY',
        };
      
      case 503:
        return {
          message: 'Service unavailable. Please try again later.',
          status,
          code: 'SERVICE_UNAVAILABLE',
        };
      
      default:
        return {
          message: errorMessage || 'An unexpected error occurred.',
          status,
          code: 'UNKNOWN_ERROR',
        };
    }
  } else if (error.request) {
    // Network error
    return {
      message: 'Network error. Please check your connection and try again.',
      code: 'NETWORK_ERROR',
    };
  } else {
    // Other error
    return {
      message: error.message || 'An unexpected error occurred.',
      code: 'UNKNOWN_ERROR',
    };
  }
};

export const isNetworkError = (error: any): boolean => {
  return error.code === 'NETWORK_ERROR' || !error.response;
};

export const isAuthError = (error: any): boolean => {
  return error.status === 401 || error.status === 403;
};

export const isValidationError = (error: any): boolean => {
  return error.status === 400 || error.status === 422;
};

export const isServerError = (error: any): boolean => {
  return error.status >= 500;
};

export const getErrorMessage = (error: any): string => {
  const apiError = handleApiError(error);
  return apiError.message;
};

export const getErrorDetails = (error: any): any => {
  const apiError = handleApiError(error);
  return apiError.details;
};

export const logError = (error: any, context?: string): void => {
  const apiError = handleApiError(error);
  
  console.error(`API Error${context ? ` in ${context}` : ''}:`, {
    message: apiError.message,
    status: apiError.status,
    code: apiError.code,
    details: apiError.details,
    originalError: error,
  });
};

export const createErrorToast = (error: any): {
  type: 'error';
  message: string;
  description?: string;
} => {
  const apiError = handleApiError(error);
  
  return {
    type: 'error',
    message: apiError.message,
    description: apiError.details ? JSON.stringify(apiError.details) : undefined,
  };
};

export const retryRequest = async <T>(
  requestFn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> => {
  let lastError: any;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error;
      
      // Don't retry on auth errors or validation errors
      if (isAuthError(error) || isValidationError(error)) {
        throw error;
      }
      
      // Wait before retrying
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
      }
    }
  }
  
  throw lastError;
};

export const withErrorHandling = <T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  context?: string
) => {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args);
    } catch (error) {
      logError(error, context);
      throw error;
    }
  };
};
