"use client";

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { Edit, Loader2, Plus, Tag, Trash2, X } from 'lucide-react';
import { galleryService, GalleryCategory, GalleryPhoto, PaginatedPhotos, PHOTOS_PER_PAGE } from '@/services/gallery';
import { SingleImageUploader } from '@/components/dashboard/ImageUploader';
import GalleryWatermark from '@/components/ui/GalleryWatermark';
import Pagination from '@/components/ui/Pagination';

const EMPTY_FORM = { image_url: '', title: '', description: '', category_id: '' as string | number };

const inputClass =
  'w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold';
const labelClass = 'text-[10px] font-bold text-slate-500 uppercase tracking-wide';

export default function GalleryManagement() {
  const [data, setData] = useState<PaginatedPhotos | null>(null);
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [categoryId, setCategoryId] = useState<number | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryPhoto | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadPhotos = useCallback(async (p: number, cat: number | null) => {
    setLoading(true);
    try {
      const res = await galleryService.getPhotos({ page: p, size: PHOTOS_PER_PAGE, category_id: cat });
      // Page devenue vide après une suppression : on recule d'une page
      if (res.items.length === 0 && p > 1) {
        setPage(p - 1);
        return;
      }
      setData(res);
    } catch {
      toast.error('Impossible de charger la galerie');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(() => {
    galleryService.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => { loadCategories(); }, [loadCategories]);
  useEffect(() => { loadPhotos(page, categoryId); }, [loadPhotos, page, categoryId]);

  const refresh = () => { loadPhotos(page, categoryId); loadCategories(); };

  const openAdd = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category_id: categoryId ?? '' });
    setModalOpen(true);
  };

  const openEdit = (p: GalleryPhoto) => {
    setEditing(p);
    setForm({ image_url: p.image_url, title: p.title ?? '', description: p.description || '', category_id: p.category_id ?? '' });
    setModalOpen(true);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!form.image_url) { toast.error('Ajoutez une photo'); return; }
    setIsSubmitting(true);
    try {
      const payload = {
        image_url: form.image_url,
        title: form.title.trim() || null,
        description: form.description.trim() || null,
        category_id: form.category_id ? Number(form.category_id) : editing ? 0 : null,
      };
      if (editing) {
        await galleryService.updatePhoto(editing.id, payload);
        toast.success('Photo modifiée');
      } else {
        await galleryService.createPhoto(payload);
        toast.success('Photo ajoutée à la galerie');
      }
      setModalOpen(false);
      refresh();
    } catch (error) {
      toast.error((error as Error).message || "Erreur lors de l'enregistrement");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (p: GalleryPhoto) => {
    if (!confirm(`Supprimer ${p.title ? `la photo « ${p.title} »` : 'cette photo'} ?`)) return;
    try {
      await galleryService.deletePhoto(p.id);
      toast.success('Photo supprimée');
      refresh();
    } catch (error) {
      toast.error((error as Error).message || 'Erreur de suppression');
    }
  };

  const activeCategory = categories.find((c) => c.id === categoryId);
  const photos = data?.items ?? [];

  return (
    <div className="space-y-6">
      {/* Barre d'actions */}
      <div className="flex flex-col md:flex-row md:items-center gap-3 bg-white p-4 rounded-2xl border border-slate-200/80">
        <label className="sr-only" htmlFor="cat-filter">Filtrer par catégorie</label>
        <select
          id="cat-filter"
          value={categoryId ?? ''}
          onChange={(e) => { setCategoryId(e.target.value ? Number(e.target.value) : null); setPage(1); }}
          className="bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2.5 pl-3 pr-8 text-xs font-semibold text-slate-700 outline-none md:w-64"
        >
          <option value="">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name} ({c.photo_count})</option>
          ))}
        </select>
        {data && (
          <span className="text-[11px] text-slate-500 font-semibold tabular-nums">
            {data.total} photo{data.total > 1 ? 's' : ''}{activeCategory ? ` dans « ${activeCategory.name} »` : ''}
          </span>
        )}
        <div className="flex items-center gap-2 md:ml-auto">
          <Link href="/dashboard/gallery-categories"
            className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 transition">
            <Tag className="w-4 h-4" /> Catégories
          </Link>
          <button onClick={openAdd}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer">
            <Plus className="w-4 h-4" /> Ajouter une photo
          </button>
        </div>
      </div>

      {loading && !data ? (
        <GalleryWatermark variant="loading" />
      ) : photos.length === 0 ? (
        <GalleryWatermark
          variant="empty"
          title={activeCategory ? `Aucune photo dans « ${activeCategory.name} »` : 'La galerie est vide'}
          description={activeCategory
            ? 'Ajoutez une photo dans cette catégorie ou choisissez-en une autre.'
            : 'Ajoutez vos premières photos : biens, terrains, chantiers ou locaux. Elles apparaîtront sur la page Galerie du site.'}
          action={
            <button onClick={openAdd}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-5 rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer">
              <Plus className="w-4 h-4" /> Ajouter une photo
            </button>
          }
        />
      ) : loading ? (
        <GalleryWatermark variant="loading" tiles={Math.max(photos.length, 4)} title="Filtrage en cours…" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {photos.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col hover:border-indigo-200 transition">
              <div className="aspect-square bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image_url} alt={p.title ?? ''} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-3 flex-1 flex flex-col gap-1">
                <p className={`text-xs line-clamp-1 ${p.title ? 'font-bold text-slate-900' : 'italic text-slate-500'}`}>
                  {p.title || 'Sans intitulé'}
                </p>
                <span className="self-start text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-semibold uppercase">
                  {p.category?.name || 'Sans catégorie'}
                </span>
                {p.description && <p className="text-[10px] text-slate-500 line-clamp-2">{p.description}</p>}
                <div className="flex items-center gap-1 pt-2 mt-auto border-t border-slate-100">
                  <button onClick={() => openEdit(p)}
                    className="flex-1 py-1.5 text-[10px] font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition flex items-center justify-center gap-1 cursor-pointer">
                    <Edit className="w-3 h-3" /> Modifier
                  </button>
                  <button onClick={() => handleDelete(p)} title="Supprimer" aria-label="Supprimer la photo"
                    className="p-1.5 hover:bg-rose-50 rounded-lg text-slate-400 hover:text-rose-600 transition cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}

      {/* Tiroir photo */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div onClick={() => setModalOpen(false)} className="absolute inset-0 bg-slate-900/40" />
          <div className="relative w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col z-10 animate-slide-left">
            <div className="h-20 border-b border-slate-200/80 px-6 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-slate-900 text-base">{editing ? 'Modifier la photo' : 'Ajouter une photo'}</h3>
              <button onClick={() => setModalOpen(false)} aria-label="Fermer"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="space-y-1.5">
                <label className={labelClass}>Photo *</label>
                <SingleImageUploader value={form.image_url} folder="gallery"
                  onChange={(image_url) => setForm((prev) => ({ ...prev, image_url }))} />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass} htmlFor="photo-title">Intitulé (facultatif)</label>
                <input id="photo-title" value={form.title} onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Ex : Villa R+1 à Japoma" className={inputClass} />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass} htmlFor="photo-cat">Catégorie</label>
                <select id="photo-cat" value={form.category_id} onChange={(e) => setForm((prev) => ({ ...prev, category_id: e.target.value }))}
                  className={inputClass}>
                  <option value="">Sans catégorie</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {categories.length === 0 && (
                  <p className="text-[10px] text-slate-500">
                    Aucune catégorie : <Link href="/dashboard/gallery-categories" className="text-indigo-600 font-semibold">créez-en une</Link>.
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className={labelClass} htmlFor="photo-desc">Description</label>
                <textarea id="photo-desc" value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  rows={3} placeholder="Contexte de la photo (facultatif)" className={`${inputClass} resize-none`} />
              </div>
            </form>
            <div className="h-20 border-t border-slate-200/80 px-6 flex items-center justify-end gap-3 shrink-0">
              <button type="button" onClick={() => setModalOpen(false)}
                className="py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs transition">
                Annuler
              </button>
              <button type="submit" onClick={handleSubmit} disabled={isSubmitting}
                className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-50">
                {isSubmitting ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Enregistrement...</> : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideLeft { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .animate-slide-left { animation: slideLeft 0.3s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>
    </div>
  );
}
