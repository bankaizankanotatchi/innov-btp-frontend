import { apiFetch } from './api';

export interface GalleryCategory {
  id: number;
  name: string;
  photo_count: number;
}

export interface GalleryPhoto {
  id: number;
  image_url: string;
  title: string | null;
  description: string | null;
  category_id: number | null;
  category: Pick<GalleryCategory, 'id' | 'name'> | null;
  created_at: string;
}

export interface PaginatedPhotos {
  items: GalleryPhoto[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export type GalleryPhotoInput = Pick<GalleryPhoto, 'image_url' | 'title' | 'description' | 'category_id'>;

export const PHOTOS_PER_PAGE = 10;

export function photosQuery(params: { page?: number; size?: number; category_id?: number | null }): string {
  const sp = new URLSearchParams();
  sp.set('page', String(params.page ?? 1));
  sp.set('size', String(params.size ?? PHOTOS_PER_PAGE));
  if (params.category_id) sp.set('category_id', String(params.category_id));
  return `/api/gallery/photos?${sp.toString()}`;
}

export const galleryService = {
  getCategories(): Promise<GalleryCategory[]> {
    return apiFetch('/api/gallery/categories', { skipAuth: true });
  },
  createCategory(name: string): Promise<GalleryCategory> {
    return apiFetch('/api/gallery/categories', { method: 'POST', body: JSON.stringify({ name }) });
  },
  updateCategory(id: number, name: string): Promise<GalleryCategory> {
    return apiFetch(`/api/gallery/categories/${id}`, { method: 'PUT', body: JSON.stringify({ name }) });
  },
  deleteCategory(id: number): Promise<void> {
    return apiFetch(`/api/gallery/categories/${id}`, { method: 'DELETE' });
  },
  getPhotos(params: { page?: number; size?: number; category_id?: number | null } = {}): Promise<PaginatedPhotos> {
    return apiFetch(photosQuery(params), { skipAuth: true });
  },
  createPhoto(data: GalleryPhotoInput): Promise<GalleryPhoto> {
    return apiFetch('/api/gallery/photos', { method: 'POST', body: JSON.stringify(data) });
  },
  updatePhoto(id: number, data: Partial<GalleryPhotoInput>): Promise<GalleryPhoto> {
    return apiFetch(`/api/gallery/photos/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  },
  deletePhoto(id: number): Promise<void> {
    return apiFetch(`/api/gallery/photos/${id}`, { method: 'DELETE' });
  },
};
