import { apiFetch } from './api';
import { UserProfile } from './auth';

export const userService = {
  async getUsers(): Promise<UserProfile[]> {
    return await apiFetch('/api/users/', {
      method: 'GET',
    });
  },

  async createUser(user: Omit<UserProfile, 'id' | 'is_active'> & { password: string }): Promise<UserProfile> {
    return await apiFetch('/api/users/', {
      method: 'POST',
      body: JSON.stringify({
        ...user,
        is_active: true
      }),
    });
  },

  async updateUser(id: number, user: Partial<UserProfile & { password?: string }>): Promise<UserProfile> {
    return await apiFetch(`/api/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(user),
    });
  },

  async updateUserStatus(id: number): Promise<UserProfile> {
    return await apiFetch(`/api/users/${id}/status`, {
      method: 'PATCH',
    });
  },

  async deleteUser(id: number): Promise<void> {
    return await apiFetch(`/api/users/${id}`, {
      method: 'DELETE',
    });
  }
};
