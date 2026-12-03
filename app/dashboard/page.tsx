"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ImagePlus } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { galleryService, GalleryPhoto } from '@/services/gallery';
import { productService, Product } from '@/services/product';
import { projectService, Project } from '@/services/project';
import { contactService, ContactMessage } from '@/services/contact';
import { auditService, AuditLog } from '@/services/audit';

const ACTION_LABELS: Record<string, string> = {
  create: 'a créé',
  update: 'a modifié',
  delete: 'a supprimé',
  status: 'a changé le statut de',
  reply: 'a répondu à',
};

const ENTITY_LABELS: Record<string, string> = {
  product: 'le produit',
  category: 'la catégorie produit',
  project: 'le projet',
  gallery_photo: 'la photo',
  gallery_category: 'la catégorie photo',
  user: "l'utilisateur",
  contact_message: 'le message de',
};

const fcfa = new Intl.NumberFormat('fr-FR');

const dayFmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const shortFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

function relative(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 60000;
  if (diff < 1) return "à l'instant";
  if (diff < 60) return `il y a ${Math.round(diff)} min`;
  if (diff < 60 * 24) return `il y a ${Math.round(diff / 60)} h`;
  return shortFmt.format(new Date(iso));
}

function Stat({ label, value, hint, href, accent = false }: {
  label: string; value: number | string | null; hint: string; href: string; accent?: boolean;
}) {
  return (
    <Link href={href}
      className="group bg-white rounded-xl border border-slate-900/[0.07] px-5 py-4 hover:border-slate-900/15 transition-colors">
      <p className="text-[13px] text-slate-500">{label}</p>
      <p className={`mt-1 text-[28px] leading-9 font-semibold tabular-nums ${accent ? 'text-brand-600' : 'text-slate-900'}`}>
        {value ?? '—'}
      </p>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    </Link>
  );
}

