import { api } from '../lib/api';
import { User } from '../types/models';

export interface AuthResponse {
  user: User;
  token: string;
}

export async function register(input: { name: string; email: string; password: string; confirmPassword: string }) {
  const res = await api.post<{ success: true; data: AuthResponse }>('/auth/register', input);
  return res.data.data;
}

export async function login(input: { email: string; password: string }) {
  const res = await api.post<{ success: true; data: AuthResponse }>('/auth/login', input);
  return res.data.data;
}

export async function getMe() {
  const res = await api.get<{ success: true; data: User }>('/auth/me');
  return res.data.data;
}

export async function forgotPassword(email: string) {
  const res = await api.post<{ success: true; data: { message: string } }>('/auth/forgot-password', { email });
  return res.data.data;
}

export async function updateProfile(input: Partial<{ name: string; email: string; theme: string }>) {
  const res = await api.put<{ success: true; data: User }>('/users/me', input);
  return res.data.data;
}

export async function changePassword(input: { currentPassword: string; newPassword: string; confirmNewPassword: string }) {
  const res = await api.put<{ success: true; data: { success: boolean } }>('/users/me/password', input);
  return res.data.data;
}
