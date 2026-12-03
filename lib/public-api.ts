/**
 * Lecture côté serveur (RSC) des données publiques de l'API.
 * Revalidation ISR : le contenu ajouté depuis le dashboard apparaît sous 60 s.
 */
import type { Project } from '@/services/project';
import type { GalleryCategory, GalleryPhoto } from '@/services/gallery';

const API_URL = process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production' ? 'https://innov.tadjo.dev' : 'http://localhost:8000');
const REVALIDATE = 60;

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export function getProjects(limit?: number): Promise<Project[]> {
  return getJson<Project[]>(`/api/projects/${limit ? `?limit=${limit}` : ''}`, []);
}

export function getProject(id: number): Promise<Project | null> {
  return getJson<Project | null>(`/api/projects/${id}`, null);
}

export function getGalleryPhotos(): Promise<GalleryPhoto[]> {
  return getJson<GalleryPhoto[]>('/api/gallery/photos', []);
}

export function getGalleryCategories(): Promise<GalleryCategory[]> {
  return getJson<GalleryCategory[]>('/api/gallery/categories', []);
}
