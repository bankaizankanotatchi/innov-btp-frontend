import { apiFetch } from './api';

export interface Category {
  id: number;
  name: string;
  description: string | null;
}

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    return await apiFetch('/api/categories/', {
      method: 'GET',
      skipAuth: true,
    });
  },

  async getCategory(id: number): Promise<Category> {
    return await apiFetch(`/api/categories/${id}`, {
      method: 'GET',
      skipAuth: true,
    });
  },

  async createCategory(category: Omit<Category, 'id'>): Promise<Category> {
    return await apiFetch('/api/categories/', {
      method: 'POST',
      body: JSON.stringify(category),
    });
  },

  async updateCategory(id: number, category: Partial<Omit<Category, 'id'>>): Promise<Category> {
    return await apiFetch(`/api/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(category),
    });
  },

  async deleteCategory(id: number): Promise<void> {
    return await apiFetch(`/api/categories/${id}`, {
      method: 'DELETE',
    });
  }
};
