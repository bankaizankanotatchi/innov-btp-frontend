"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import {
  ArrowLeft, Check, CheckCheck, FileText, Inbox, Loader2, Mail, MailOpen,
  MapPin, Phone, Search, Send, Trash2,
} from 'lucide-react';
import { contactService, ContactMessage, UNREAD_EVENT } from '@/services/contact';
import { useAuth } from '@/hooks/useAuth';

const PAGE_SIZE = 10;

const timeFmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' });
const dayFmt = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' });
const fullFmt = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeStyle: 'short' });

/** Heure si aujourd'hui, « Hier », sinon la date — comme une messagerie. */
function listDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) return timeFmt.format(d);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return 'Hier';
  return dayFmt.format(d);
}

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase() || '?';
}

const AVATAR_TONES = [
  'bg-sky-100 text-sky-800', 'bg-amber-100 text-amber-800', 'bg-emerald-100 text-emerald-800',
  'bg-rose-100 text-rose-800', 'bg-violet-100 text-violet-800', 'bg-teal-100 text-teal-800',
];
function avatarTone(email: string): string {
  let h = 0;
  for (const c of email) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return AVATAR_TONES[h % AVATAR_TONES.length];
}

function lastActivity(m: ContactMessage): { text: string; at: string; mine: boolean } {
  const last = m.replies[m.replies.length - 1];
  return last
    ? { text: last.body, at: last.created_at, mine: true }
    : { text: m.message, at: m.created_at, mine: false };
}

