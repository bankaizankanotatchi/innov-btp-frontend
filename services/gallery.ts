import { apiFetch } from './api';

export interface GalleryCategory {
  id: number;
  name: string;
}

export interface GalleryPhoto {
  id: number;
  image_url: string;
  title: string;
  description: string | null;
  category_id: number | null;
  category: GalleryCategory | null;
  created_at: string;
}

export type GalleryPhotoInput = Pick<GalleryPhoto, 'image_url' | 'title' | 'description' | 'category_id'>;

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
  getPhotos(): Promise<GalleryPhoto[]> {
    return apiFetch('/api/gallery/photos', { skipAuth: true });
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
