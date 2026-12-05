"use client";

import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { ArrowRight, ChevronLeft, ChevronRight, History, Loader2 } from 'lucide-react';
import { auditService, AuditLog, PaginatedAuditLogs } from '@/services/audit';

const ENTITY_LABELS: Record<string, string> = {
  contact_message: 'Message de contact',
  product: 'Produit',
  category: 'Catégorie produit',
  user: 'Utilisateur',
  project: 'Projet',
  gallery_photo: 'Photo galerie',
  gallery_category: 'Catégorie galerie',
  subcategory: 'Sous-catégorie',
  setting: 'Réglage du site',
};

const FIELD_LABELS: Record<string, string> = {
  name: 'Nom',
  description: 'Description',
  price: 'Prix 1',
  price_2: 'Prix 2',
  price_mode: 'Prix affiché',
  reference: 'Code article',
  subcategory: 'Sous-catégorie',
  subcategory_id: 'Sous-catégorie',
  stock: 'Stock',
  image_url: 'Image',
  category_id: 'Catégorie',
  category: 'Catégorie',
  is_active: 'Actif',
  is_published: 'Publié',
  client_name: 'Client',
  location: 'Localisation',
  images: 'Photos',
  title: 'Intitulé',
  email: 'Email',
  full_name: 'Nom complet',
  role: 'Rôle',
  hashed_password: 'Mot de passe',
};

const ACTION_STYLES: Record<string, { label: string; className: string }> = {
  create: { label: 'a créé', className: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  update: { label: 'a modifié', className: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
  delete: { label: 'a supprimé', className: 'bg-rose-50 text-rose-700 border-rose-100' },
  status: { label: 'a changé le statut de', className: 'bg-amber-50 text-amber-700 border-amber-100' },
  reply: { label: 'a répondu à', className: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
};

const dateFmt = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

function formatValue(field: string, value: unknown): string {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'boolean') return value ? 'Oui' : 'Non';
  if (field === 'image_url') return 'image';
  if (field === 'price' && typeof value === 'number') return `${value.toLocaleString('fr-FR')} FCFA`;
  const s = String(value);
  return s.length > 80 ? `${s.slice(0, 80)}…` : s;
}

function LogEntry({ log }: { log: AuditLog }) {
  const style = ACTION_STYLES[log.action] ?? ACTION_STYLES.update;
  const changes = Object.entries(log.changes ?? {});
  const showChanges = log.action === 'update' || log.action === 'status';

  return (
    <li className="flex gap-3 py-4">
      <div className="w-9 h-9 rounded-full bg-slate-800 text-indigo-300 flex items-center justify-center text-[11px] font-bold uppercase shrink-0">
        {log.user_name.substring(0, 2)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-700 leading-relaxed">
          <span className="font-bold text-slate-900">{log.user_name}</span>{' '}
          <span className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded border ${style.className}`}>{style.label}</span>{' '}
          <span className="text-slate-500">{(ENTITY_LABELS[log.entity_type] ?? log.entity_type).toLowerCase()}</span>{' '}
          <span className="font-semibold text-slate-900">« {log.entity_label ?? `#${log.entity_id}`} »</span>
        </p>
        <time className="text-[10px] text-slate-400" dateTime={log.created_at}>
          {dateFmt.format(new Date(log.created_at))}
        </time>
        {showChanges && changes.length > 0 && (
          <ul className="mt-2 space-y-1 bg-slate-50 border border-slate-100 rounded-lg p-2.5">
            {changes.map(([field, [oldV, newV]]) => (
              <li key={field} className="text-[11px] text-slate-600 flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-slate-800">{FIELD_LABELS[field] ?? field} :</span>
                <span className="line-through text-slate-400">{formatValue(field, oldV)}</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="font-semibold text-slate-800">{formatValue(field, newV)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function HistoryPage() {
  const [data, setData] = useState<PaginatedAuditLogs | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [entityType, setEntityType] = useState('');
  const [action, setAction] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    auditService
      .getLogs({ page, size: 10, entity_type: entityType, action })
      .then((res) => { if (!cancelled) setData(res); })
      .catch(() => toast.error("Impossible de charger l'historique"))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [page, entityType, action]);

  const selectClass =
    'bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-700 outline-none';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white p-4 rounded-2xl border border-slate-200/80">
        <select value={entityType} onChange={(e) => { setEntityType(e.target.value); setPage(1); }} className={selectClass}>
          <option value="">Tous les éléments</option>
          {Object.entries(ENTITY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }} className={selectClass}>
          <option value="">Toutes les actions</option>
          <option value="create">Créations</option>
          <option value="update">Modifications</option>
          <option value="delete">Suppressions</option>
          <option value="status">Changements de statut</option>
          <option value="reply">Réponses aux messages</option>
        </select>
        {data && <span className="sm:ml-auto text-[11px] text-slate-400 font-semibold">{data.total} action(s)</span>}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 px-6">
        {loading && !data ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
            <p className="text-xs font-semibold text-slate-400">Chargement de l&apos;historique...</p>
          </div>
        ) : !data || data.items.length === 0 ? (
          <div className="py-12 text-center">
            <History className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h4 className="font-bold text-slate-800 text-sm">Aucune action enregistrée</h4>
            <p className="text-xs text-slate-500 mt-1">Les créations, modifications et suppressions apparaîtront ici.</p>
          </div>
        ) : (
          <ul className={`divide-y divide-slate-100 transition-opacity ${loading ? 'opacity-50' : ''}`}>
            {data.items.map((log) => <LogEntry key={log.id} log={log} />)}
          </ul>
        )}
      </div>

      {data && data.pages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => setPage((p) => p - 1)} disabled={page <= 1}
            className="p-2 rounded-lg border border-slate-200 bg-white disabled:opacity-40 cursor-pointer" aria-label="Page précédente">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-slate-600">Page {data.page} / {data.pages}</span>
          <button onClick={() => setPage((p) => p + 1)} disabled={page >= data.pages}
            className="p-2 rounded-lg border border-slate-200 bg-white disabled:opacity-40 cursor-pointer" aria-label="Page suivante">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