function Panel({ title, href, linkLabel, children }: {
  title: string; href?: string; linkLabel?: string; children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-xl border border-slate-900/[0.07] overflow-hidden">
      <header className="h-12 px-5 flex items-center justify-between border-b border-slate-900/[0.06]">
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
        {href && (
          <Link href={href} className="inline-flex items-center gap-1 text-[13px] text-brand-600 hover:text-brand-800 transition-colors">
            {linkLabel} <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}

export default function DashboardHome() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [photosTotal, setPhotosTotal] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesTotal, setMessagesTotal] = useState<number | null>(null);
  const [unread, setUnread] = useState<number | null>(null);
  const [recent, setRecent] = useState<AuditLog[]>([]);

  useEffect(() => {
    Promise.allSettled([
      galleryService.getPhotos({ page: 1, size: 6 }),
      productService.getProductsAdmin(),
      projectService.getProjectsAdmin(),
      contactService.list({ page: 1, size: 5 }),
      isAdmin ? auditService.getLogs({ page: 1, size: 5 }) : Promise.reject(new Error('non admin')),
    ]).then(([p, prods, projs, m, logs]) => {
      if (p.status === 'fulfilled') { setPhotos(p.value.items); setPhotosTotal(p.value.total); }
      if (prods.status === 'fulfilled') setProducts(prods.value);
      if (projs.status === 'fulfilled') setProjects(projs.value);
      if (m.status === 'fulfilled') { setMessages(m.value.items); setMessagesTotal(m.value.total); setUnread(m.value.unread_count); }
      if (logs.status === 'fulfilled') setRecent(logs.value.items);
      setLoading(false);
    });
  }, [isAdmin]);

  const today = dayFmt.format(new Date());
  const outOfStock = products?.filter((p) => p.stock <= 0).length ?? 0;
  const stockValue = products ? products.reduce((n, p) => n + p.price * p.stock, 0) : null;
  const published = projects?.filter((p) => p.is_published).length ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[13px] text-slate-500 first-letter:uppercase">{today}</p>
        <p className="mt-1 text-xl font-semibold text-slate-900">
          {loading
            ? 'Chargement…'
            : unread
              ? `${unread} demande${unread > 1 ? 's' : ''} à traiter`
              : 'Aucune demande en attente'}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Demandes non lues" value={unread} hint={messagesTotal !== null ? `Sur ${messagesTotal} message${messagesTotal > 1 ? 's' : ''} reçu${messagesTotal > 1 ? 's' : ''}` : 'Contact et devis'} href="/dashboard/messages" accent={!!unread} />
        <Stat label="Produits" value={products?.length ?? null} hint={outOfStock ? `${outOfStock} en rupture de stock` : 'Tous en stock'} href="/dashboard/products" />
        <Stat label="Valeur du stock" value={stockValue !== null ? `${fcfa.format(stockValue)} FCFA` : null} hint="Prix × quantité en stock" href="/dashboard/products" />
        <Stat label="Projets" value={projects?.length ?? null} hint={`${published} publié${published > 1 ? 's' : ''} sur le site`} href="/dashboard/projects" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] items-start">
        <Panel title="Dernières demandes" href="/dashboard/messages" linkLabel="Ouvrir les messages">
          {loading ? (
            <ul className="divide-y divide-slate-900/[0.06]">
              {Array.from({ length: 4 }).map((_, i) => (
                <li key={i} className="h-[68px] px-5 flex items-center"><div className="h-3 w-2/3 rounded bg-slate-100" /></li>
              ))}
            </ul>
          ) : messages.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-slate-500">
              Les demandes envoyées depuis le formulaire de contact apparaîtront ici.
            </p>
          ) : (
            <ul className="divide-y divide-slate-900/[0.06]">
              {messages.map((m) => (
                <li key={m.id}>
                  <Link href="/dashboard/messages" className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors">
                    <span aria-hidden="true"
                      className={`mt-2 w-2 h-2 rounded-full shrink-0 ${m.is_read ? 'bg-transparent' : 'bg-emerald-600'}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <p className={`text-sm truncate ${m.is_read ? 'text-slate-700' : 'font-semibold text-slate-900'}`}>{m.name}</p>
                        {m.kind === 'devis' && <span className="text-[11px] text-brass-600 font-medium">Devis</span>}
                        <span className="ml-auto text-xs text-slate-500 tabular-nums shrink-0">{relative(m.created_at)}</span>
                      </div>
                      <p className="text-[13px] text-slate-500 truncate mt-0.5">{m.message}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Dernières photos" href="/dashboard/gallery" linkLabel={photosTotal ? `Galerie · ${photosTotal}` : "Galerie"}>
          {loading ? (
            <div className="grid grid-cols-3 gap-1.5 p-4">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="aspect-square rounded-lg bg-slate-100" />)}
            </div>
          ) : photos.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-sm text-slate-500">Aucune photo publiée pour l&apos;instant.</p>
              <Link href="/dashboard/gallery"
                className="mt-4 inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-[13px] font-medium transition-colors">
                <ImagePlus className="w-4 h-4" strokeWidth={1.75} /> Ajouter une photo
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5 p-4">
              {photos.map((p) => (
                <Link key={p.id} href="/dashboard/gallery"
                  className="relative aspect-square rounded-lg overflow-hidden bg-slate-100 ring-1 ring-slate-900/[0.06]">
                  <Image src={p.image_url} alt={p.title || p.category?.name || 'Photo'} fill sizes="140px" className="object-cover" />
                </Link>
              ))}
            </div>
          )}
        </Panel>
      </div>

      {isAdmin && (
        <Panel title="Dernières actions" href="/dashboard/history" linkLabel="Tout l'historique">
          {recent.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-500">
              {loading ? 'Chargement…' : 'Aucune action enregistrée pour le moment.'}
            </p>
          ) : (
            <ul className="divide-y divide-slate-900/[0.06]">
              {recent.map((log) => (
                <li key={log.id} className="h-11 px-5 flex items-center gap-3 text-[13px]">
                  <p className="min-w-0 flex-1 truncate text-slate-600">
                    <span className="font-medium text-slate-900">{log.user_name}</span>{' '}
                    {ACTION_LABELS[log.action] ?? log.action} {ENTITY_LABELS[log.entity_type] ?? log.entity_type}
                    {log.entity_label && <span className="text-slate-900"> « {log.entity_label} »</span>}
                  </p>
                  <span className="text-xs text-slate-500 tabular-nums shrink-0">{relative(log.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      )}
    </div>
  );
}
