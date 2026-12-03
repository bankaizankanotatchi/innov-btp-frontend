"use client";

import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Check, Edit, Images, Loader2, Plus, Tag, Trash2, X } from 'lucide-react';
import { galleryService, GalleryCategory, GalleryPhoto } from '@/services/gallery';
import { SingleImageUploader } from '@/components/dashboard/ImageUploader';

const EMPTY_FORM = { image_url: '', title: '', description: '', category_id: '' as string | number };

const inputClass =
  'w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold';
const labelClass = 'text-[10px] font-bold text-slate-400 uppercase tracking-wide';

export default function GalleryManagement() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState<number | 'all'>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryPhoto | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [catPanelOpen, setCatPanelOpen] = useState(false);
  const [newCat, setNewCat] = useState('');
  const [editingCat, setEditingCat] = useState<{ id: number; name: string } | null>(null);

  const loadData = async () => {
    try {
      const [p, c] = await Promise.all([galleryService.getPhotos(), galleryService.getCategories()]);
      setPhotos(p);
      setCategories(c);
    } catch {
      toast.error('Impossible de charger la galerie');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category_id: activeCat === 'all' ? categories[0]?.id ?? '' : activeCat });
    setModalOpen(true);
  };

  const openEdit = (p: GalleryPhoto) => {
    setEditing(p);
    setForm({ image_url: p.image_url, title: p.title, description: p.description || '', category_id: p.category_id ?? '' });
    setModalOpen(true);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!form.image_url) { toast.error('Ajoutez une photo'); return; }
    if (!form.title.trim()) { toast.error("L'intitulé est requis"); return; }
    setIsSubmitting(true);
    try {
      const payload = {
        image_url: form.image_url,
        title: form.title.trim(),
        description: form.description.trim() || null,
        category_id: form.category_id ? Number(form.category_id) : editing ? 0 : null,
      };
      if (editing) {
        await galleryService.updatePhoto(editing.id, payload);
        toast.success('Photo modifiée !');
      } else {
        await galleryService.createPhoto(payload);
        toast.success('Photo ajoutée à la galerie !');
      }
      setModalOpen(false);
      loadData();
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de l'enregistrement");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (p: GalleryPhoto) => {
    if (!confirm(`Supprimer la photo "${p.title}" ?`)) return;
    try {
      await galleryService.deletePhoto(p.id);
      toast.success('Photo supprimée');
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Erreur de suppression');
    }
  };

  // ── Catégories ──
  const addCategory = async () => {
    if (!newCat.trim()) return;
    try {
      await galleryService.createCategory(newCat.trim());
      setNewCat('');
      loadData();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const saveCategory = async () => {
    if (!editingCat?.name.trim()) return;
    try {
      await galleryService.updateCategory(editingCat.id, editingCat.name.trim());
      setEditingCat(null);
      loadData();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const deleteCategory = async (c: GalleryCategory) => {
    if (!confirm(`Supprimer la catégorie "${c.name}" ? (Impossible si des photos l'utilisent encore.)`)) return;
    try {
      await galleryService.deleteCategory(c.id);
      if (activeCat === c.id) setActiveCat('all');
      loadData();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const filtered = activeCat === 'all' ? photos : photos.filter((p) => p.category_id === activeCat);

  return (
    <div className="space-y-6">
      {/* Barre d'actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80">
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setActiveCat('all')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer ${activeCat === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            Toutes ({photos.length})
          </button>
          {categories.map((c) => (
            <button key={c.id} onClick={() => setActiveCat(c.id)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer ${activeCat === c.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {c.name} ({photos.filter((p) => p.category_id === c.id).length})
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => setCatPanelOpen(true)}
            className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer">
            <Tag className="w-4 h-4" /> Catégories
          </button>
          <button onClick={openAdd}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer">
            <Plus className="w-4 h-4" /> Ajouter une photo
          </button>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 px-1">
        Les photos des projets apparaissent aussi automatiquement dans la galerie publique, avec le nom du projet.
      </p>

      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
          <p className="text-xs font-semibold text-slate-400">Chargement de la galerie...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
          <Images className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-800 text-sm">Aucune photo</h4>
          <p className="text-xs text-slate-500 mt-1">Ajoutez des photos de vos locaux, équipes ou chantiers.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col hover:border-indigo-200 transition">
              <div className="aspect-square bg-slate-100">
                <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-3 flex-1 flex flex-col gap-1">
                <p className="font-bold text-slate-900 text-xs line-clamp-1">{p.title}</p>
                <span className="self-start text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-semibold uppercase">
                  {p.category?.name || 'Sans catégorie'}
                </span>
                {p.description && <p className="text-[10px] text-slate-400 line-clamp-2">{p.description}</p>}
                <div className="flex items-center gap-1 pt-2 mt-auto border-t border-slate-100">
                  <button onClick={() => openEdit(p)}
                    className="flex-1 py-1.5 text-[10px] font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition flex items-center justify-center gap-1 cursor-pointer">
                    <Edit className="w-3 h-3" /> Modifier
                  </button>
                  <button onClick={() => handleDelete(p)} title="Supprimer"
                    className="p-1.5 hover:bg-rose-50 rounded-lg text-slate-400 hover:text-rose-600 transition cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drawer photo */}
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
                <label className={labelClass}>Intitulé *</label>
                <input value={form.title} onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Nos bureaux de Douala" required className={inputClass} />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Catégorie</label>
                <select value={form.category_id} onChange={(e) => setForm((prev) => ({ ...prev, category_id: e.target.value }))}
                  className={inputClass}>
                  <option value="">Sans catégorie</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {categories.length === 0 && (
                  <p className="text-[10px] text-slate-400">Créez des catégories via le bouton « Catégories ».</p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Description</label>
                <textarea value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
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

      {/* Panneau catégories */}
      {catPanelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4" onClick={() => setCatPanelOpen(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-sm">Catégories de la galerie</h3>
              <button onClick={() => setCatPanelOpen(false)} aria-label="Fermer" className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex gap-2">
                <input value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="Ex : Locaux, Équipe, Chantiers"
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCategory(); } }}
                  className={inputClass} />
                <button onClick={addCategory} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4 cursor-pointer" aria-label="Ajouter">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {categories.length === 0 && <li className="text-xs text-slate-400 py-3">Aucune catégorie.</li>}
                {categories.map((c) => (
                  <li key={c.id} className="flex items-center gap-2 py-2">
                    {editingCat?.id === c.id ? (
                      <>
                        <input value={editingCat.name} autoFocus
                          onChange={(e) => setEditingCat({ id: c.id, name: e.target.value })}
                          onKeyDown={(e) => { if (e.key === 'Enter') saveCategory(); if (e.key === 'Escape') setEditingCat(null); }}
                          className="flex-1 bg-slate-50 border border-indigo-300 rounded-lg px-3 py-1.5 text-xs outline-none" />
                        <button onClick={saveCategory} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg cursor-pointer" aria-label="Valider">
                          <Check className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="flex-1 text-xs font-semibold text-slate-700">{c.name}</span>
                        <button onClick={() => setEditingCat({ id: c.id, name: c.name })} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg cursor-pointer" aria-label="Renommer">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => deleteCategory(c)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer" aria-label="Supprimer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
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
