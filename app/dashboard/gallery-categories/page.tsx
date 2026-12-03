"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { Check, Edit, Images, Loader2, Plus, Search, Tag, Trash2, X } from 'lucide-react';
import { galleryService, GalleryCategory } from '@/services/gallery';
import Pagination from '@/components/ui/Pagination';

export default function CategoriesPage() {
  const [page, setPage] = useState(1);
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<{ id: number; name: string } | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const load = () =>
    galleryService.getCategories()
      .then(setCategories)
      .catch(() => toast.error('Impossible de charger les catégories'))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      await galleryService.createCategory(newName.trim());
      toast.success(`Catégorie « ${newName.trim()} » créée`);
      setNewName('');
      load();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setCreating(false);
    }
  };

  const rename = async () => {
    if (!editing?.name.trim()) return;
    setBusyId(editing.id);
    try {
      await galleryService.updateCategory(editing.id, editing.name.trim());
      setEditing(null);
      load();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (c: GalleryCategory) => {
    if (!confirm(`Supprimer la catégorie « ${c.name} » ?`)) return;
    setBusyId(c.id);
    try {
      await galleryService.deleteCategory(c.id);
      toast.success('Catégorie supprimée');
      load();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const filtered = categories.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase()));
  const PER_PAGE = 10;
  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
      <section className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Rechercher une catégorie"
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2.5 pl-9 pr-3 text-xs font-semibold text-slate-800 outline-none" />
          </div>
          <span className="text-[11px] text-slate-500 font-semibold tabular-nums shrink-0">{categories.length} catégorie(s)</span>
        </div>

        {loading ? (
          <div className="py-16 flex justify-center"><Loader2 className="w-6 h-6 animate-spin text-slate-300" /></div>
        ) : filtered.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
              <Tag className="w-6 h-6 text-slate-400" />
            </div>
            <p className="text-sm font-semibold text-slate-800">{search ? 'Aucune catégorie trouvée' : 'Aucune catégorie'}</p>
            <p className="text-xs text-slate-500 mt-1">Créez des catégories pour ranger les photos : Terrains, Villas, Chantiers…</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {paged.map((c) => {
              const used = c.photo_count > 0;
              const isEditing = editing?.id === c.id;
              return (
                <li key={c.id} className="flex items-center gap-3 px-4 py-3">
                  <span className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                    <Tag className="w-4 h-4 text-indigo-600" />
                  </span>
                  {isEditing ? (
                    <input value={editing.name} autoFocus aria-label="Nouveau nom"
                      onChange={(e) => setEditing({ id: c.id, name: e.target.value })}
                      onKeyDown={(e) => { if (e.key === 'Enter') rename(); if (e.key === 'Escape') setEditing(null); }}
                      className="flex-1 bg-slate-50 border border-indigo-300 rounded-lg px-3 py-2 text-sm outline-none" />
                  ) : (
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{c.name}</p>
                      <Link href="/dashboard/gallery" className="text-[11px] text-slate-500 inline-flex items-center gap-1 hover:text-indigo-600">
                        <Images className="w-3 h-3" />{c.photo_count} photo{c.photo_count > 1 ? 's' : ''}
                      </Link>
                    </div>
                  )}
                  {isEditing ? (
                    <>
                      <button onClick={rename} disabled={busyId === c.id} aria-label="Enregistrer"
                        className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 cursor-pointer">
                        {busyId === c.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                      </button>
                      <button onClick={() => setEditing(null)} aria-label="Annuler" className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer">
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => setEditing({ id: c.id, name: c.name })} aria-label={`Renommer ${c.name}`}
                        className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 cursor-pointer">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => remove(c)}
                        disabled={used || busyId === c.id}
                        aria-label={`Supprimer ${c.name}`}
                        title={used ? `Utilisée par ${c.photo_count} photo(s) : déplacez ou supprimez-les d'abord` : 'Supprimer'}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      {filtered.length > PER_PAGE && (
          <div className="flex flex-col items-center gap-2 py-4">
            <Pagination page={currentPage} pages={pageCount} onChange={setPage} />
            <p className="text-[11px] text-slate-500 tabular-nums">
              {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, filtered.length)} sur {filtered.length} catégories
            </p>
          </div>
        )}

        </section>

      <aside className="bg-white rounded-2xl border border-slate-200/80 p-5 lg:sticky lg:top-6">
        <h2 className="text-sm font-bold text-slate-900">Nouvelle catégorie</h2>
        <p className="text-xs text-slate-500 mt-1 mb-4">
          Une catégorie ne peut être supprimée que si aucune photo ne l&apos;utilise.
        </p>
        <form onSubmit={create} className="space-y-3">
          <label className="sr-only" htmlFor="cat-name">Nom</label>
          <input id="cat-name" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Ex : Terrains"
            className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none" />
          <button type="submit" disabled={creating || !newName.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
            {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Créer la catégorie
          </button>
        </form>
      </aside>
    </div>
  );
}
