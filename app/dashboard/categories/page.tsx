"use client";

import React, { useState, useEffect } from 'react';
import Pagination from '@/components/ui/Pagination';
import { categoryService, Category, Subcategory } from '@/services/category';
import { productService } from '@/services/product';
import { toast } from 'react-toastify';
import { clientCache } from '@/services/cache';
import {
  Plus, Edit, Trash2, Layers, Loader2, X, Search,
  LayoutList, LayoutGrid, Check, ListTree
} from 'lucide-react';

/** Panneau latéral : sous-catégories d'une catégorie (lister, ajouter, renommer, supprimer). */
function SubcategoriesDrawer({ category, onClose, onChanged }: {
  category: Category;
  onClose: () => void;
  onChanged: () => Promise<void>;
}) {
  const subs = category.subcategories ?? [];
  const [newName, setNewName] = useState('');
  const [editing, setEditing] = useState<{ id: number; name: string } | null>(null);
  const [busy, setBusy] = useState<number | 'new' | null>(null);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setBusy('new');
    try {
      await categoryService.createSubcategory(category.id, newName.trim());
      toast.success(`Sous-catégorie « ${newName.trim()} » ajoutée`);
      setNewName('');
      await onChanged();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const rename = async () => {
    if (!editing?.name.trim()) return;
    setBusy(editing.id);
    try {
      await categoryService.updateSubcategory(editing.id, editing.name.trim());
      setEditing(null);
      await onChanged();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const remove = async (sub: Subcategory) => {
    if (!confirm(`Supprimer la sous-catégorie « ${sub.name} » ?`)) return;
    setBusy(sub.id);
    try {
      await categoryService.deleteSubcategory(sub.id);
      toast.success('Sous-catégorie supprimée');
      await onChanged();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      <div onClick={onClose} className="absolute inset-0 bg-slate-900/40" />
      <div className="relative w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col z-10 animate-slide-left">
        <div className="h-20 border-b border-slate-200/80 px-6 flex items-center justify-between shrink-0">
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <ListTree className="w-4 h-4 text-indigo-500" />
              Sous-catégories
            </h3>
            <p className="text-[11px] text-slate-500 truncate">{category.name} · facultatives pour un produit</p>
          </div>
          <button onClick={onClose} aria-label="Fermer" className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {subs.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-10">
              Aucune sous-catégorie. Les produits de « {category.name} » restent classés dans la catégorie seule.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 border border-slate-100 rounded-xl">
              {subs.map((sub) => {
                const isEditing = editing?.id === sub.id;
                return (
                  <li key={sub.id} className="flex items-center gap-2 px-3 py-2.5">
                    {isEditing ? (
                      <input value={editing.name} autoFocus aria-label="Nouveau nom"
                        onChange={(e) => setEditing({ id: sub.id, name: e.target.value })}
                        onKeyDown={(e) => { if (e.key === 'Enter') rename(); if (e.key === 'Escape') setEditing(null); }}
                        className="flex-1 bg-slate-50 border border-indigo-300 rounded-lg px-3 py-1.5 text-xs outline-none" />
                    ) : (
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">{sub.name}</p>
                        <p className="text-[11px] text-slate-500">{sub.product_count} produit{sub.product_count > 1 ? 's' : ''}</p>
                      </div>
                    )}
                    {isEditing ? (
                      <>
                        <button onClick={rename} disabled={busy === sub.id} aria-label="Enregistrer"
                          className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 cursor-pointer">
                          {busy === sub.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                        </button>
                        <button onClick={() => setEditing(null)} aria-label="Annuler" className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => setEditing({ id: sub.id, name: sub.name })} aria-label={`Renommer ${sub.name}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 cursor-pointer">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => remove(sub)} disabled={sub.product_count > 0 || busy === sub.id}
                          aria-label={`Supprimer ${sub.name}`}
                          title={sub.product_count > 0 ? `Utilisée par ${sub.product_count} produit(s) : changez-les de sous-catégorie d'abord` : 'Supprimer'}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <form onSubmit={add} className="border-t border-slate-200/80 p-6 flex gap-2 shrink-0">
          <label htmlFor="new-sub" className="sr-only">Nouvelle sous-catégorie</label>
          <input id="new-sub" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Ex : Robinetterie"
            className="flex-1 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 px-4 text-xs text-slate-800 outline-none" />
          <button type="submit" disabled={busy === 'new' || !newName.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
            {busy === 'new' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Ajouter
          </button>
        </form>
      </div>
    </div>
  );
}

export default function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [productCounts, setProductCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  // Vue carte/tableau — carte par défaut sur mobile
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');


  // Formulaire visible (toujours sur desktop, toggle sur mobile)
  const [formVisible, setFormVisible] = useState(false);

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subsForId, setSubsForId] = useState<number | null>(null);

  const loadData = async () => {
    const cachedCategories = clientCache.get<Category[]>('categories');
    const cachedProducts = clientCache.get<any[]>('admin-products');
    
    if (cachedCategories && cachedProducts) {
      setCategories(cachedCategories);
      const counts: Record<number, number> = {};
      cachedCategories.forEach(c => { counts[c.id] = 0; });
      cachedProducts.forEach(p => {
        if (p.category_id !== null) counts[p.category_id] = (counts[p.category_id] || 0) + 1;
      });
      setProductCounts(counts);
      setLoading(false);
    } else {
      setLoading(true);
    }

    try {
      const [cats, prods] = await Promise.all([
        categoryService.getCategories(),
        productService.getProductsAdmin()
      ]);
      setCategories(cats);
      clientCache.set('categories', cats);
      clientCache.set('admin-products', prods);
      
      const counts: Record<number, number> = {};
      cats.forEach(c => { counts[c.id] = 0; });
      prods.forEach(p => {
        if (p.category_id !== null) counts[p.category_id] = (counts[p.category_id] || 0) + 1;
      });
      setProductCounts(counts);
    } catch (e) {
      toast.error("Erreur lors de la récupération des catégories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleStartEdit = (cat: Category) => {
    setEditingCategory(cat);
    setName(cat.name);
    setDescription(cat.description || '');
    setFormVisible(true);
  };

  const handleCancelEdit = () => {
    setEditingCategory(null);
    setName('');
    setDescription('');
    setFormVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { toast.error("Le nom de la catégorie est requis"); return; }
    setIsSubmitting(true);
    try {
      const payload = { name: name.trim(), description: description.trim() || null };
      if (editingCategory) {
        await categoryService.updateCategory(editingCategory.id, payload);
        toast.success("Catégorie modifiée !");
      } else {
        await categoryService.createCategory(payload);
        toast.success("Catégorie ajoutée !");
      }
      setName(''); setDescription(''); setEditingCategory(null);
      setFormVisible(false);
      clientCache.invalidate('products-');
      clientCache.invalidate('admin-products');
      clientCache.invalidate('categories');
      clientCache.invalidate('dashboard-stats');
      loadData();
    } catch (error: any) {
      toast.error(error.message || "Erreur de validation");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number, catName: string) => {
    const count = productCounts[id] || 0;
    if (count > 0) {
      toast.error(`« ${catName} » contient ${count} produit(s) : déplacez-les ou supprimez-les d'abord.`);
      return;
    }
    if (confirm(`Supprimer la catégorie "${catName}" et ses sous-catégories ?`)) {
      try {
        await categoryService.deleteCategory(id);
        toast.success("Catégorie supprimée");
        clientCache.invalidate('products-');
        clientCache.invalidate('admin-products');
        clientCache.invalidate('categories');
        clientCache.invalidate('dashboard-stats');
        loadData();
      } catch (error: any) {
        toast.error(error.message || "Erreur lors de la suppression");
      }
    }
  };

  const filteredCategories = categories.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const PER_PAGE = 10;
  const pageCount = Math.max(1, Math.ceil(filteredCategories.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const pagedCategories = filteredCategories.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <div className="space-y-6">

      {/* ── Barre d'actions ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Rechercher une catégorie..." value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl text-xs outline-none transition-all placeholder-slate-400 text-slate-800 font-medium" />
        </div>
        <div className="flex items-center gap-2">
          {/* Toggle vue */}
          <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-0.5 shrink-0">
            <button onClick={() => setViewMode('table')} title="Vue tableau"
              className={`p-2 rounded-lg transition ${viewMode === 'table' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}>
              <LayoutList className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('card')} title="Vue carte"
              className={`p-2 rounded-lg transition ${viewMode === 'card' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}>
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
          <button onClick={() => { setEditingCategory(null); setName(''); setDescription(''); setFormVisible(true); }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer shrink-0">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Ajouter une catégorie</span>
            <span className="sm:hidden">Ajouter</span>
          </button>
        </div>
      </div>

      {/* ── Contenu (tableau ou cartes) ── */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
          <p className="text-xs font-semibold text-slate-400">Chargement des catégories...</p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
          <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-800 text-sm">Aucune catégorie</h4>
          <p className="text-xs text-slate-500 mt-1">
            {searchQuery ? "Aucune catégorie ne correspond." : "Ajoutez votre première catégorie."}
          </p>
        </div>
      ) : viewMode === 'table' ? (
        /* VUE TABLEAU */
        <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Nom de catégorie</th>
                  <th className="px-6 py-4">Sous-catégories</th>
                  <th className="px-6 py-4 text-center">Produits</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {pagedCategories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-slate-50/50 transition">
                    <td className="px-6 py-4 font-bold text-slate-900 text-sm">{cat.name}</td>
                    <td className="px-6 py-4">
                      <button onClick={() => setSubsForId(cat.id)}
                        className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer">
                        <ListTree className="w-3.5 h-3.5" />
                        {(cat.subcategories?.length ?? 0) > 0 ? `${cat.subcategories!.length} sous-catégorie${cat.subcategories!.length > 1 ? 's' : ''}` : 'Ajouter'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded">
                        {productCounts[cat.id] || 0}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button onClick={() => handleStartEdit(cat)}
                          className="p-1.5 hover:bg-indigo-50 rounded-lg text-slate-500 hover:text-indigo-600 transition cursor-pointer" title="Modifier">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(cat.id, cat.name)}
                          className="p-1.5 hover:bg-rose-50 rounded-lg text-slate-500 hover:text-rose-600 transition cursor-pointer" title="Supprimer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* VUE CARTE */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {pagedCategories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-start justify-between gap-3 hover:border-indigo-200 transition-all group">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 text-sm truncate">{cat.name}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{cat.description || "Aucune description"}</p>
                  <span className="inline-block mt-1.5 text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded">
                    {productCounts[cat.id] || 0} produit{(productCounts[cat.id] || 0) > 1 ? 's' : ''}
                  </span>
                  {(cat.subcategories?.length ?? 0) > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {cat.subcategories!.slice(0, 4).map((sub) => (
                        <span key={sub.id} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{sub.name}</span>
                      ))}
                      {cat.subcategories!.length > 4 && (
                        <span className="text-[10px] text-slate-500 px-1 py-0.5">+{cat.subcategories!.length - 4}</span>
                      )}
                    </div>
                  )}
                  <button onClick={() => setSubsForId(cat.id)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer">
                    <ListTree className="w-3 h-3" /> Gérer les sous-catégories
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1 shrink-0">
                <button onClick={() => handleStartEdit(cat)}
                  className="p-1.5 hover:bg-indigo-50 rounded-lg text-slate-400 hover:text-indigo-600 transition cursor-pointer" title="Modifier">
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => handleDelete(cat.id, cat.name)}
                  className="p-1.5 hover:bg-rose-50 rounded-lg text-slate-400 hover:text-rose-600 transition cursor-pointer" title="Supprimer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredCategories.length > PER_PAGE && (
        <div className="flex flex-col items-center gap-2">
          <Pagination page={currentPage} pages={pageCount} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
          <p className="text-[11px] text-slate-500 tabular-nums">
            {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, filteredCategories.length)} sur {filteredCategories.length} catégories
          </p>
        </div>
      )}

      {subsForId !== null && categories.find((c) => c.id === subsForId) && (
        <SubcategoriesDrawer
          category={categories.find((c) => c.id === subsForId)!}
          onClose={() => setSubsForId(null)}
          onChanged={async () => {
            clientCache.invalidate('categories');
            clientCache.invalidate('admin-products');
            await loadData();
          }}
        />
      )}

      {/* ── Modale Drawer (Modal Sheet) ── */}
      {formVisible && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div onClick={handleCancelEdit} className="absolute inset-0 bg-slate-900/40 transition-opacity duration-300" />
          <div className="relative w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col z-10 animate-slide-left">
            <div className="h-20 border-b border-slate-200/80 px-6 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-500" />
                {editingCategory ? "Modifier la catégorie" : "Nouvelle catégorie"}
              </h3>
              <button onClick={handleCancelEdit} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Nom *</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Outillage, Plomberie..." required
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description des articles..." rows={4}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold resize-none" />
              </div>
            </form>

            <div className="h-20 border-t border-slate-200/80 px-6 flex items-center justify-end gap-3 shrink-0">
              <button type="button" onClick={handleCancelEdit}
                className="py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs transition">
                Annuler
              </button>
              <button type="submit" onClick={handleSubmit} disabled={isSubmitting}
                className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-50">
                {isSubmitting ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Traitement...</> : (editingCategory ? "Modifier" : "Ajouter")}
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
