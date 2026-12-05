"use client";

import React, { useState, useEffect } from 'react';
import Pagination from '@/components/ui/Pagination';
import Link from 'next/link';
import { productService, Product, shownPrice, priceSettingService, type PriceMode } from '@/services/product';
import { categoryService, Category } from '@/services/category';
import { toast } from 'react-toastify';
import { clientCache } from '@/services/cache';
import ProductArchCard, { ArchBadge } from '@/components/quincaillerie/ProductArchCard';
import {
  Plus, Edit, Trash2, Upload, Search, X, Loader2,
  Image as ImageIcon, CheckCircle, XCircle, Eye,
  LayoutList, LayoutGrid, ShoppingBag
} from 'lucide-react';

export default function ProductsManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  // Vue : 'table' ou 'card' — par défaut 'card' sur mobile
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');


  // Modal/drawer
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    name: '', description: '', price: 0, stock: 0,
    category_id: '' as string | number, subcategory_id: '' as string | number,
    reference: '', price_2: '' as string | number,
    image_url: '', is_active: true
  });
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'hidden'>('all');

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const [uploadingImage, setUploadingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [priceMode, setPriceMode] = useState<PriceMode | null>(null);
  const [savingPriceMode, setSavingPriceMode] = useState(false);

  const loadData = async () => {
    const cachedProducts = clientCache.get<Product[]>('admin-products');
    const cachedCategories = clientCache.get<Category[]>('categories');
    
    if (cachedProducts && cachedCategories) {
      setProducts(cachedProducts);
      setCategories(cachedCategories);
      setLoading(false);
    } else {
      setLoading(true);
    }

    try {
      const [prodList, catList] = await Promise.all([
        productService.getProductsAdmin(),
        categoryService.getCategories()
      ]);
      setProducts(prodList);
      setCategories(catList);
      clientCache.set('admin-products', prodList);
      clientCache.set('categories', catList);
    } catch (e) {
      toast.error("Impossible de récupérer la liste des produits ou catégories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    priceSettingService.get().then((r) => setPriceMode(r.price_mode)).catch(() => setPriceMode('1'));
  }, []);

  const changePriceMode = async (mode: PriceMode) => {
    if (mode === priceMode || savingPriceMode) return;
    setSavingPriceMode(true);
    try {
      await priceSettingService.set(mode);
      setPriceMode(mode);
      clientCache.invalidate('admin-products');
      await loadData();
      toast.success(`Le site affiche maintenant le Prix ${mode} de chaque produit`);
    } catch (error: any) {
      toast.error(error.message || 'Impossible de changer le prix affiché');
    } finally {
      setSavingPriceMode(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else if (name === 'category_id') {
      // Changer de catégorie retire la sous-catégorie (elle appartient à l'ancienne)
      setFormData(prev => ({ ...prev, category_id: value, subcategory_id: '' }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({ name: '', description: '', price: 0, stock: 0, category_id: categories[0]?.id || '', subcategory_id: '', reference: '', price_2: '', image_url: '', is_active: true });
    setImageFile(null);
    setPreviewUrl('');
    setModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name, description: product.description || '',
      price: product.price, stock: product.stock,
      category_id: product.category_id || '',
      subcategory_id: product.subcategory_id || '',
      reference: product.reference || '',
      price_2: product.price_2 ?? '',
      image_url: product.image_url || '', is_active: product.is_active
    });
    setImageFile(null);
    setPreviewUrl(product.image_url || '');
    setModalOpen(true);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!formData.name.trim()) { toast.error("Le nom est requis"); return; }
    setIsSubmitting(true);
    try {
      let finalImageUrl = formData.image_url || null;
      if (imageFile) {
        setUploadingImage(true);
        try {
          const response = await productService.uploadImage(imageFile);
          finalImageUrl = response.image_url;
        } catch (uploadError: any) {
          toast.error("Erreur lors du téléversement de l'image");
          setIsSubmitting(false);
          setUploadingImage(false);
          return;
        }
        setUploadingImage(false);
      }

      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim() || null,
        price: Number(formData.price),
        stock: Number(formData.stock),
        category_id: formData.category_id ? Number(formData.category_id) : null,
        subcategory_id: formData.subcategory_id ? Number(formData.subcategory_id) : null,
        reference: formData.reference.trim() || null,
        price_2: formData.price_2 === '' ? null : Number(formData.price_2),
        image_url: finalImageUrl,
        is_active: formData.is_active
      };
      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, payload);
        toast.success("Produit modifié !");
      } else {
        await productService.createProduct(payload);
        toast.success("Produit créé !");
      }
      setModalOpen(false);
      clientCache.invalidate('products-');
      clientCache.invalidate('admin-products');
      clientCache.invalidate('dashboard-stats');
      loadData();
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de l'enregistrement");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (confirm(`Supprimer le produit "${name}" ?`)) {
      try {
        await productService.deleteProduct(id);
        toast.success("Produit supprimé !");
        clientCache.invalidate('products-');
        clientCache.invalidate('admin-products');
        clientCache.invalidate('dashboard-stats');
        loadData();
      } catch (error: any) {
        toast.error(error.message || "Erreur de suppression");
      }
    }
  };

  const q = searchQuery.toLowerCase();
  const filteredProducts = products.filter(p =>
    (statusFilter === 'all' || (statusFilter === 'active' ? p.is_active : !p.is_active)) && (
      p.name.toLowerCase().includes(q) ||
      p.reference?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      p.category?.name.toLowerCase().includes(q) ||
      p.subcategory?.name.toLowerCase().includes(q)
    )
  );
  const hiddenCount = products.filter((p) => !p.is_active).length;
  const formSubcategories = categories.find((c) => String(c.id) === String(formData.category_id))?.subcategories ?? [];

  const PER_PAGE = 10;
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const pagedProducts = filteredProducts.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <div className="space-y-6">

      {/* ── Barre d'actions ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Nom, code, catégorie..." value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl text-xs outline-none transition-all placeholder-slate-400 text-slate-800 font-medium" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as typeof statusFilter); setPage(1); }}
            aria-label="Filtrer par statut"
            className="min-w-0 flex-1 sm:flex-none bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-700 outline-none cursor-pointer">
            <option value="all">Tous les produits ({products.length})</option>
            <option value="active">Visibles ({products.length - hiddenCount})</option>
            <option value="hidden">Masqués ({hiddenCount})</option>
          </select>
          {/* Toggle vue */}
          <div className="flex shrink-0 items-center bg-slate-100 rounded-xl p-1 gap-0.5">
            <button onClick={() => setViewMode('table')} title="Vue tableau"
              className={`p-2 rounded-lg transition ${viewMode === 'table' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}>
              <LayoutList className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('card')} title="Vue carte"
              className={`p-2 rounded-lg transition ${viewMode === 'card' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}>
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
          <button onClick={handleOpenAdd}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer">
            <Plus className="w-4 h-4" />
            Ajouter un produit
          </button>
        </div>
      </div>

      {/* ── Prix affiché sur le site ── */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-slate-800">Prix affiché sur le site</p>
          <p className="text-[11px] text-slate-500 mt-0.5">S&apos;applique à tous les produits. Si le prix choisi manque, l&apos;autre est utilisé ; sinon 0.</p>
        </div>
        <div role="radiogroup" aria-label="Prix affiché sur le site" className="grid grid-cols-2 gap-1 bg-slate-100 rounded-xl p-1 w-full lg:w-auto">
          {(['1', '2'] as PriceMode[]).map((mode) => {
            const active = priceMode === mode;
            return (
              <button key={mode} type="button" role="radio" aria-checked={active}
                disabled={priceMode === null || savingPriceMode}
                onClick={() => changePriceMode(mode)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-[background-color,color,transform] active:scale-[0.97] cursor-pointer disabled:cursor-wait ${active ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}>
                {savingPriceMode && !active ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                Afficher le Prix {mode}
                <span className="hidden sm:inline font-normal text-[10px] text-slate-400">(sinon Prix {mode === '1' ? '2' : '1'})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Contenu ── */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
          <p className="text-xs font-semibold text-slate-400">Chargement du stock...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
          <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-800 text-sm">Aucun produit</h4>
          <p className="text-xs text-slate-500 mt-1">
            {searchQuery ? "Aucun produit ne correspond à votre recherche." : "Commencez par ajouter votre premier produit."}
          </p>
        </div>
      ) : viewMode === 'table' ? (
        /* ── VUE TABLEAU ── */
        <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Visuel</th>
                  <th className="px-6 py-4">Désignation</th>
                  <th className="px-6 py-4">Catégorie</th>
                  <th className="px-6 py-4 text-right">Prix (FCFA)</th>
                  <th className="px-6 py-4 text-center">Stock</th>
                  <th className="px-6 py-4 text-center">Statut</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {pagedProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition">
                    <td className="px-6 py-4">
                      <div onClick={() => product.image_url && setLightboxImage(product.image_url)}
                        className={`w-10 h-10 bg-white rounded-lg overflow-hidden border border-slate-100 flex items-center justify-center ${product.image_url ? 'cursor-zoom-in hover:border-indigo-300 transition' : ''}`}>
                        {product.image_url ? <img src={product.image_url} alt={product.name} className="w-full h-full object-contain" /> : <ImageIcon className="w-5 h-5 text-slate-300" />}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-900 block text-sm">{product.name}</span>
                      {product.reference && <span className="text-[10px] text-slate-500 font-mono">Code {product.reference}</span>}
                      <span className="text-[10px] text-slate-400 line-clamp-1 max-w-xs">{product.description || "—"}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[9px] font-bold uppercase">
                        {product.category?.name || "Sans catégorie"}
                      </span>
                      {product.subcategory && <span className="block text-[11px] text-slate-500 mt-1">› {product.subcategory.name}</span>}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-slate-900">
                      {shownPrice(product).toLocaleString('fr-FR')}
                      <span className="block text-[10px] font-medium text-slate-500 whitespace-nowrap">
                        P1 : {product.price ? product.price.toLocaleString('fr-FR') : '—'} · P2 : {product.price_2 ? product.price_2.toLocaleString('fr-FR') : '—'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${product.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.is_active
                        ? <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-semibold"><CheckCircle className="w-3 h-3" />Actif</span>
                        : <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded font-semibold"><XCircle className="w-3 h-3" />Masqué</span>}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Link href="/quincaillerie" target="_blank" className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition" title="Voir sur la boutique">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button onClick={() => handleOpenEdit(product)} className="p-1.5 hover:bg-indigo-50 rounded-lg text-slate-500 hover:text-indigo-600 transition cursor-pointer" title="Modifier">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(product.id, product.name)} className="p-1.5 hover:bg-rose-50 rounded-lg text-slate-500 hover:text-rose-600 transition cursor-pointer" title="Supprimer">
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
        /* ── VUE CARTE ── */
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-3 gap-y-8 md:gap-x-4 pt-3">
          {pagedProducts.map((product) => (
            <ProductArchCard
              key={product.id}
              product={product}
              muted={!product.is_active}
              onImageClick={product.image_url ? () => setLightboxImage(product.image_url!) : undefined}
              badge={!product.is_active
                ? <ArchBadge tone="muted">Masqué</ArchBadge>
                : product.stock > 0
                  ? <ArchBadge tone="ok">{product.stock} en stock</ArchBadge>
                  : <ArchBadge tone="warn">Rupture</ArchBadge>}
              cornerAction={
                <button onClick={() => handleOpenEdit(product)} aria-label={`Modifier ${product.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FBC12A] text-[#0D1B2A] shadow-md ring-2 ring-white transition-transform duration-150 ease-out active:scale-[0.94] cursor-pointer">
                  <Edit className="h-4 w-4" />
                </button>
              }
            >
              {product.reference && (
                <p className="mb-2 text-[10px] font-mono text-slate-400">Code {product.reference}</p>
              )}
              <div className="flex items-center gap-1.5">
                <button onClick={() => handleOpenEdit(product)}
                  className="flex-1 py-2 text-[11px] font-semibold bg-[#164D86] hover:bg-[#0f3a66] text-white rounded-full transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] flex items-center justify-center gap-1 cursor-pointer">
                  <Edit className="w-3 h-3" /> Modifier
                </button>
                <button onClick={() => handleDelete(product.id, product.name)} aria-label={`Supprimer ${product.name}`}
                  className="h-8 w-8 flex items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-colors cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </ProductArchCard>
          ))}
        </div>
      )}

      {filteredProducts.length > PER_PAGE && (
        <div className="flex flex-col items-center gap-2">
          <Pagination page={currentPage} pages={pageCount} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
          <p className="text-[11px] text-slate-500 tabular-nums">
            {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, filteredProducts.length)} sur {filteredProducts.length} produits
          </p>
        </div>
      )}

      {/* ── Modale Drawer ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div onClick={() => setModalOpen(false)} className="absolute inset-0 bg-slate-900/40 transition-opacity duration-300" />
          <div className="relative w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col z-10 animate-slide-left">
            <div className="h-20 border-b border-slate-200/80 px-6 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-slate-900 text-base">
                {editingProduct ? `Modifier "${editingProduct.name}"` : "Créer un produit"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Image */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Image du produit</label>
                <div className="flex items-center gap-4">
                  <div className="relative w-24 h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center text-slate-400">
                    {previewUrl ? (
                      <>
                        <img src={previewUrl} alt="Prévisualisation" onClick={() => setLightboxImage(previewUrl)}
                          className="w-full h-full object-contain cursor-zoom-in hover:opacity-90 transition-opacity" />
                        <button type="button" onClick={() => { setImageFile(null); setPreviewUrl(''); setFormData(prev => ({ ...prev, image_url: '' })); }}
                          className="absolute top-1 right-1 w-5 h-5 bg-rose-600 text-white rounded-full flex items-center justify-center hover:bg-rose-700">
                          <X className="w-3 h-3" />
                        </button>
                      </>
                    ) : uploadingImage ? <Loader2 className="w-6 h-6 animate-spin text-indigo-500" /> : <ImageIcon className="w-8 h-8 text-slate-300" />}
                  </div>
                  {!previewUrl && (
                    <div className="flex-1">
                      <label className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs cursor-pointer transition">
                        <Upload className="w-3.5 h-3.5" />
                        Téléverser une image
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={uploadingImage} />
                      </label>
                      <p className="text-[10px] text-slate-400 mt-1">JPG, PNG, WEBP — Max 5Mo</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Désignation *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Marteau perforateur..." required
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Catégorie</label>
                  <select name="category_id" value={formData.category_id} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 outline-none text-xs font-semibold">
                    <option value="">Sans catégorie</option>
                    {categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Sous-catégorie</label>
                  <select name="subcategory_id" value={formData.subcategory_id} onChange={handleChange}
                    disabled={formSubcategories.length === 0}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 outline-none text-xs font-semibold disabled:opacity-60 disabled:cursor-not-allowed">
                    <option value="">{formSubcategories.length === 0 ? 'Aucune pour cette catégorie' : 'Aucune (facultatif)'}</option>
                    {formSubcategories.map((sub) => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Code article</label>
                <input type="text" name="reference" value={formData.reference} onChange={handleChange} placeholder="Ex : 121-A"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 outline-none text-xs font-semibold font-mono" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Prix (FCFA) *</label>
                  <input type="number" name="price" value={formData.price} onChange={handleChange} min="0" required
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 outline-none text-xs font-semibold" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Prix 2 (FCFA)</label>
                  <input type="number" name="price_2" value={formData.price_2} onChange={handleChange} min="0" placeholder="Facultatif"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 outline-none text-xs font-semibold" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Stock *</label>
                  <input type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" required
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 outline-none text-xs font-semibold" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows={4} placeholder="Caractéristiques du produit..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold resize-none" />
              </div>

              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/40">
                <input type="checkbox" id="is_active" name="is_active" checked={formData.is_active} onChange={handleChange}
                  className="w-4 h-4 text-indigo-600 border-slate-300 rounded cursor-pointer" />
                <div>
                  <label htmlFor="is_active" className="text-xs font-bold text-slate-800 cursor-pointer">Activer la visibilité</label>
                  <p className="text-[10px] text-slate-400 mt-0.5">Le produit apparaîtra dans le catalogue public.</p>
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
                {isSubmitting ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Enregistrement...</> : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 bg-black/85 z-[55] flex items-center justify-center p-4 cursor-zoom-out" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-4 right-4 text-white hover:text-slate-300 p-2 cursor-pointer" onClick={() => setLightboxImage(null)}>
            <X className="w-8 h-8" />
          </button>
          <img src={lightboxImage} alt="Aperçu" className="max-w-full max-h-[90vh] object-contain rounded-md" />
        </div>
      )}

      <style>{`
        @keyframes slideLeft { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .animate-slide-left { animation: slideLeft 0.3s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>
    </div>
  );
}
