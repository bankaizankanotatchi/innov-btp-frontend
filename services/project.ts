import { apiFetch } from './api';

export interface ProjectImage {
  id?: number;
  image_url: string;
  caption: string | null;
  position?: number;
}

export interface Project {
  id: number;
  name: string;
  client_name: string | null;
  location: string | null;
  description: string | null;
  is_published: boolean;
  created_at: string;
  images: ProjectImage[];
}

export type ProjectInput = Omit<Project, 'id' | 'created_at' | 'images'> & {
  images: { image_url: string; caption: string | null }[];
};

export const projectService = {
  getProjectsAdmin(): Promise<Project[]> {
    return apiFetch('/api/projects/all-admin');
  },
  createProject(data: ProjectInput): Promise<Project> {
    return apiFetch('/api/projects/', { method: 'POST', body: JSON.stringify(data) });
  },
  updateProject(id: number, data: Partial<ProjectInput>): Promise<Project> {
    return apiFetch(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  },
  deleteProject(id: number): Promise<void> {
    return apiFetch(`/api/projects/${id}`, { method: 'DELETE' });
  },
};
