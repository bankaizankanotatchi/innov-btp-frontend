import { apiFetch } from './api';

export interface ContactReply {
  id: number;
  user_name: string;
  body: string;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
  kind: 'contact' | 'devis';
  message: string;
  is_read: boolean;
  read_at: string | null;
  created_at: string;
  replies: ContactReply[];
}

export interface PaginatedContactMessages {
  items: ContactMessage[];
  total: number;
  page: number;
  size: number;
  pages: number;
  unread_count: number;
}

/** Événement émis quand le nombre de messages non lus change (badge du menu). */
export const UNREAD_EVENT = 'contact-unread-changed';

export const contactService = {
  list(params: { page?: number; size?: number; unread?: boolean; q?: string } = {}): Promise<PaginatedContactMessages> {
    const sp = new URLSearchParams();
    if (params.page) sp.set('page', String(params.page));
    if (params.size) sp.set('size', String(params.size));
    if (params.unread) sp.set('unread', 'true');
    if (params.q) sp.set('q', params.q);
    const qs = sp.toString();
    return apiFetch(`/api/contact-messages/${qs ? `?${qs}` : ''}`);
  },
  unreadCount(): Promise<{ count: number }> {
    return apiFetch('/api/contact-messages/unread-count');
  },
  setRead(id: number, isRead: boolean): Promise<ContactMessage> {
    return apiFetch(`/api/contact-messages/${id}/read`, { method: 'PATCH', body: JSON.stringify({ is_read: isRead }) });
  },
  reply(id: number, body: string): Promise<ContactMessage> {
    return apiFetch(`/api/contact-messages/${id}/reply`, { method: 'POST', body: JSON.stringify({ body }) });
  },
  remove(id: number): Promise<void> {
    return apiFetch(`/api/contact-messages/${id}`, { method: 'DELETE' });
  },
};
