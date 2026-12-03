"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import {
  Briefcase, CheckCircle, Edit, Eye, Image as ImageIcon, Loader2, MapPin,
  Plus, Search, Trash2, User, X, XCircle,
} from 'lucide-react';
import { projectService, Project } from '@/services/project';
import { clientCache } from '@/services/cache';
import { MultiImageUploader } from '@/components/dashboard/ImageUploader';
import Pagination from '@/components/ui/Pagination';

const EMPTY_FORM = {
  name: '',
  client_name: '',
  location: '',
  description: '',
  is_published: true,
  images: [] as string[],
};

const inputClass =
  'w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold';
const labelClass = 'text-[10px] font-bold text-slate-400 uppercase tracking-wide';

export default function ProjectsManagement() {
  const [page, setPage] = useState(1);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = async () => {
    const cached = clientCache.get<Project[]>('admin-projects');
    if (cached) {
      setProjects(cached);
      setLoading(false);
    }
    try {
      const list = await projectService.getProjectsAdmin();
      setProjects(list);
      clientCache.set('admin-projects', list);
    } catch {
      toast.error('Impossible de récupérer les projets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({
      name: p.name,
      client_name: p.client_name || '',
      location: p.location || '',
      description: p.description || '',
      is_published: p.is_published,
      images: p.images.map((i) => i.image_url),
    });
    setModalOpen(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const invalidate = () => {
    clientCache.invalidate('admin-projects');
    clientCache.invalidate('dashboard-stats');
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!form.name.trim()) { toast.error('Le nom du projet est requis'); return; }
    if (!form.images.length) { toast.error('Ajoutez au moins une photo du projet'); return; }
    setIsSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        client_name: form.client_name.trim() || null,
        location: form.location.trim() || null,
        description: form.description.trim() || null,
        is_published: form.is_published,
        images: form.images.map((image_url) => ({ image_url, caption: null })),
      };
      if (editing) {
        await projectService.updateProject(editing.id, payload);
        toast.success('Projet modifié !');
      } else {
        await projectService.createProject(payload);
        toast.success('Projet créé !');
      }
      setModalOpen(false);
      invalidate();
      loadData();
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de l'enregistrement");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (p: Project) => {
    if (!confirm(`Supprimer le projet "${p.name}" et ses ${p.images.length} photo(s) ?`)) return;
    try {
      await projectService.deleteProject(p.id);
      toast.success('Projet supprimé !');
      invalidate();
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Erreur de suppression');
    }
  };

  const q = searchQuery.toLowerCase();
  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(q) ||
    p.client_name?.toLowerCase().includes(q) ||
    p.location?.toLowerCase().includes(q)
  );
  const PER_PAGE = 10;
  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <div className="space-y-6">
      {/* Barre d'actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Rechercher un projet, un client..." value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl text-xs outline-none transition-all placeholder-slate-400 text-slate-800 font-medium" />
        </div>
        <button onClick={openAdd}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer">
          <Plus className="w-4 h-4" /> Nouveau projet
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
          <p className="text-xs font-semibold text-slate-400">Chargement des projets...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
          <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-800 text-sm">Aucun projet</h4>
          <p className="text-xs text-slate-500 mt-1">
            {searchQuery ? 'Aucun projet ne correspond à votre recherche.' : 'Ajoutez votre premier projet réalisé : il apparaîtra sur l’accueil et la page Projets.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {paged.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col hover:border-indigo-200 transition">
              <div className="relative aspect-[4/3] bg-slate-100">
                {p.images[0]
                  ? <img src={p.images[0].image_url} alt={p.name} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-10 h-10 text-slate-300" /></div>}
                <span className="absolute bottom-2 right-2 text-[10px] font-bold bg-black/60 text-white px-2 py-0.5 rounded">
                  {p.images.length} photo{p.images.length > 1 ? 's' : ''}
                </span>
                <span className="absolute top-2 left-2">
                  {p.is_published
                    ? <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold"><CheckCircle className="w-3 h-3" />Publié</span>
                    : <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-semibold"><XCircle className="w-3 h-3" />Masqué</span>}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col gap-2">
                <p className="font-bold text-slate-900 text-sm line-clamp-1">{p.name}</p>
                <div className="space-y-1 text-[11px] text-slate-500">
                  {p.client_name && <p className="flex items-center gap-1.5"><User className="w-3 h-3" />{p.client_name}</p>}
                  {p.location && <p className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{p.location}</p>}
                </div>
                {p.description && <p className="text-[11px] text-slate-400 line-clamp-2">{p.description}</p>}
                <div className="flex items-center gap-1 pt-3 mt-auto border-t border-slate-100">
                  <button onClick={() => openEdit(p)}
                    className="flex-1 py-1.5 text-[11px] font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition flex items-center justify-center gap-1 cursor-pointer">
                    <Edit className="w-3 h-3" /> Modifier
                  </button>
                  {p.is_published && (
                    <Link href={`/projet/${p.id}`} target="_blank" title="Voir sur le site"
                      className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition">
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                  )}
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

      {filtered.length > PER_PAGE && (
        <div className="flex flex-col items-center gap-2 py-4">
          <Pagination page={currentPage} pages={pageCount} onChange={setPage} />
          <p className="text-[11px] text-slate-500 tabular-nums">
            {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, filtered.length)} sur {filtered.length} projets
          </p>
        </div>
      )}

      {/* Drawer */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div onClick={() => setModalOpen(false)} className="absolute inset-0 bg-slate-900/40" />
          <div className="relative w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col z-10 animate-slide-left">
            <div className="h-20 border-b border-slate-200/80 px-6 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-slate-900 text-base line-clamp-1">
                {editing ? `Modifier "${editing.name}"` : 'Nouveau projet'}
              </h3>
              <button onClick={() => setModalOpen(false)} aria-label="Fermer"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="space-y-1.5">
                <label className={labelClass}>Nom du projet *</label>
                <input name="name" value={form.name} onChange={handleChange} required
                  placeholder="Immeuble R+4 Bonapriso" className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className={labelClass}>Client</label>
                  <input name="client_name" value={form.client_name} onChange={handleChange}
                    placeholder="Nom du client" className={inputClass} />
                </div>
                <div className="space-y-1.5">
                  <label className={labelClass}>Localisation</label>
                  <input name="location" value={form.location} onChange={handleChange}
                    placeholder="Douala, Akwa" className={inputClass} />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Description du projet</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={5}
                  placeholder="Nature des travaux, durée, défis relevés..." className={`${inputClass} resize-none`} />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Catalogue d&apos;images *</label>
                <MultiImageUploader
                  value={form.images}
                  onChange={(images) => setForm((prev) => ({ ...prev, images }))}
                  folder="projects"
                />
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/40">
                <input type="checkbox" id="is_published" name="is_published" checked={form.is_published} onChange={handleChange}
                  className="w-4 h-4 text-indigo-600 border-slate-300 rounded cursor-pointer" />
                <div>
                  <label htmlFor="is_published" className="text-xs font-bold text-slate-800 cursor-pointer">Publier sur le site</label>
                  <p className="text-[10px] text-slate-400 mt-0.5">Visible sur l’accueil, la page Projets et la galerie.</p>
                </div>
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
