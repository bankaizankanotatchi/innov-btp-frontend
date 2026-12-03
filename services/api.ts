const BASE_URL = process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production' ? 'https://innov.tadjo.dev' : 'http://localhost:8000');

interface ApiRequestOptions extends RequestInit {
  skipAuth?: boolean;
}

class ApiError extends Error {
  status: number;
  info: any;

  constructor(message: string, status: number, info: any) {
    super(message);
    this.status = status;
    this.info = info;
  }
}

const FIELD_LABELS: Record<string, string> = {
  email: 'Email',
  password: 'Mot de passe',
  full_name: 'Nom complet',
  role: 'Rôle',
  name: 'Nom',
  title: 'Intitulé',
};

/** FastAPI renvoie `detail` en texte (400/403/404) ou en liste d'erreurs (422). */
function formatDetail(detail: unknown): string | null {
  if (!detail) return null;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((d: { loc?: unknown[]; msg?: string; type?: string }) => {
        const field = Array.isArray(d?.loc) ? String(d.loc[d.loc.length - 1]) : '';
        const label = FIELD_LABELS[field] ?? field;
        let msg = d?.msg ?? 'valeur invalide';
        if (d?.type === 'value_error' && field === 'email') msg = 'adresse invalide';
        else if (d?.type === 'string_too_short') msg = 'trop court';
        else if (d?.type === 'missing') msg = 'obligatoire';
        else if (d?.type === 'string_pattern_mismatch') msg = 'valeur non autorisée';
        return label ? `${label} : ${msg}` : msg;
      })
      .join(' · ');
  }
  return null;
}

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

function subscribeTokenRefresh(cb: (token: string) => void) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token: string) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

export async function apiFetch(path: string, options: ApiRequestOptions = {}): Promise<any> {
  const url = `${BASE_URL}${path}`;
  const headers = new Headers(options.headers || {});

  // Ajouter Content-Type par défaut si on envoie du JSON et que ce n'est pas du FormData
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  // Ajouter le token d'accès
  if (!options.skipAuth) {
    const accessToken = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`);
    }
  }

  const fetchOptions: RequestInit = {
    ...options,
    headers,
  };

  try {
    let response = await fetch(url, fetchOptions);

    // Si non autorisé, tenter de rafraîchir le token
    if (response.status === 401 && !options.skipAuth) {
      const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null;
      if (refreshToken) {
        try {
          const newAccessToken = await handleTokenRefresh(refreshToken);
          // Mettre à jour l'en-tête de la requête d'origine et la rejouer
          headers.set('Authorization', `Bearer ${newAccessToken}`);
          response = await fetch(url, fetchOptions);
        } catch (refreshErr) {
          // Si le rafraîchissement échoue, on déconnecte
          if (typeof window !== 'undefined') {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            // Notification ou redirection
            window.dispatchEvent(new Event('auth_session_expired'));
          }
          throw refreshErr;
        }
      } else {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('auth_session_expired'));
        }
      }
    }

    if (!response.ok) {
      let info = null;
      try {
        info = await response.json();
      } catch (e) {
        // pas de JSON dans la réponse d'erreur
      }
      throw new ApiError(
        formatDetail(info?.detail) || 'Une erreur est survenue lors de la requête API',
        response.status,
        info
      );
    }

    // Retourner le JSON si présent, sinon null
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }
    return null;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(error instanceof Error ? error.message : 'Erreur réseau', 500, null);
  }
}

async function handleTokenRefresh(refreshToken: string): Promise<string> {
  if (isRefreshing) {
    return new Promise((resolve) => {
      subscribeTokenRefresh((token) => {
        resolve(token);
      });
    });
  }

  isRefreshing = true;

  try {
    const response = await fetch(`${BASE_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if (!response.ok) {
      throw new Error('Impossible de rafraîchir le token');
    }

    const data = await response.json();
    const newAccessToken = data.access_token;
    const newRefreshToken = data.refresh_token;

    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', newAccessToken);
      localStorage.setItem('refresh_token', newRefreshToken);
      
      // Mettre à jour les cookies pour le middleware Next.js
      document.cookie = `access_token=${newAccessToken}; path=/; max-age=${5 * 60}; SameSite=Lax`;
      document.cookie = `refresh_token=${newRefreshToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
    }

    isRefreshing = false;
    onRefreshed(newAccessToken);
    return newAccessToken;
  } catch (error) {
    isRefreshing = false;
    throw error;
  }
}