export default function MessagesPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<ContactMessage[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const threadEnd = useRef<HTMLDivElement>(null);

  const selected = useMemo(() => items.find((m) => m.id === selectedId) ?? null, [items, selectedId]);

  const publishUnread = (count: number) => {
    setUnreadCount(count);
    window.dispatchEvent(new CustomEvent(UNREAD_EVENT, { detail: count }));
  };

  const load = useCallback(async (p: number, unread: boolean, q: string) => {
    setLoading(true);
    try {
      const res = await contactService.list({ page: p, size: PAGE_SIZE, unread, q });
      setItems(res.items);
      setTotal(res.total);
      setPages(res.pages);
      publishUnread(res.unread_count);
    } catch (e) {
      toast.error((e as Error).message || 'Impossible de charger les messages');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(page, unreadOnly, search); }, [load, page, unreadOnly, search]);

  // Recherche avec un léger délai pour ne pas interroger l'API à chaque frappe
  useEffect(() => {
    const t = window.setTimeout(() => { setPage(1); setSearch(query.trim()); }, 350);
    return () => window.clearTimeout(t);
  }, [query]);

  useEffect(() => { threadEnd.current?.scrollIntoView({ block: 'end' }); }, [selectedId, selected?.replies.length]);

  const replace = (updated: ContactMessage) =>
    setItems((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));

  const open = async (m: ContactMessage) => {
    setSelectedId(m.id);
    setDraft('');
    if (!m.is_read) {
      replace({ ...m, is_read: true });
      publishUnread(Math.max(0, unreadCount - 1));
      try {
        replace(await contactService.setRead(m.id, true));
      } catch {
        replace(m);
        publishUnread(unreadCount);
      }
    }
  };

  const markUnread = async () => {
    if (!selected) return;
    try {
      replace(await contactService.setRead(selected.id, false));
      publishUnread(unreadCount + 1);
      setSelectedId(null);
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const remove = async () => {
    if (!selected || !confirm(`Supprimer définitivement le message de ${selected.name} ?`)) return;
    try {
      await contactService.remove(selected.id);
      setSelectedId(null);
      toast.success('Message supprimé');
      load(page, unreadOnly, search);
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const send = async () => {
    if (!selected || !draft.trim() || sending) return;
    setSending(true);
    try {
      replace(await contactService.reply(selected.id, draft.trim()));
      setDraft('');
      toast.success(`Réponse envoyée à ${selected.email}`);
    } catch (e) {
      toast.error((e as Error).message || "Échec de l'envoi");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] min-h-[520px] bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex">
      {/* ── Liste des conversations ── */}
      <aside className={`w-full md:w-[340px] lg:w-[380px] shrink-0 border-r border-slate-200/80 flex flex-col ${selected ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 space-y-3 border-b border-slate-100">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un nom, un email, un mot…"
              className="w-full bg-slate-100 focus:bg-white border border-transparent focus:border-slate-300 rounded-lg py-2 pl-9 pr-3 text-[13px] text-slate-800 placeholder:text-slate-500 outline-none transition"
            />
          </div>
          <div className="flex gap-2" role="tablist">
            {[{ v: false, l: 'Tous' }, { v: true, l: 'Non lus' }].map(({ v, l }) => (
              <button
                key={l}
                role="tab"
                aria-selected={unreadOnly === v}
                onClick={() => { setUnreadOnly(v); setPage(1); }}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  unreadOnly === v ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {l}
                {v && unreadCount > 0 && <span className="ml-1.5 tabular-nums">{unreadCount}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className={`flex-1 overflow-y-auto transition-opacity ${loading && items.length ? 'opacity-60' : ''}`}>
          {loading && !items.length ? (
            <ul aria-busy="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <li key={i} className="flex gap-3 px-4 py-3.5 animate-pulse">
                  <div className="w-11 h-11 rounded-full bg-slate-100" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3 w-1/2 bg-slate-100 rounded" />
                    <div className="h-3 w-4/5 bg-slate-100 rounded" />
                  </div>
                </li>
              ))}
            </ul>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-8 py-16">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <Inbox className="w-7 h-7 text-slate-400" />
              </div>
              <p className="text-sm font-semibold text-slate-800">
                {search ? 'Aucun résultat' : unreadOnly ? 'Tout est lu' : 'Aucun message pour le moment'}
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-[30ch]">
                {search
                  ? `Rien ne correspond à « ${search} ».`
                  : 'Les demandes envoyées depuis le formulaire de contact du site arrivent ici.'}
              </p>
            </div>
          ) : (
            <ul>
              {items.map((m) => {
                const last = lastActivity(m);
                const unread = !m.is_read;
                const active = m.id === selectedId;
                return (
                  <li key={m.id}>
                    <button
                      onClick={() => open(m)}
                      className={`w-full flex gap-3 px-4 py-3 text-left transition-colors border-b border-slate-100 ${
                        active ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 ${avatarTone(m.email)}`}>
                        {initials(m.name)}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="flex items-baseline gap-2">
                          <span className={`truncate text-[14px] ${unread ? 'font-bold text-slate-900' : 'font-medium text-slate-800'}`}>
                            {m.name}
                          </span>
                          <span className={`ml-auto text-[11px] shrink-0 tabular-nums ${unread ? 'text-emerald-600 font-semibold' : 'text-slate-500'}`}>
                            {listDate(last.at)}
                          </span>
                        </span>
                        <span className="flex items-center gap-2 mt-0.5">
                          {last.mine && <CheckCheck className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-label="Répondu" />}
                          {m.kind === 'devis' && (
                            <span className="text-[10px] font-bold uppercase tracking-wide text-amber-800 bg-amber-100 rounded px-1.5 py-px shrink-0">Devis</span>
                          )}
                          <span className={`truncate text-[13px] ${unread ? 'text-slate-800 font-medium' : 'text-slate-500'}`}>
                            {last.text}
                          </span>
                          {unread && (
                            <span className="ml-auto w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" aria-label="Non lu" />
                          )}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {pages > 1 && (
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-slate-100 text-xs text-slate-600">
            <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="font-semibold disabled:opacity-40 hover:text-slate-900">Précédent</button>
            <span className="tabular-nums">{page} / {pages} · {total} message(s)</span>
            <button disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="font-semibold disabled:opacity-40 hover:text-slate-900">Suivant</button>
          </div>
        )}
      </aside>

      {/* ── Conversation ── */}
      <section className={`flex-1 min-w-0 flex-col ${selected ? 'flex' : 'hidden md:flex'}`}>
        {!selected ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-10 bg-slate-50">
            <div className="w-20 h-20 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-5">
              <MailOpen className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-base font-semibold text-slate-800">Sélectionnez un message</p>
            <p className="text-sm text-slate-500 mt-1 max-w-[42ch]">
              Ouvrez une demande pour la lire et répondre au client. La réponse part dans sa boîte email, signée de votre nom.
            </p>
          </div>
        ) : (
          <>
            <header className="flex items-center gap-3 px-4 py-3 border-b border-slate-200/80 bg-white">
              <button onClick={() => setSelectedId(null)} className="md:hidden p-1.5 -ml-1 rounded-lg hover:bg-slate-100" aria-label="Retour à la liste">
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              <span className={`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 ${avatarTone(selected.email)}`}>
                {initials(selected.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900 truncate">{selected.name}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500">
                  <a href={`mailto:${selected.email}`} className="inline-flex items-center gap-1 hover:text-slate-800"><Mail className="w-3 h-3" />{selected.email}</a>
                  {selected.phone && <a href={`tel:${selected.phone}`} className="inline-flex items-center gap-1 hover:text-slate-800"><Phone className="w-3 h-3" />{selected.phone}</a>}
                  {selected.city && <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" />{selected.city}</span>}
                </div>
              </div>
              <button onClick={markUnread} title="Marquer comme non lu" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800">
                <Mail className="w-4 h-4" />
              </button>
              <button onClick={remove} title="Supprimer" className="p-2 rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600">
                <Trash2 className="w-4 h-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-3 bg-[#f4f1ea] [background-image:radial-gradient(rgba(15,23,42,0.045)_1px,transparent_1px)] [background-size:18px_18px]">
              <p className="text-center">
                <span className="inline-block text-[11px] font-medium text-slate-600 bg-white/90 rounded-md px-2.5 py-1 shadow-[0_1px_1px_rgba(15,23,42,0.08)]">
                  {fullFmt.format(new Date(selected.created_at))}
                  {selected.kind === 'devis' && <> · <FileText className="inline w-3 h-3 -mt-0.5" /> Demande de devis</>}
                </span>
              </p>

              <div className="flex">
                <div className="max-w-[85%] sm:max-w-[70%] bg-white rounded-xl rounded-tl-sm px-3.5 py-2.5 shadow-[0_1px_1px_rgba(15,23,42,0.1)]">
                  <p className="text-[14px] text-slate-800 whitespace-pre-wrap break-words leading-relaxed">{selected.message}</p>
                  <p className="text-[10px] text-slate-500 text-right mt-1 tabular-nums">{timeFmt.format(new Date(selected.created_at))}</p>
                </div>
              </div>

              {selected.replies.map((r) => (
                <div key={r.id} className="flex justify-end">
                  <div className="max-w-[85%] sm:max-w-[70%] bg-[#d9fdd3] rounded-xl rounded-tr-sm px-3.5 py-2.5 shadow-[0_1px_1px_rgba(15,23,42,0.1)]">
                    <p className="text-[11px] font-semibold text-emerald-800 mb-0.5">{r.user_name}</p>
                    <p className="text-[14px] text-slate-800 whitespace-pre-wrap break-words leading-relaxed">{r.body}</p>
                    <p className="text-[10px] text-emerald-900/70 text-right mt-1 flex items-center justify-end gap-1 tabular-nums">
                      Envoyé par email · {dayFmt.format(new Date(r.created_at))} {timeFmt.format(new Date(r.created_at))}
                      <Check className="w-3 h-3" />
                    </p>
                  </div>
                </div>
              ))}
              <div ref={threadEnd} />
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); send(); }}
              className="flex items-end gap-2 px-3 sm:px-4 py-3 bg-slate-50 border-t border-slate-200/80"
            >
              <label className="sr-only" htmlFor="reply">Réponse</label>
              <textarea
                id="reply"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } }}
                rows={Math.min(6, Math.max(1, draft.split('\n').length))}
                placeholder={`Répondre à ${selected.name}… (envoyé à ${selected.email})`}
                className="flex-1 resize-none bg-white border border-slate-200 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-[14px] text-slate-800 placeholder:text-slate-500 outline-none leading-relaxed"
              />
              <button
                type="submit"
                disabled={!draft.trim() || sending}
                aria-label="Envoyer la réponse"
                className="w-11 h-11 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shrink-0 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </form>
            <p className="px-4 pb-2 bg-slate-50 text-[11px] text-slate-500">
              Signé « {user?.full_name || user?.email} » au nom de l&apos;entreprise · Ctrl + Entrée pour envoyer
            </p>
          </>
        )}
      </section>
    </div>
  );
}
