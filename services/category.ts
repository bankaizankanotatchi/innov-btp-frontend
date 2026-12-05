import { apiFetch } from './api';

export interface Subcategory {
  id: number;
  name: string;
  category_id: number;
  product_count: number;
}

export interface Category {
  id: number;
  name: string;
  description: string | null;
  product_count?: number;
  subcategories?: Subcategory[];
}

export type CategoryInput = Pick<Category, 'name' | 'description'>;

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

  async createCategory(category: CategoryInput): Promise<Category> {
    return await apiFetch('/api/categories/', {
      method: 'POST',
      body: JSON.stringify(category),
    });
  },

  async updateCategory(id: number, category: Partial<CategoryInput>): Promise<Category> {
    return await apiFetch(`/api/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(category),
    });
  },

  async deleteCategory(id: number): Promise<void> {
    return await apiFetch(`/api/categories/${id}`, {
      method: 'DELETE',
    });
  },

  // ── Sous-catégories ──
  async createSubcategory(categoryId: number, name: string): Promise<Subcategory> {
    return await apiFetch(`/api/categories/${categoryId}/subcategories`, {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  },

  async updateSubcategory(id: number, name: string): Promise<Subcategory> {
    return await apiFetch(`/api/categories/subcategories/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    });
  },

  async deleteSubcategory(id: number): Promise<void> {
    return await apiFetch(`/api/categories/subcategories/${id}`, {
      method: 'DELETE',
    });
  }
};
