"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { productService, Product } from '@/services/product';
import { categoryService, Category } from '@/services/category';
import { clientCache } from '@/services/cache';
import { Search, SlidersHorizontal, Loader2, ShoppingBag, PhoneCall, FileText, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function ProductImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {!loaded && (
        <div className="absolute inset-0 bg-slate-50 flex items-center justify-center">
          <ShoppingBag className="w-12 h-12 text-[#1A2B5F]/10 stroke-[1.2]" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`object-contain w-full h-full max-h-full transition-all duration-500 group-hover:scale-106 ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        loading="lazy"
      />
    </div>
  );
}

/** Liste des catégories ; la catégorie choisie déplie ses sous-catégories. */
function CategoryFilter({ categories, category, subcategory, onSelect, compact = false }: {
  categories: Category[];
  category: number | null;
  subcategory: number | null;
  onSelect: (category: number | null, subcategory: number | null) => void;
  compact?: boolean;
}) {
  const row = compact ? 'px-3 py-2 rounded-xl text-xs font-semibold' : 'px-3 py-2 rounded-xl text-sm font-medium';
  const on = 'bg-[#164D86]/10 text-[#164D86] font-bold';
  const off = 'text-slate-600 hover:bg-slate-50';
  return (
    <div className="space-y-1">
      <button onClick={() => onSelect(null, null)} aria-pressed={category === null}
        className={`w-full text-left ${row} transition-colors flex items-center justify-between cursor-pointer ${category === null ? on : off}`}>
        <span>Toutes</span>
      </button>
      {categories.map((cat) => {
        const open = category === cat.id;
        const subs = cat.subcategories ?? [];
        return (
          <div key={cat.id}>
            <button onClick={() => onSelect(cat.id, null)} aria-pressed={open && subcategory === null} aria-expanded={subs.length ? open : undefined}
              className={`w-full text-left ${row} transition-colors flex items-center justify-between gap-2 cursor-pointer ${open && subcategory === null ? on : open ? 'text-[#164D86] font-bold hover:bg-slate-50' : off}`}>
              <span>{cat.name}</span>
              {subs.length > 0 && (
                <svg aria-hidden="true" viewBox="0 0 20 20" className={`w-3.5 h-3.5 shrink-0 transition-transform ${open ? 'rotate-90' : ''}`}>
                  <path d="M7.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            {open && subs.length > 0 && (
              <div className="ml-3 mt-1 mb-2 pl-3 border-l border-slate-200 space-y-0.5">
                {subs.map((sub) => (
                  <button key={sub.id} onClick={() => onSelect(cat.id, sub.id)} aria-pressed={subcategory === sub.id}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${subcategory === sub.id ? on : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>
                    {sub.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function QuincailleriePageClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<number | null>(null);
  const selectCategory = (category: number | null, subcategory: number | null) => {
    setSelectedCategory(category);
    setSelectedSubcategory(subcategory);
    setPage(1);
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  // Charger les catégories au démarrage
  useEffect(() => {
    async function fetchCategories() {
      const cached = clientCache.get<Category[]>('categories');
      if (cached) {
        setCategories(cached);
      }
      try {
        const cats = await categoryService.getCategories();
        setCategories(cats);
        clientCache.set('categories', cats);
      } catch (e) {
        console.error("Erreur de chargement des catégories", e);
      }
    }
    fetchCategories();
  }, []);

  // Recharger les produits lorsque les filtres changent
  useEffect(() => {
    async function fetchProducts() {
      const cacheKey = `products-${JSON.stringify({
        page,
        selectedCategory,
        selectedSubcategory,
        searchQuery,
        minPrice,
        maxPrice
      })}`;
      const cached = clientCache.get<any>(cacheKey);
      
      if (cached) {
        setProducts(cached.items);
        setTotalPages(cached.pages);
        setTotalProducts(cached.total);
        setLoading(false);
      } else {
        setLoading(true);
      }

      try {
        const response = await productService.getProducts({
          page,
          size: 9,
          q: searchQuery || undefined,
          category_id: selectedCategory,
          subcategory_id: selectedSubcategory,
          min_price: minPrice,
          max_price: maxPrice
        });
        setProducts(response.items);
        setTotalPages(response.pages);
        setTotalProducts(response.total);
        clientCache.set(cacheKey, response);
      } catch (e) {
        console.error("Erreur de chargement des produits", e);
      } finally {
        setLoading(false);
      }
    }
    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 300); // Debounce pour la recherche et les prix

    return () => clearTimeout(delayDebounce);
  }, [page, selectedCategory, selectedSubcategory, searchQuery, minPrice, maxPrice]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setPage(1);
  };

  return (
    <div className="bg-[#f8f9fa] min-h-screen pb-16">

      {/* ── HERO BANNER (Positioned behind header) ── */}
      <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/service_hero.png"
            alt="Quincaillerie PROFESSIONNELLE INNOV-BTP"
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.75)" }}
          />
        </div>
        {/* Gradient Overlay using INNOV-BTP color theme */}
        <div className="absolute inset-0 bg-linear-to-br from-[#1A2B5F]/90 via-[#2EAA2E]/40 to-[#1A2B5F]/80" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 mt-12">

          {/* Title */}
          <h1
            className="text-white font-bold leading-tight mb-4"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
            }}
          >
            Quincaillerie <span className="text-[#F5C518]">Innov-BTP</span>
          </h1>

          {/* Subtitle */}
          <p className="text-white/90 text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed mb-6">
            Découvrez nos équipements et matériaux de qualité professionnelle pour vos chantiers. Conçus pour durer et optimiser la réussite de vos travaux.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar de filtres (Desktop) */}
          <aside className="hidden lg:block w-72 shrink-0 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs h-fit sticky top-28">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="font-bold text-slate-800 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#164D86]" />
                Filtres de recherche
              </h2>
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#D6AB23] hover:underline font-semibold cursor-pointer"
              >
                Réinitialiser
              </button>
            </div>

            {/* Catégories */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Catégories</h3>
              <CategoryFilter categories={categories} category={selectedCategory} subcategory={selectedSubcategory}
                onSelect={selectCategory} />
            </div>

            {/* Prix */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Tranche de Prix (FCFA)</h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice || ''}
                  onChange={(e) => { setMinPrice(e.target.value ? Number(e.target.value) : undefined); setPage(1); }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#164D86] outline-none text-slate-700 font-medium"
                />
                <span className="text-slate-400">—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice || ''}
                  onChange={(e) => { setMaxPrice(e.target.value ? Number(e.target.value) : undefined); setPage(1); }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#164D86] outline-none text-slate-700 font-medium"
                />
              </div>
            </div>
          </aside>

          {/* Section Principale */}
          <div className="flex-1 space-y-6">

            {/* Barre de Recherche et Bouton Filtres Mobile */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">

              {/* Barre de recherche */}
              <div className="relative w-full sm:max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher un outil, matériel..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-[#164D86] focus:ring-1 focus:ring-[#164D86] rounded-xl text-sm outline-none transition-all placeholder-slate-400 text-slate-800 font-medium"
                />
              </div>

              <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4">
                {/* Infos résultats */}
                <p className="text-xs text-slate-500 font-medium">
                  {totalProducts} produit{totalProducts > 1 ? 's' : ''} trouvé{totalProducts > 1 ? 's' : ''}
                </p>

                {/* Bouton Mobile Filtres */}
                <button
                  onClick={() => setShowFiltersMobile(true)}
                  className="lg:hidden flex items-center gap-1.5 px-4 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filtrer
                </button>
              </div>
            </div>

            {/* Grille de produits */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                <Loader2 className="w-10 h-10 animate-spin text-[#164D86] mb-4" />
                <p className="text-sm font-semibold">Recherche en cours dans notre stock...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center max-w-lg mx-auto">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">Aucun produit trouvé</h3>
                <p className="text-slate-500 text-sm mb-6">
                  Nous n'avons trouvé aucun outil correspondant à vos critères actuels. Essayez de réinitialiser vos filtres.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#164D86] hover:bg-[#123f6f] text-white px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors duration-150 cursor-pointer"
                >
                  Réinitialiser la recherche
                </button>
              </div>
            ) : (
              <div>
                <div
                  className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6"
                >
                  {products.map((product) => {
                    const whatsappText = `Bonjour,%20je%20souhaite%20obtenir%20des%20informations%20et%20acheter%20le%20produit%20"${product.name}"%20sur%20Innov-BTP.`;
                    return (
                      <div
                        key={product.id}
                        className="bg-white rounded-xl border border-slate-100 hover:border-[#1A2B5F]/20 hover:shadow-xl hover:shadow-[#1A2B5F]/5 transition-all duration-300 flex flex-col group overflow-hidden"
                      >
                        {/* Image Container with Subtle Background */}
                        <div
                          onClick={() => product.image_url && setActiveImage(product.image_url)}
                          className={`relative aspect-square w-full bg-white flex items-center justify-center p-3 sm:p-5 overflow-hidden ${product.image_url ? 'cursor-zoom-in' : ''}`}
                        >
                          {product.image_url ? (
                            <ProductImage
                              src={product.image_url}
                              alt={product.name}
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center text-slate-350">
                              <ShoppingBag className="w-8 h-8 sm:w-12 sm:h-12 stroke-[1.2]" />
                              <span className="text-[8px] sm:text-[10px] uppercase font-bold mt-1">Aucun visuel</span>
                            </div>
                          )}

                          {/* Tag Catégorie - Bottom Left (Floating) */}
                          {product.category && (
                            <span className="absolute bottom-3 left-3 bg-white/95 border border-slate-200 text-[#1A2B5F] text-[8px] sm:text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                              {product.category.name}
                            </span>
                          )}

                          {/* Tag Stock - Top Right (Floating) */}
                          <span className={`absolute top-3 right-3 text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide border shadow-xs ${product.stock > 0
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                            : 'bg-red-50 text-red-655 border-red-100'
                            }`}>
                            {product.stock > 0 ? `Disponible` : 'Rupture'}
                          </span>
                        </div>

                        {/* Infos Container */}
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                          <div>
                            {/* Title */}
                            <Link href={`/quincaillerie/${product.id}`} className="flex items-center justify-between gap-2 group/title mb-1.5">
                              <h3 className="font-bold text-slate-800 text-sm sm:text-base hover:text-[#1A2B5F] group-hover/title:text-[#1A2B5F] transition-colors duration-200 line-clamp-1 cursor-pointer">
                                {product.name}
                              </h3>
                              <Eye className="w-4 h-4 text-slate-400 hover:text-[#1A2B5F] group-hover/title:text-[#1A2B5F] transition-colors shrink-0" />
                            </Link>
                            {/* Description: Limité à 60 caractères */}
                            <p className="text-slate-400 text-[10px] sm:text-xs leading-normal line-clamp-1 min-h-[1.2rem]">
                              {product.description && product.description.trim() ? (
                                product.description.length > 60
                                  ? `${product.description.slice(0, 60)}...`
                                  : product.description
                              ) : ""}
                            </p>
                          </div>

                          {/* Prix & Boutons */}
                          <div className="mt-4 pt-3 border-t border-slate-100">
                            <div className="flex items-baseline justify-between mb-3.5">
                              <span className="text-[9px] text-slate-455 font-semibold uppercase tracking-wider">Tarif</span>
                              <span className="text-base sm:text-lg font-black text-[#1A2B5F]">
                                {product.price.toLocaleString('fr-FR')} <span className="text-[10px] font-bold text-[#2EAA2E]">FCFA</span>
                              </span>
                            </div>

                            {/* Grid Boutons */}
                            <div className="grid grid-cols-2 gap-2">
                              {/* Bouton Devis */}
                              <Link
                                href={`/contact?product=${encodeURIComponent(product.name)}`}
                                className="bg-[#1A2B5F] hover:bg-[#132047] text-white text-center font-bold py-2 px-1.5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-300 cursor-pointer active:scale-[0.98]"
                              >
                                <FileText className="w-3.5 h-3.5 shrink-0" />
                                <span className="hidden sm:inline">Devis</span>
                              </Link>

                              {/* Bouton WhatsApp */}
                              <a
                                href={`https://wa.me/237655118623?text=${whatsappText}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#2EAA2E] hover:bg-[#238323] text-white text-center font-bold py-2 px-1.5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-300 cursor-pointer active:scale-[0.98]"
                              >
                                <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                                <span className="hidden sm:inline">WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent text-xs font-semibold cursor-pointer"
                    >
                      Précédent
                    </button>
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setPage(idx + 1)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${page === idx + 1
                          ? 'bg-[#164D86] text-white shadow-md'
                          : 'border border-slate-200 hover:bg-slate-50 text-slate-700'
                          }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent text-xs font-semibold cursor-pointer"
                    >
                      Suivant
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Drawer Filtres Mobile */}
      <AnimatePresence>
        {showFiltersMobile && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFiltersMobile(false)}
              className="fixed inset-0 bg-black z-50 lg:hidden"
            ></motion.div>

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white z-50 p-6 flex flex-col justify-between shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                  <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5 text-[#164D86]" />
                    Filtres
                  </h2>
                  <button
                    onClick={() => setShowFiltersMobile(false)}
                    className="text-slate-400 hover:text-slate-600 text-sm font-semibold"
                  >
                    Fermer
                  </button>
                </div>

                {/* Catégories */}
                <div className="mb-8">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Catégories</h3>
                  <div className="max-h-72 overflow-y-auto pr-2">
                    <CategoryFilter categories={categories} category={selectedCategory} subcategory={selectedSubcategory}
                      onSelect={selectCategory} compact />
                  </div>
                </div>

                {/* Prix */}
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Tranche de Prix (FCFA)</h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice || ''}
                      onChange={(e) => { setMinPrice(e.target.value ? Number(e.target.value) : undefined); setPage(1); }}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#164D86] outline-none text-slate-700"
                    />
                    <span className="text-slate-400">—</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice || ''}
                      onChange={(e) => { setMaxPrice(e.target.value ? Number(e.target.value) : undefined); setPage(1); }}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#164D86] outline-none text-slate-700"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex gap-3">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 py-3 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 transition"
                >
                  Effacer
                </button>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="flex-1 py-3 bg-[#164D86] hover:bg-[#123f6f] text-white rounded-xl text-xs font-bold transition"
                >
                  Appliquer
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setActiveImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-slate-350 p-2 cursor-pointer focus:outline-none"
            onClick={() => setActiveImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={activeImage}
            alt="Plein écran"
            className="max-w-full max-h-[90vh] object-contain rounded-md select-none"
          />
        </div>
      )}

    </div>
  );
}
