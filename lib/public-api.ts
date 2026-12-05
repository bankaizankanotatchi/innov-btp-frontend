/**
 * Lecture côté serveur (RSC) des données publiques de l'API.
 * Revalidation ISR : le contenu ajouté depuis le dashboard apparaît sous 60 s.
 */
import { cache } from 'react';
import type { Project } from '@/services/project';
import type { Product } from '@/services/product';
import type { GalleryCategory } from '@/services/gallery';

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

export interface GalleryFeedItem {
  key: string;
  image_url: string;
  title: string | null;
  description: string | null;
  category: string;
  project: { id: number; name: string } | null;
}

export interface GalleryFeed {
  items: GalleryFeedItem[];
  total: number;
  page: number;
  size: number;
  pages: number;
  filters: { value: string; label: string; count: number }[];
}

/** Galerie publique : photos libres + photos des projets, 10 par page, filtrables. */
export function getGalleryFeed({ page = 1, category = '' }: { page?: number; category?: string } = {}): Promise<GalleryFeed> {
  const sp = new URLSearchParams({ page: String(page), size: '10' });
  if (category) sp.set('category', category);
  return getJson<GalleryFeed>(`/api/gallery/feed?${sp.toString()}`, {
    items: [], total: 0, page, size: 10, pages: 1, filters: [],
  });
}

export function getGalleryCategories(): Promise<GalleryCategory[]> {
  return getJson<GalleryCategory[]>('/api/gallery/categories', []);
}

/** Fiche produit (ISR 60 s), dédupliquée entre generateMetadata et la page. */
export const getPublicProduct = cache((id: number): Promise<Product | null> =>
  getJson<Product | null>(`/api/products/${id}`, null));
