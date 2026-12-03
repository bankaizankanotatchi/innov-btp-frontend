import { apiFetch } from './api';

export type AuditAction = 'create' | 'update' | 'delete' | 'status';

export interface AuditLog {
  id: number;
  user_id: number | null;
  user_name: string;
  action: AuditAction;
  entity_type: string;
  entity_id: number | null;
  entity_label: string | null;
  changes: Record<string, [unknown, unknown]> | null;
  created_at: string;
}

export interface PaginatedAuditLogs {
  items: AuditLog[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export const auditService = {
  getLogs(params: { page?: number; size?: number; entity_type?: string; action?: string } = {}): Promise<PaginatedAuditLogs> {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== '') sp.append(k, String(v));
    });
    const qs = sp.toString();
    return apiFetch(`/api/audit-logs/${qs ? `?${qs}` : ''}`);
  },
};
