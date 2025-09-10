import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/authService';
import { useApiQuery, useApiMutation } from './useApi';
import { LoginRequest, User } from '../types';

// Auth context hook
export const useAuth = () => {
  const queryClient = useQueryClient();
  
  const { data: user, isLoading } = useQuery({
    queryKey: ['auth', 'user'],
    queryFn: () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        return JSON.parse(storedUser);
      }
      return null;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const login = useApiMutation(authService.login, {
    onSuccess: (data) => {
      localStorage.setItem('accessToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      queryClient.setQueryData(['auth', 'user'], data.user);
    },
  });

  const logout = useApiMutation(authService.logout, {
    onSuccess: () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      queryClient.clear();
    },
  });

  const updateProfile = useApiMutation(authService.updateProfile, {
    onSuccess: (data) => {
      localStorage.setItem('user', JSON.stringify(data.user));
      queryClient.setQueryData(['auth', 'user'], data.user);
    },
  });

  const changePassword = useApiMutation(authService.changePassword);

  const forgotPassword = useApiMutation(authService.forgotPassword);

  const resetPassword = useApiMutation(authService.resetPassword);

  return {
    user,
    isLoading,
    login,
    logout,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    isAuthenticated: !!user,
  };
};

// Login hook
export const useLogin = () => {
  return useApiMutation(authService.login);
};

// Logout hook
export const useLogout = () => {
  return useApiMutation(authService.logout);
};

// Profile hooks
export const useProfile = () => {
  return useApiQuery(
    ['auth', 'profile'],
    authService.getProfile,
    {
      enabled: !!localStorage.getItem('accessToken'),
    }
  );
};

export const useUpdateProfile = () => {
  return useApiMutation(authService.updateProfile);
};

export const useChangePassword = () => {
  return useApiMutation(authService.changePassword);
};

export const useForgotPassword = () => {
  return useApiMutation(authService.forgotPassword);
};

export const useResetPassword = () => {
  return useApiMutation(authService.resetPassword);
};
