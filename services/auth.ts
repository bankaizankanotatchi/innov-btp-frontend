import { apiFetch } from './api';

export interface UserProfile {
  id: number;
  email: string;
  full_name: string | null;
  role: string;
  is_active: boolean;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export const authService = {
  async login(email: string, password: string): Promise<UserProfile> {
    const data: AuthResponse = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      skipAuth: true,
    });

    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      
      // Enregistrer les cookies pour le middleware Next.js
      document.cookie = `access_token=${data.access_token}; path=/; max-age=${5 * 60}; SameSite=Lax`;
      document.cookie = `refresh_token=${data.refresh_token}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
    }

    return await this.getMe();
  },

  async logout(): Promise<void> {
    const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null;
    
    if (refreshToken) {
      try {
        await apiFetch('/api/auth/logout', {
          method: 'POST',
          body: JSON.stringify({ refresh_token: refreshToken }),
          skipAuth: true,
        });
      } catch (e) {
        console.error('Erreur lors de la déconnexion backend', e);
      }
    }

    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      
      // Supprimer les cookies pour le middleware Next.js
      document.cookie = "access_token=; path=/; max-age=0;";
      document.cookie = "refresh_token=; path=/; max-age=0;";
    }
  },

  async getMe(): Promise<UserProfile> {
    return await apiFetch('/api/auth/me', {
      method: 'GET',
    });
  },

  async updateMe(data: { full_name?: string; password?: string }): Promise<UserProfile> {
    return await apiFetch('/api/auth/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('access_token');
  }
};
