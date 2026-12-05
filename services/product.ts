import { apiFetch } from './api';
import { Category } from './category';

export interface SubcategoryRef {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  category_id: number | null;
  subcategory_id?: number | null;
  reference?: string | null;
  price_2?: number | null;
  is_active: boolean;
  category?: Category | null;
  subcategory?: SubcategoryRef | null;
}

export interface PaginatedProducts {
  items: Product[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface ProductFilterParams {
  page?: number;
  size?: number;
  q?: string;
  category_id?: number | null;
  subcategory_id?: number | null;
  min_price?: number;
  max_price?: number;
}

export const productService = {
  async getProducts(params: ProductFilterParams = {}): Promise<PaginatedProducts> {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.size) searchParams.append('size', params.size.toString());
    if (params.q) searchParams.append('q', params.q);
    if (params.category_id) searchParams.append('category_id', params.category_id.toString());
    if (params.subcategory_id) searchParams.append('subcategory_id', params.subcategory_id.toString());
    if (params.min_price !== undefined) searchParams.append('min_price', params.min_price.toString());
    if (params.max_price !== undefined) searchParams.append('max_price', params.max_price.toString());

    const queryString = searchParams.toString();
    const path = `/api/products/${queryString ? `?${queryString}` : ''}`;

    return await apiFetch(path, {
      method: 'GET',
      skipAuth: true,
    });
  },

  async getProductsAdmin(): Promise<Product[]> {
    return await apiFetch('/api/products/all-admin', {
      method: 'GET',
    });
  },

  async getProduct(id: number): Promise<Product> {
    return await apiFetch(`/api/products/${id}`, {
      method: 'GET',
      skipAuth: true,
    });
  },

  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    return await apiFetch('/api/products/', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  },

  async updateProduct(id: number, product: Partial<Omit<Product, 'id'>>): Promise<Product> {
    return await apiFetch(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  },

  async deleteProduct(id: number): Promise<void> {
    return await apiFetch(`/api/products/${id}`, {
      method: 'DELETE',
    });
  },

  async uploadImage(file: File): Promise<{ image_url: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return await apiFetch('/api/products/upload-image', {
      method: 'POST',
      body: formData,
    });
  }
};
