"use client";

import React, { useState, useEffect } from 'react';
import { categoryService, Category } from '@/services/category';
import { productService } from '@/services/product';
import { toast } from 'react-toastify';
import {
  Plus, Edit, Trash2, Layers, Loader2, X, Search,
  LayoutList, LayoutGrid
} from 'lucide-react';

export default function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [productCounts, setProductCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Vue carte/tableau — carte par défaut sur mobile
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');


  // Formulaire visible (toujours sur desktop, toggle sur mobile)
  const [formVisible, setFormVisible] = useState(false);

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [cats, prods] = await Promise.all([
        categoryService.getCategories(),
        productService.getProductsAdmin()
      ]);
      setCategories(cats);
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
      loadData();
    } catch (error: any) {
      toast.error(error.message || "Erreur de validation");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number, catName: string) => {
    const count = productCounts[id] || 0;
    let msg = `Supprimer la catégorie "${catName}" ?`;
    if (count > 0) msg = `Cette catégorie contient ${count} produit(s). ${msg}`;
    if (confirm(msg)) {
      try {
        await categoryService.deleteCategory(id);
        toast.success("Catégorie supprimée");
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

  // Formulaire (partagé desktop sidebar + mobile modal)
  const FormPanel = () => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 h-fit">
      <h3 className="font-bold text-slate-800 text-base mb-6 flex items-center gap-2">
        <Layers className="w-4 h-4 text-indigo-500" />
        {editingCategory ? "Modifier la catégorie" : "Nouvelle catégorie"}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-5">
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
        <div className="flex gap-2 pt-2">
          {(editingCategory || formVisible) && (
            <button type="button" onClick={handleCancelEdit}
              className="flex-1 py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs transition cursor-pointer">
              Annuler
            </button>
          )}
          <button type="submit" disabled={isSubmitting}
            className="flex-1 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer">
            {isSubmitting ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Traitement...</> : (editingCategory ? "Modifier" : "Ajouter")}
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">

      {/* ── Formulaire desktop (colonne de gauche) ── */}
      <div className="hidden lg:block">
        <FormPanel />
      </div>

      {/* ── Colonne principale ── */}
      <div className="lg:col-span-2 space-y-4">

        {/* Barre d'actions mobile : Ajouter + Toggle vue */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Rechercher une catégorie..." value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl text-xs outline-none transition-all placeholder-slate-400 text-slate-800 font-medium" />
          </div>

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

          {/* Bouton Ajouter visible uniquement sur mobile */}
          <button onClick={() => { setEditingCategory(null); setName(''); setDescription(''); setFormVisible(true); }}
            className="lg:hidden bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-3.5 rounded-xl text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer shrink-0">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Ajouter</span>
          </button>
        </div>

        {/* ── Formulaire mobile (modale) ── */}
        {formVisible && (
          <div className="lg:hidden fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
            <div className="absolute inset-0 bg-slate-900/40" onClick={handleCancelEdit} />
            <div className="relative w-full max-w-md bg-white rounded-2xl z-10 animate-fade-up overflow-hidden">
              <div className="px-6 pt-5 pb-1 flex items-center justify-between border-b border-slate-100 mb-4">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-500" />
                  {editingCategory ? "Modifier la catégorie" : "Nouvelle catégorie"}
                </h3>
                <button onClick={handleCancelEdit} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-6 pb-6">
                <FormPanel />
              </div>
            </div>
          </div>
        )}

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
                    <th className="px-6 py-4">Description</th>
                    <th className="px-6 py-4 text-center">Produits</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {filteredCategories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-4 font-bold text-slate-900 text-sm">{cat.name}</td>
                      <td className="px-6 py-4">
                        <span className="line-clamp-2 max-w-sm text-slate-500">{cat.description || "—"}</span>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredCategories.map((cat) => (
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
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeUp 0.25s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>
    </div>
  );
}
