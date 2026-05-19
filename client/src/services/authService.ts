import { api } from './api';
import type { ApiResponse, User } from '@/types';

interface AuthData {
  user: User;
  token: string;
}

export const authService = {
  register: async (data: {
    name: string;
    email: string;
    password: string;
    role?: 'admin' | 'sales';
  }): Promise<AuthData> => {
    const res = await api.post<ApiResponse<AuthData>>('/auth/register', data);
    return res.data.data!;
  },

  login: async (email: string, password: string): Promise<AuthData> => {
    const res = await api.post<ApiResponse<AuthData>>('/auth/login', { email, password });
    return res.data.data!;
  },

  getMe: async (): Promise<User> => {
    const res = await api.get<ApiResponse<User>>('/auth/me');
    return res.data.data!;
  },
};
